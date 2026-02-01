import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>WaitSmart</h2>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/restaurants">Restaurants</Link>
        <Link to="/hospitals">Hospitals</Link>
        <Link to="/colleges">Colleges</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}
