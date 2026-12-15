import eplLogo from '../assets/logos/epl.png';
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";


const links = [
  { label: 'Routes', href: '/' },
  { label: 'Teams', href: '/teams' },
  { label: 'Results', href: '/results' },
  { label: 'Results by Week', href: '/resultsByWeek' },
  { label: 'Tables', href: '/tables' },
  { label: 'xTables', href: '/xtables' },
  { label: 'Stats', href: '/stats' },
  { label: 'Login', href: '/login' },
];

function Navbar() {
  return (
    <nav className="navbar navbar-expand px-3 border-bottom">
      <Link className="navbar-brand me-2" to="/">
        <img src={eplLogo} alt="EPL" height="60" />
      </Link>

      <ul className="navbar-nav align-items-center">
        {links.map((link) => (
          <li className="nav-item d-flex" key={link.label}>
            <Link to={link.href}>{link.label}</Link>
            <span className="mx-1">|</span>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;