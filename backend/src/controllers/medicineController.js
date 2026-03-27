const pool = require('../config/database');

exports.addMedicine = async (req, res) => {
  try {
    const { name, price, stock_quantity } = req.body;

    // Basic validation
    if (!name || !price) {
      return res.status(400).json({ error: 'Name and price are required' });
    }

    const result = await pool.query(
      'INSERT INTO medicines (name, price, stock_quantity) VALUES ($1, $2, $3) RETURNING *',
      [name, price, stock_quantity || 0]
    );

    res.status(201).json({
      message: 'Medicine added to global list',
      medicine: result.rows[0]
    });
  } catch (error) {
    console.error('Add medicine error:', error);
    res.status(500).json({ error: 'Failed to add medicine' });
  }
};

exports.getAllMedicines = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM medicines ORDER BY name ASC');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch medicines' });
  }
};