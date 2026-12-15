const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

app.get('/', (req, res) => {
  res.send('EPL REST API is running');
});

app.use('/teams', require('./routes/teams'));
app.use('/results', require('./routes/results'));
app.use('/matchShotData', require('./routes/matchShotData'));
app.use('/table', require('./routes/table'));
app.use('/resultsByTeam', require('./routes/resultsByTeam'));

app.listen(8000, () => {
  console.log('API running on http://localhost:8000');
});