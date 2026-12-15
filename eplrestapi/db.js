const mysql = require('mysql');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'epl20162017'
});

db.connect(err => {
  if (err) return console.error('DB connection failed:', err.message);
  console.log('Connected to MySQL');
});

module.exports = db;