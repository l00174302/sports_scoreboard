import eplLogo from '../assets/logos/epl.png';

const links = [
  { label: 'Routes', href: '/' },
  { label: 'Teams', href: '/teams' },
  { label: 'Results', href: '/results' },
  { label: 'Results by Week', href: '/results-by-week' },
  { label: 'Tables', href: '/tables' },
  { label: 'xTables', href: '/xtables' },
  { label: 'Stats', href: '/stats' },
  { label: 'Login', href: '/login' },
];

function Navbar() {
  return (
    <nav className="navbar navbar-expand px-3 border-bottom">
      <a className="navbar-brand me-2" href="/">
        <img src={eplLogo} alt="EPL" height="60" />
      </a>

      <ul className="navbar-nav align-items-center">
        {links.map((link) => (
          <li className="nav-item d-flex" key={link.label}>
            <a href={link.href}>{link.label}</a>
            <span className="mx-1">|</span>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;