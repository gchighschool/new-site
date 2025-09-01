import React from "react";
import { Link } from "gatsby";

const Navbar = () => {
  return (
    <header className="bg-primary text-white py-3">
      <div className="container">
        <nav className="navbar navbar-expand-md navbar-dark bg-primary">
          <div className="container-fluid">
            <div>
              <h1 className="navbar-brand mb-0 fs-3">ঘোনার চালা উচ্চ বিদ্যালয়</h1>
              <p className="text-light mb-0 fs-5">Ghonar Chala High School</p>
              <p className="text-light mb-0 fs-6">EIIN: 114612</p>
            </div>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <Link className="nav-link" activeClassName="active" to="/">Home</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" activeClassName="active" to="/admission">Admission</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" activeClassName="active" to="/notices">Notices</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" activeClassName="active" to="/#about">About</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" activeClassName="active" to="/#leadership">Leadership</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" activeClassName="active" to="/#contact">Contact</Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;