import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><a href="https://www.siet.ac.in/#whysrishakthi" target="_blank" rel="noopener noreferrer">About</a></li>
        <li><a href="https://www.siet.ac.in/student-clubs" target="_blank" rel="noopener noreferrer">Life@Srishakthi</a></li>
        <li><Link to="/login">Admin Login</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
