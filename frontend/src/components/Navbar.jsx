import { Link } from 'react-router-dom';
import '../styles/Navbar.css';

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="navbar-brand">
        <span className="navbar-emoji" role="img" aria-label="target">
          🎯
        </span>
        <span>Best Friend Challenge</span>
      </Link>
    </header>
  );
}

export default Navbar;
