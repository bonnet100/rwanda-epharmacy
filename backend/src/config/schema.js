const pool = require('./database');

async function initializeDatabase() {
  try {
    // 1. Users Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(50) NOT NULL CHECK (role IN ('pharmacy_owner', 'insurance', 'government')),
        verified BOOLEAN NOT NULL DEFAULT FALSE,
        license_number VARCHAR(100),
        pharmacy_name VARCHAR(255), 
        location VARCHAR(255),      
        organization_name VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // --- REPAIR & SYNC BLOCK ---
    // This ensures existing tables in Neon get the new columns required by the API
    const repairs = [
      // User Repairs
      `ALTER TABLE users ADD COLUMN IF NOT EXISTS verified BOOLEAN NOT NULL DEFAULT FALSE`,
      `ALTER TABLE users ADD COLUMN IF NOT EXISTS license_number VARCHAR(100)`,
      `ALTER TABLE users ADD COLUMN IF NOT EXISTS pharmacy_name VARCHAR(255)`,
      `ALTER TABLE users ADD COLUMN IF NOT EXISTS location VARCHAR(255)`,
      `ALTER TABLE users ADD COLUMN IF NOT EXISTS organization_name VARCHAR(255)`,
      
      // Medicine Repairs (Fixes the "column price does not exist" error)
      `ALTER TABLE medicines ADD COLUMN IF NOT EXISTS price DECIMAL(10, 2) NOT NULL DEFAULT 0`,
      `ALTER TABLE medicines ADD COLUMN IF NOT EXISTS stock_quantity INTEGER NOT NULL DEFAULT 0`
    ];

    for (const query of repairs) {
      try {
        await pool.query(query);
      } catch (err) {
        // Silently skip if the table doesn't exist yet (it will be created below)
      }
    }
    // ----------------------------

    // 2. Pharmacies Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS pharmacies (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        owner_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        location VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 3. Global Medicines List
    await pool.query(`
      CREATE TABLE IF NOT EXISTS medicines (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL UNIQUE,
        price DECIMAL(10, 2) NOT NULL DEFAULT 0,
        stock_quantity INTEGER NOT NULL DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 4. Local Pharmacy Inventory
    await pool.query(`
      CREATE TABLE IF NOT EXISTS inventory (
        id SERIAL PRIMARY KEY,
        pharmacy_id INTEGER REFERENCES pharmacies(id) ON DELETE CASCADE,
        medicine_id INTEGER REFERENCES medicines(id) ON DELETE CASCADE,
        price DECIMAL(10, 2) NOT NULL,
        stock INTEGER NOT NULL DEFAULT 0,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(pharmacy_id, medicine_id)
      )
    `);

    // 5. Insurance Companies Join Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS pharmacy_insurance (
        pharmacy_id INTEGER REFERENCES pharmacies(id) ON DELETE CASCADE,
        insurance_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        PRIMARY KEY (pharmacy_id, insurance_id)
      )
    `);

    // 6. Patients Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS patients (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        insurance_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
        insurance_provider VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 7. Transactions Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS transactions (
        id SERIAL PRIMARY KEY,
        patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
        pharmacy_id INTEGER REFERENCES pharmacies(id) ON DELETE CASCADE,
        medicine_id INTEGER REFERENCES medicines(id) ON DELETE CASCADE,
        quantity INTEGER NOT NULL,
        total_cost DECIMAL(10, 2) NOT NULL,
        insurance_covered DECIMAL(10, 2) NOT NULL DEFAULT 0,
        patient_paid DECIMAL(10, 2) NOT NULL DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 8. Insurance Claims Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS insurance_claims (
        id SERIAL PRIMARY KEY,
        transaction_id INTEGER REFERENCES transactions(id) ON DELETE CASCADE,
        insurance_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
        amount_to_pay DECIMAL(10, 2) NOT NULL,
        status VARCHAR(50) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 9. Email Verifications
    await pool.query(`
      CREATE TABLE IF NOT EXISTS email_verifications (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        token VARCHAR(255) NOT NULL UNIQUE,
        expires_at TIMESTAMP NOT NULL,
        used BOOLEAN NOT NULL DEFAULT FALSE
      )
    `);

    console.log('✓ All Database tables initialized and verified successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
}

module.exports = { initializeDatabase };