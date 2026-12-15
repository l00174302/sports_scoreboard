const express = require('express');
const db = require('../db');   // note the ../

const router = express.Router();


router.get('/:year', (req, res) => {

  let tableName = `\`${req.params.year}table\``;

  let sql = `SELECT * FROM ${tableName}`;

  db.query(sql, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Table not found' });
    }

    res.json(rows);
  });
});
module.exports = router;