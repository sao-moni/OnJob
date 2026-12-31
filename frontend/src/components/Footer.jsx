import React from 'react';
import { Link } from 'react-router-dom';


export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-4 py-5">
          <div className="col-lg-5">
            <Link className="brand-mark text-decoration-none" to="/">WORKORA<span>.</span></Link>
            <p className="muted-copy mt-3 mb-0 footer-about">Discover opportunities, connect with great companies, and take the next step in your career.</p>
          </div>
          <div className="col-6 col-lg-2"><h6>Explore</h6><Link to="/jobs">Find Jobs</Link><Link to="/companies">Companies</Link><Link to="/register">Create Account</Link></div>
          <div className="col-6 col-lg-2"><h6>For Members</h6><Link to="/dashboard">Dashboard</Link><Link to="/profile">My Profile</Link><Link to="/applications">Applications</Link></div>
          <div className="col-lg-3"><h6>Connect with us</h6><p className="muted-copy">Start building your future with Workora.</p><div className="social-links"><a href="#facebook" aria-label="Facebook"><i className="bi bi-facebook" /></a><a href="#linkedin" aria-label="LinkedIn"><i className="bi bi-linkedin" /></a><a href="#instagram" aria-label="Instagram"><i className="bi bi-instagram" /></a></div></div>
        </div>
        <div className="footer-bottom d-flex flex-column flex-md-row justify-content-between gap-2"><span>© 2026 Workora. All rights reserved.</span><span>Developed by STACK STORM CAREERS</span></div>
      </div>
    </footer>
  );
}