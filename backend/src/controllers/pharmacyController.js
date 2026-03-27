const pool = require('../config/database');

// This handles the actual Pharmacy details (Location, Owner, etc.)
exports.getPharmacyProfile = async (req, res) => {
  try {
    const userId = req.user.id; // From your auth middleware
    const result = await pool.query(
      'SELECT * FROM users WHERE id = $1 AND role = $2', 
      [userId, 'pharmacy_owner']
    );
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch pharmacy profile' });
  }
};