const pool = require('../config/database');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const { generateToken } = require('../utils/token');

const sendVerificationEmail = (to, token) => {
  console.log(`\n✅ Email verification placeholder:\nVerify this account: ${process.env.FRONTEND_URL || 'http://localhost:3000'}/verify-email?token=${token}\n`);
};

exports.register = async (req, res) => {
  try {
    const { fullName, email, password, role, pharmacyName, licenseNumber, location, organizationName } = req.body;

    if (!['pharmacy_owner', 'insurance', 'government'].includes(role)) {
      return res.status(400).json({ error: 'Invalid role' });
    }

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    const userExists = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (userExists.rows.length > 0) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    if (role === 'pharmacy_owner' && (!pharmacyName || !licenseNumber || !location)) {
      return res.status(400).json({ error: 'Pharmacy name, license number and location are required for pharmacists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // FIXED INSERT QUERY: Added pharmacy_name and location
    const insertUser = await pool.query(
      `INSERT INTO users (name, email, password, role, license_number, pharmacy_name, location, organization_name)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id, email, name, role, verified`,
      [
        role === 'pharmacy_owner' ? fullName : organizationName || fullName,
        email,
        hashedPassword,
        role,
        role === 'pharmacy_owner' ? licenseNumber : null,
        role === 'pharmacy_owner' ? pharmacyName : null,
        role === 'pharmacy_owner' ? location : null,
        role !== 'pharmacy_owner' ? organizationName : null
      ]
    );

    const newUser = insertUser.rows[0];
    const verificationToken = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    await pool.query(
      'INSERT INTO email_verifications (user_id, token, expires_at) VALUES ($1, $2, $3)',
      [newUser.id, verificationToken, expiresAt]
    );

    sendVerificationEmail(email, verificationToken);

    res.status(201).json({
      message: 'User registered successfully. Check your email to verify your account.',
      user: newUser
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
};

exports.verifyEmail = async (req, res) => {
  try {
    const { token } = req.query;
    if (!token) return res.status(400).json({ error: 'Token required' });

    const verification = await pool.query(
      'SELECT * FROM email_verifications WHERE token = $1 AND used = false AND expires_at > CURRENT_TIMESTAMP',
      [token]
    );

    if (!verification.rows.length) return res.status(400).json({ error: 'Invalid token' });

    const { user_id } = verification.rows[0];
    await pool.query('UPDATE users SET verified = true WHERE id = $1', [user_id]);
    await pool.query('UPDATE email_verifications SET used = true WHERE token = $1', [token]);

    res.json({ message: 'Email verified successfully. You can now login.' });
  } catch (error) {
    res.status(500).json({ error: 'Verification failed' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    
    if (result.rows.length === 0) return res.status(401).json({ error: 'Invalid credentials' });
    const user = result.rows[0];

    if (!user.verified) return res.status(403).json({ error: 'Please verify email' });

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) return res.status(401).json({ error: 'Invalid credentials' });

    const token = generateToken(user);
    res.json({ message: 'Login successful', user: { id: user.id, email: user.email, name: user.name, role: user.role }, token });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
};