import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link className="navbar-brand" to="/">GST Billing</Link>
      <div className="collapse navbar-collapse">
        <ul className="navbar-nav ms-auto">

          {/* Home link (visible when logged in) */}
          {token && (
            <li className="nav-item">
              <Link className="nav-link" to="/dashboard">Home</Link>
            </li>
          )}

          {!token && (
            <>
              <li className="nav-item">
                <Link className="nav-link" to="/register">Register</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/login">Login</Link>
              </li>
            </>
          )}
          
          {token && (
            <li className="nav-item">
              <button className="btn btn-outline-light nav-link" onClick={handleLogout}>
                Logout
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
