import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/navbar';
import { useEffect, useState } from 'react';
import Routes from './components/routes';

function App() {
  const [teams, setTeams] = useState([]);


  return (
    <div>
      <Navbar></Navbar>
      <Routes></Routes>
    </div>

    
  )
}

export default App
