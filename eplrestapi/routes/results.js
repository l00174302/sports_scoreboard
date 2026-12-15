const express = require('express');
const db = require('../db');   // note the ../

const router = express.Router();

router.get('/', (req, res) => {
  db.query('SELECT * FROM matches', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});


router.get('/:id', (req, res) => {
  db.query('SELECT * FROM matches WHERE match_id = ?', [req.params.id], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    if (rows.length === 0) return res.status(404).json({ error: 'Match not found' });
    res.json(rows[0]);
  });
});

router.get('/:year/:week', (req, res) => {

  let sql = `
    SELECT matches.*, matchdates.week
    FROM matches
    JOIN matchdates
      ON matches.season = matchdates.season
      AND matches.date = matchdates.date
    WHERE matches.season = ? AND matchdates.week = ?
  `;

db.query(sql, [req.params.year, req.params.week], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Matches not found' });
    }

    res.json(rows);
  });
});
module.exports = router;