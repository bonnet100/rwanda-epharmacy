const pool = require('../config/database');

exports.searchMedicines = async (req, res) => {
  try {
    const { searchTerm, insurance, nearbyDistance } = req.query;

    let medicineQuery = 'SELECT DISTINCT m.id, m.name FROM medicines m WHERE 1=1';
    const params = [];

    if (searchTerm) {
      params.push(`%${searchTerm}%`);
      medicineQuery += ` AND m.name ILIKE $${params.length}`;
    }

    const medicines = await pool.query(medicineQuery, params);
    res.json(medicines.rows);
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ error: 'Search failed' });
  }
};

exports.getMedicineByPharmacy = async (req, res) => {
  try {
    const { pharmacyId, medicineId } = req.params;

    const result = await pool.query(
      `SELECT i.id, i.price, i.stock, m.name, p.name as pharmacy_name, p.location
       FROM inventory i
       JOIN medicines m ON i.medicine_id = m.id
       JOIN pharmacies p ON i.pharmacy_id = p.id
       WHERE i.pharmacy_id = $1 AND i.medicine_id = $2`,
      [pharmacyId, medicineId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Medicine not found in this pharmacy' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Get medicine error:', error);
    res.status(500).json({ error: 'Failed to fetch medicine details' });
  }
};

exports.getPriceComparison = async (req, res) => {
  try {
    const { medicineId } = req.params;
    const { insurance } = req.query;

    let query = `
      SELECT 
        p.id, p.name, p.location, p.latitude, p.longitude, p.phone,
        i.price, i.stock, 
        m.name as medicine_name,
        COALESCE(array_agg(ic.name), '{}') as accepted_insurance
      FROM inventory inv
      JOIN pharmacies p ON inv.pharmacy_id = p.id
      JOIN medicines m ON inv.medicine_id = m.id
      LEFT JOIN pharmacy_insurance pi ON p.id = pi.pharmacy_id
      LEFT JOIN insurance_companies ic ON pi.insurance_id = ic.id
      WHERE inv.medicine_id = $1
    `;

    const params = [medicineId];

    if (insurance) {
      query += ` AND ic.name = $2`;
      params.push(insurance);
    }

    query += ` GROUP BY p.id, p.name, p.location, p.latitude, p.longitude, p.phone, i.price, i.stock, m.name
               ORDER BY i.price ASC`;

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Price comparison error:', error);
    res.status(500).json({ error: 'Failed to fetch price comparison' });
  }
};

exports.listPharmacies = async (req, res) => {
  try {
    const { insurance } = req.query;

    let query = `
      SELECT DISTINCT 
        p.id, p.name, p.location, p.latitude, p.longitude, p.phone,
        COALESCE(array_agg(ic.name), '{}') as accepted_insurance
      FROM pharmacies p
      LEFT JOIN pharmacy_insurance pi ON p.id = pi.pharmacy_id
      LEFT JOIN insurance_companies ic ON pi.insurance_id = ic.id
    `;

    const params = [];

    if (insurance) {
      query += ` WHERE ic.name = $1`;
      params.push(insurance);
    }

    query += ` GROUP BY p.id, p.name, p.location, p.latitude, p.longitude, p.phone
               ORDER BY p.name ASC`;

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('List pharmacies error:', error);
    res.status(500).json({ error: 'Failed to fetch pharmacies' });
  }
};

exports.getPharmacyDetails = async (req, res) => {
  try {
    const { pharmacyId } = req.params;

    const pharmacy = await pool.query(
      `SELECT p.*, 
              COALESCE(array_agg(ic.name), '{}') as accepted_insurance
       FROM pharmacies p
       LEFT JOIN pharmacy_insurance pi ON p.id = pi.pharmacy_id
       LEFT JOIN insurance_companies ic ON pi.insurance_id = ic.id
       WHERE p.id = $1
       GROUP BY p.id`,
      [pharmacyId]
    );

    if (pharmacy.rows.length === 0) {
      return res.status(404).json({ error: 'Pharmacy not found' });
    }

    const inventory = await pool.query(
      `SELECT m.id, m.name, i.price, i.stock
       FROM inventory i
       JOIN medicines m ON i.medicine_id = m.id
       WHERE i.pharmacy_id = $1
       ORDER BY m.name ASC`,
      [pharmacyId]
    );

    res.json({
      pharmacy: pharmacy.rows[0],
      medicines: inventory.rows
    });
  } catch (error) {
    console.error('Get pharmacy error:', error);
    res.status(500).json({ error: 'Failed to fetch pharmacy details' });
  }
};

exports.registerForReminder = async (req, res) => {
  try {
    const { medicineId, pharmacyId, patientPhone, dosage } = req.body;
    const patientId = req.user.id;

    const result = await pool.query(
      'INSERT INTO prescriptions (patient_id, pharmacy_id, medicine_id, patient_phone, dosage) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [patientId, pharmacyId, medicineId, patientPhone, dosage]
    );

    // Simulate SMS reminder
    console.log(`[SMS REMINDER ALERT] To: ${patientPhone}, Message: "Hello! Your prescription for medicine is ready at your pharmacy. Dosage: ${dosage}"`);

    res.status(201).json({
      message: 'Reminder registered successfully',
      prescription: result.rows[0]
    });
  } catch (error) {
    console.error('Register reminder error:', error);
    res.status(500).json({ error: 'Failed to register reminder' });
  }
};
