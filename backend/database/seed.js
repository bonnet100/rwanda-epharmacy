const pool = require('../src/config/database');
const bcrypt = require('bcryptjs');
require('dotenv').config();

async function seedDatabase() {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');

    // Clear existing data
    await client.query('TRUNCATE TABLE prescriptions CASCADE');
    await client.query('TRUNCATE TABLE pharmacy_insurance CASCADE');
    await client.query('TRUNCATE TABLE inventory CASCADE');
    await client.query('TRUNCATE TABLE insurance_companies CASCADE');
    await client.query('TRUNCATE TABLE medicines CASCADE');
    await client.query('TRUNCATE TABLE pharmacies CASCADE');
    await client.query('TRUNCATE TABLE users CASCADE');

    console.log('✓ Tables cleared');

    // Hash password
    const hashedPassword = await bcrypt.hash('password123', 10);

    // Create sample users
    const patientRes = await client.query(
      'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id',
      ['Jean Mbambi', 'jean@patient.com', hashedPassword, 'patient']
    );
    const patientId = patientRes.rows[0].id;

    const patient2Res = await client.query(
      'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id',
      ['Marie Kagina', 'marie@patient.com', hashedPassword, 'patient']
    );
    const patient2Id = patient2Res.rows[0].id;

    const ownerRes = await client.query(
      'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id',
      ['Pierre Mwangi', 'pierre@pharmacy.com', hashedPassword, 'pharmacy_owner']
    );
    const ownerId = ownerRes.rows[0].id;

    const owner2Res = await client.query(
      'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id',
      ['Josephine Kabaija', 'josephine@pharmacy.com', hashedPassword, 'pharmacy_owner']
    );
    const owner2Id = owner2Res.rows[0].id;

    const govRes = await client.query(
      'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id',
      ['Dr. Paul Nyiraminani', 'admin@gov.rw', hashedPassword, 'government']
    );
    const govId = govRes.rows[0].id;

    const insuranceRes = await client.query(
      'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id',
      ['RAMA Manager', 'contact@rama.rw', hashedPassword, 'insurance']
    );
    const insuranceUserId = insuranceRes.rows[0].id;

    console.log('✓ Users created');

    // Create sample pharmacies
    const pharm1Res = await client.query(
      'INSERT INTO pharmacies (name, location, latitude, longitude, phone, owner_id) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id',
      ['Central Pharmacy Kigali', 'Centenary Park, Kigali', -1.9536, 30.0588, '+250788123456', ownerId]
    );
    const pharm1Id = pharm1Res.rows[0].id;

    const pharm2Res = await client.query(
      'INSERT INTO pharmacies (name, location, latitude, longitude, phone, owner_id) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id',
      ['Health Plus Pharmacy', 'Nyarugenge District, Kigali', -1.9494, 30.0571, '+250799654321', owner2Id]
    );
    const pharm2Id = pharm2Res.rows[0].id;

    const pharm3Res = await client.query(
      'INSERT INTO pharmacies (name, location, latitude, longitude, phone, owner_id) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id',
      ['Lifeline Medical Store', 'Remera, Kigali', -1.9478, 30.0744, '+250787456789', ownerId]
    );
    const pharm3Id = pharm3Res.rows[0].id;

    console.log('✓ Pharmacies created');

    // Create sample medicines
    const medicines = [
      'Paracetamol 500mg',
      'Amoxicillin 250mg',
      'Ibuprofen 400mg',
      'Aspirin 100mg',
      'Metformin 500mg',
      'Lisinopril 10mg',
      'Omeprazole 20mg',
      'Ciprofloxacin 500mg',
      'Atorvastatin 20mg',
      'Vitamin C 1000mg'
    ];

    const medicineIds = [];
    for (const medicine of medicines) {
      const res = await client.query(
        'INSERT INTO medicines (name, description) VALUES ($1, $2) RETURNING id',
        [medicine, `Generic pharmaceutical: ${medicine}`]
      );
      medicineIds.push(res.rows[0].id);
    }

    console.log('✓ Medicines created');

    // Create inventory for pharmacies
    const prices = [500, 2500, 1500, 3000, 2000, 5000, 1200, 4500, 3500, 800];
    const stocks = [50, 120, 80, 45, 60, 35, 100, 75, 55, 200];

    for (let i = 0; i < medicineIds.length; i++) {
      await client.query(
        'INSERT INTO inventory (pharmacy_id, medicine_id, price, stock) VALUES ($1, $2, $3, $4)',
        [pharm1Id, medicineIds[i], prices[i], stocks[i]]
      );
      await client.query(
        'INSERT INTO inventory (pharmacy_id, medicine_id, price, stock) VALUES ($1, $2, $3, $4)',
        [pharm2Id, medicineIds[i], prices[i] + Math.floor(Math.random() * 500), Math.floor(stocks[i] * 0.8)]
      );
      await client.query(
        'INSERT INTO inventory (pharmacy_id, medicine_id, price, stock) VALUES ($1, $2, $3, $4)',
        [pharm3Id, medicineIds[i], prices[i] + Math.floor(Math.random() * 300), Math.floor(stocks[i] * 1.2)]
      );
    }

    console.log('✓ Inventory created');

    // Create insurance companies
    const insuranceRes1 = await client.query(
      'INSERT INTO insurance_companies (name, coverage_details, contact_email) VALUES ($1, $2, $3) RETURNING id',
      ['RAMA', 'Covers 80% of generic medicines', 'contact@rama.rw']
    );
    const insurance1Id = insuranceRes1.rows[0].id;

    const insuranceRes2 = await client.query(
      'INSERT INTO insurance_companies (name, coverage_details, contact_email) VALUES ($1, $2, $3) RETURNING id',
      ['MMI', 'Covers 70% of prescribed medicines', 'support@mmi.rw']
    );
    const insurance2Id = insuranceRes2.rows[0].id;

    const insuranceRes3 = await client.query(
      'INSERT INTO insurance_companies (name, coverage_details, contact_email) VALUES ($1, $2, $3) RETURNING id',
      ['SONARWA', 'Comprehensive health coverage', 'info@sonarwa.rw']
    );
    const insurance3Id = insuranceRes3.rows[0].id;

    console.log('✓ Insurance companies created');

    // Link pharmacies to insurance companies
    await client.query(
      'INSERT INTO pharmacy_insurance (pharmacy_id, insurance_id) VALUES ($1, $2)',
      [pharm1Id, insurance1Id]
    );
    await client.query(
      'INSERT INTO pharmacy_insurance (pharmacy_id, insurance_id) VALUES ($1, $2)',
      [pharm1Id, insurance2Id]
    );
    await client.query(
      'INSERT INTO pharmacy_insurance (pharmacy_id, insurance_id) VALUES ($1, $2)',
      [pharm2Id, insurance2Id]
    );
    await client.query(
      'INSERT INTO pharmacy_insurance (pharmacy_id, insurance_id) VALUES ($1, $2)',
      [pharm2Id, insurance3Id]
    );
    await client.query(
      'INSERT INTO pharmacy_insurance (pharmacy_id, insurance_id) VALUES ($1, $2)',
      [pharm3Id, insurance1Id]
    );
    await client.query(
      'INSERT INTO pharmacy_insurance (pharmacy_id, insurance_id) VALUES ($1, $2)',
      [pharm3Id, insurance3Id]
    );

    console.log('✓ Pharmacy-Insurance associations created');

    // Create sample prescriptions
    await client.query(
      'INSERT INTO prescriptions (patient_id, pharmacy_id, medicine_id, patient_phone, dosage) VALUES ($1, $2, $3, $4, $5)',
      [patientId, pharm1Id, medicineIds[0], '+250788111111', '1 tablet twice daily for 7 days']
    );

    await client.query(
      'INSERT INTO prescriptions (patient_id, pharmacy_id, medicine_id, patient_phone, dosage) VALUES ($1, $2, $3, $4, $5)',
      [patient2Id, pharm2Id, medicineIds[4], '+250788222222', '1 tablet once daily with food']
    );

    console.log('✓ Prescriptions created');

    await client.query('COMMIT');
    console.log('✓ Database seeded successfully!');
    
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error seeding database:', error);
    throw error;
  } finally {
    client.release();
  }
}

// Run seed if called directly
if (require.main === module) {
  seedDatabase()
    .then(() => {
      console.log('Seed complete. Exiting...');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Seed failed:', error);
      process.exit(1);
    });
}

module.exports = { seedDatabase };
