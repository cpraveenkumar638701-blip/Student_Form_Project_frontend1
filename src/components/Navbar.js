

import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <div id="Navbar">
      <h2>Student Management System</h2>

      <div id="Link">
        <Link to="/Studentform">Student Form</Link>
        <Link to="/Studentlist">Student List</Link>
      </div>
    </div>
  );
}

export default Navbar;


