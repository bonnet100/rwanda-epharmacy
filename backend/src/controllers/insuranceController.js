const pool = require('../config/database');

exports.createProfile = async (req, res) => {
  try {
    const { name, coverage } = req.body;
    
    const result = await pool.query(
      'INSERT INTO insurance_companies (name, coverage_details, contact_email) VALUES ($1, $2, $3) RETURNING *',
      [name, coverage, req.user.email]
    );

    res.status(201).json({
      message: 'Insurance profile created successfully',
      insurance: result.rows[0]
    });
  } catch (error) {
    if (error.constraint === 'insurance_companies_name_key') {
      return res.status(400).json({ error: 'Insurance name already exists' });
    }
    console.error('Create insurance error:', error);
    res.status(500).json({ error: 'Failed to create insurance profile' });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM insurance_companies WHERE contact_email = $1',
      [req.user.email]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Insurance profile not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Get insurance error:', error);
    res.status(500).json({ error: 'Failed to fetch insurance profile' });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, coverage } = req.body;
    
    const result = await pool.query(
      'UPDATE insurance_companies SET name = $1, coverage_details = $2 WHERE contact_email = $3 RETURNING *',
      [name, coverage, req.user.email]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Insurance profile not found' });
    }

    res.json({
      message: 'Insurance profile updated successfully',
      insurance: result.rows[0]
    });
  } catch (error) {
    console.error('Update insurance error:', error);
    res.status(500).json({ error: 'Failed to update insurance profile' });
  }
};

exports.listAllInsurance = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, coverage_details FROM insurance_companies ORDER BY name ASC'
    );

    res.json(result.rows);
  } catch (error) {
    console.error('List insurance error:', error);
    res.status(500).json({ error: 'Failed to fetch insurance list' });
  }
};

exports.listClaims = async (req, res) => {
  try {
    const query = `
      SELECT ic.id, ic.status, ic.amount_to_pay, ic.created_at,
             t.id AS transaction_id, t.total_cost, t.insurance_covered, t.patient_paid,
             p.name AS patient_name, ph.name AS pharmacy_name, m.name AS medicine_name
      FROM insurance_claims ic
      JOIN transactions t ON ic.transaction_id = t.id
      JOIN patients p ON t.patient_id = p.id
      JOIN pharmacies ph ON t.pharmacy_id = ph.id
      JOIN medicines m ON t.medicine_id = m.id
      WHERE ic.insurance_id = $1
      ORDER BY ic.created_at DESC
    `;

    const result = await pool.query(query, [req.user.id]);
    res.json(result.rows);
  } catch (error) {
    console.error('List claims error:', error);
    res.status(500).json({ error: 'Failed to fetch claims' });
  }
};

exports.updateClaimStatus = async (req, res) => {
  try {
    const { claimId } = req.params;
    const { status } = req.body;
    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }

    const result = await pool.query(
      `UPDATE insurance_claims
       SET status = $1, updated_at = CURRENT_TIMESTAMP
       WHERE id = $2 AND insurance_id = $3
       RETURNING *`,
      [status, claimId, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Claim not found or not authorized' });
    }

    res.json({ message: 'Claim updated', claim: result.rows[0] });
  } catch (error) {
    console.error('Update claim status error:', error);
    res.status(500).json({ error: 'Failed to update claim status' });
  }
};
