const express = require('express');
const db = require('../db');   // note the ../

const router = express.Router();

router.get('/', (req, res) => {
  db.query('SELECT * FROM shotdata', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});


router.get('/:id', (req, res) => {
  db.query('SELECT * FROM shotdata WHERE match_id = ?', [req.params.id], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    if (rows.length === 0) return res.status(404).json({ error: 'Shot data not found' });
    res.json(rows);
  });
});


module.exports = router;