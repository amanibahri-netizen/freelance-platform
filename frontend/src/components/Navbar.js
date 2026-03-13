import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <span>Jobsy</span>
      </div>

      <div className="nav-links">
        <button className="nav-btn">Hire freelancers</button>
        <button className="nav-btn">Find work</button>

        <div className="dropdown">
          <button className="nav-btn">Why Jobsy</button>

          <div className="dropdown-menu">
            <button>How it works</button>
            <button>Success stories</button>
            <button>Reviews</button>
          </div>
        </div>

        <button className="nav-btn">What's new</button>
        <button className="nav-btn">Pricing</button>
        <button className="nav-btn">Enterprise</button>
      </div>

      <div className="search">
        <input type="text" placeholder="Search freelancers..." />
      </div>

      <div className="auth">
        <button className="login">Login</button>
        <button className="signup">Sign up</button>
      </div>

    </nav>
  );
}

export default Navbar;