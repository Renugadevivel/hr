import { Link } from "react-router-dom";
import {
  Menu, X, Sun, Moon, Users, BriefcaseBusiness
} from "lucide-react";
import { useState } from "react";

function Navbar({ dark, setDark }) {
  const [menu, setMenu] = useState(false);

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <BriefcaseBusiness /> HR PORTAL
      </Link>

      <button className="menu-btn" onClick={() => setMenu(!menu)}>
        {menu ? <X /> : <Menu />}
      </button>

      <div className={menu ? "nav-links active" : "nav-links"}>
        <Link to="/" onClick={() => setMenu(false)}>Home</Link>
        <Link to="/dashboard" onClick={() => setMenu(false)}>Dashboard</Link>
        <Link to="/employees" onClick={() => setMenu(false)}>Employees</Link>
        <Link to="/tasks" onClick={() => setMenu(false)}>Tasks</Link>
        <Link to="/leave" onClick={() => setMenu(false)}>Leave</Link>
        <Link to="/contact" onClick={() => setMenu(false)}>Contact</Link>
        <Link to="/login" className="login-btn">Login</Link>

        <button className="theme-btn" onClick={() => setDark(!dark)}>
          {dark ? <Sun /> : <Moon />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;