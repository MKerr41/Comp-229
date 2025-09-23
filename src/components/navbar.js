/*
  File: navbar.js
  Author: Mason Kerr
  Student ID: 301517873
  Date: September 23
  Description: HTML for navigation bar, used in each page
*/

//Links and importing
import { Link } from "react-router-dom";
import "./navbar.css";
import logo from "../assets/NameLogo.png";

//HTML
function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src={logo} alt="Logo" className="logo-img" height="100"/>
      </div>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
