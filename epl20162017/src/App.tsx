import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/navbar';
import { useEffect, useState } from 'react';
import Routes from './components/routes';

function App() {
  const [teams, setTeams] = useState([]);
  
 useEffect(() => {
    fetch('http://localhost:8000/teams')
      .then(res => res.json())
      .then(data => setTeams(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <Navbar></Navbar>
      <Routes></Routes>
    </div>

    
  )
}

export default App
