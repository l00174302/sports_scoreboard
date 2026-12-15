import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/navbar';
import { Route, Routes } from 'react-router';
import DefaultPage from './components/defaultpage';
import Teams from './components/Teams';
import Results from './components/results';
import MatchDetail from './components/matchDetail';
import MatchShotData from './components/matchshotdata';
import ResultsByWeek from './components/resultsbyweek';

function App() {


  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<DefaultPage />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/results" element={<Results />} />
        <Route path="/results/:id" element={<MatchDetail />} />
        <Route path="/matchShotData/:id" element={<MatchShotData />} />
        <Route path="/resultsByWeek/" element={<ResultsByWeek />} />
      </Routes>

      <hr />
      <footer className="py-4 text-center text-muted">
        <p>L00174302 2026(c)</p>
      </footer>
    </div>
  );
}

export default App
