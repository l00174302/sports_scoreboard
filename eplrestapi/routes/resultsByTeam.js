const express = require('express');
const db = require('../db');   // note the ../

const router = express.Router();

router.get('/', (req, res) => {
  db.query('SELECT * FROM matches', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});


router.get('/:team/:season', (req, res) => {
   let sql = `
    SELECT *
    FROM matches
    WHERE (home = ? OR away = ?)
    AND season = ?
  `;
  db.query(sql, [req.params.team, req.params.team, req.params.season], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    if (rows.length === 0) return res.status(404).json({ error: 'Match not found' });
    res.json(rows);
  });
});
module.exports = router;