import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/navbar';
import { useEffect, useState } from 'react';

function App() {
  const [teams, setTeams] = useState<Team[]>([]);
  
  useEffect(() => {
    fetch('http://localhost:5000/api/teams')
      .then(res => res.json())
      .then(data => setTeams(data));
  }, []);
  return (
    <div>
      <Navbar></Navbar>
      <ul>
        {teams.map(t => <li key={t.id}>{t.name}</li>)}
      </ul>
    </div>

    
  )
}

export default App
