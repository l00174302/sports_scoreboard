const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'epl20162017'   // match your imported database name
});

db.connect(err => {
  if (err) throw err;
  console.log('Connected to MySQL');
});

// Example endpoint (replace table name with one from your SQL file)
app.get('/api/teams', (req, res) => {
  db.query('SELECT * FROM teams', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.listen(3306 , () => console.log('API running on http://localhost:3306'));