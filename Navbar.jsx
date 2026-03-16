import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="logo">
        COSMO-LEARN
      </Link>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/learn">LEARN PLANETS</Link>
        <Link to="/explore">EXPLORE</Link>
        <Link to="/solar-system">SOLAR SYSTEM</Link>
      </nav>
    </header>
  );
}

export default Navbar;
