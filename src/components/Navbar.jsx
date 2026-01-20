import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>My Simple SPA</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/details">Details</Link>
        <Link to="/contacts">Contacts</Link>
      </div>
    </nav>
  );
}

export default Navbar;
