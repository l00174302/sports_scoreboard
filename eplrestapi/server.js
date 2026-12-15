const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'epl20162017'  
});

app.get('/teams', (req, res) => {
  let sql = 'SELECT * FROM teams';
  db.query(sql, (err, results) => {
    if(err) throw err;
    res.json(results);
  });
  
});

app.get('/', (req, res) => {
  console.log("Hello World");
  
});


app.listen(8000 , () => {
      console.log('API running on http://localhost:8000');
}); 