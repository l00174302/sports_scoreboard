import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/navbar';
import { Route, Routes } from 'react-router';
import DefaultPage from './components/defaultpage';
import Teams from './components/Teams';
import Results from './components/results';
import MatchDetail from './components/matchDetail';
import MatchShotData from './components/matchshotdata';
import ResultsByWeek from './components/resultsbyweek';
import Tables from './components/table';
import TeamResults from './components/teamresults';
import XTables from './components/xtable';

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
        <Route path="/tables/" element={<Tables />} />
        <Route path="/teamResults/:team/:season" element={<TeamResults />} />
        <Route path="/xtables" element={<XTables />} />
      </Routes>

      <hr />
      <footer className="py-4 text-center text-muted">
        <p>L00174302 2026(c)</p>
      </footer>
    </div>
  );
}

export default App
