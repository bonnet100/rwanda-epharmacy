const pool = require('../config/database');

exports.getAnalytics = async (req, res) => {
  try {
    // Total pharmacies
    const pharmaciesCount = await pool.query('SELECT COUNT(*) FROM pharmacies');

    // Total medicines in system
    const medicinesCount = await pool.query('SELECT COUNT(*) FROM medicines');

    // Average stock levels by pharmacy
    const avgStock = await pool.query(
      `SELECT p.name, AVG(i.stock) as avg_stock
       FROM pharmacies p
       LEFT JOIN inventory i ON p.id = i.pharmacy_id
       GROUP BY p.id, p.name`
    );

    // Low stock medicines
    const lowStock = await pool.query(
      `SELECT m.name, COUNT(*) as count_low_stock
       FROM inventory i
       JOIN medicines m ON i.medicine_id = m.id
       WHERE i.stock < 20
       GROUP BY m.id, m.name
       ORDER BY count_low_stock DESC
       LIMIT 10`
    );

    // Medicine availability across pharmacies
    const medicineAvailability = await pool.query(
      `SELECT m.name, COUNT(DISTINCT i.pharmacy_id) as available_in_pharmacies
       FROM medicines m
       LEFT JOIN inventory i ON m.id = i.medicine_id AND i.stock > 0
       GROUP BY m.id, m.name
       ORDER BY available_in_pharmacies DESC`
    );

    // Regional trends (simulated - using pharmacy locations)
    const regionalTrends = await pool.query(
      `SELECT location, COUNT(*) as pharmacy_count
       FROM pharmacies
       GROUP BY location`
    );

    res.json({
      summary: {
        total_pharmacies: parseInt(pharmaciesCount.rows[0].count),
        total_medicines: parseInt(medicinesCount.rows[0].count)
      },
      avg_stock_by_pharmacy: avgStock.rows,
      low_stock_medicines: lowStock.rows,
      medicine_availability: medicineAvailability.rows,
      regional_trends: regionalTrends.rows
    });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
};

exports.getStockShortages = async (req, res) => {
  try {
    const shortages = await pool.query(
      `SELECT 
        p.name as pharmacy_name,
        m.name as medicine_name,
        i.stock,
        p.location
       FROM inventory i
       JOIN pharmacies p ON i.pharmacy_id = p.id
       JOIN medicines m ON i.medicine_id = m.id
       WHERE i.stock < 20
       ORDER BY i.stock ASC, p.name ASC`
    );

    res.json(shortages.rows);
  } catch (error) {
    console.error('Stock shortages error:', error);
    res.status(500).json({ error: 'Failed to fetch shortages' });
  }
};

exports.getMedicineDistribution = async (req, res) => {
  try {
    const distribution = await pool.query(
      `SELECT 
        m.name as medicine_name,
        AVG(i.price) as avg_price,
        MIN(i.price) as min_price,
        MAX(i.price) as max_price,
        COUNT(DISTINCT i.pharmacy_id) as pharmacies_stocking
       FROM medicines m
       LEFT JOIN inventory i ON m.id = i.medicine_id
       GROUP BY m.id, m.name
       ORDER BY pharmacies_stocking DESC`
    );

    res.json(distribution.rows);
  } catch (error) {
    console.error('Distribution error:', error);
    res.status(500).json({ error: 'Failed to fetch distribution' });
  }
};

exports.getPharmacyStats = async (req, res) => {
  try {
    const stats = await pool.query(
      `SELECT 
        p.name,
        p.location,
        COUNT(DISTINCT i.medicine_id) as medicines_stocked,
        SUM(i.stock) as total_stock,
        AVG(i.price) as avg_medicine_price,
        COUNT(DISTINCT pi.insurance_id) as insurance_partnerships
       FROM pharmacies p
       LEFT JOIN inventory i ON p.id = i.pharmacy_id
       LEFT JOIN pharmacy_insurance pi ON p.id = pi.pharmacy_id
       GROUP BY p.id, p.name, p.location
       ORDER BY medicines_stocked DESC`
    );

    res.json(stats.rows);
  } catch (error) {
    console.error('Pharmacy stats error:', error);
    res.status(500).json({ error: 'Failed to fetch pharmacy stats' });
  }
};
