import React from 'react';
import { Link } from 'react-router-dom';

function LandingPage() {
  return (
    <div className="container text-center mt-5">
      <h1 className="display-4">Welcome to GST Billing System</h1>
      <p className="lead">Generate GST-compliant invoices easily with our web-based tool.</p>
      <div className="mt-4">
        <Link className="btn btn-primary me-2" to="/register">Get Started</Link>
        <Link className="btn btn-outline-secondary" to="/login">Login</Link>
      </div>
    </div>
  );
}

export default LandingPage;
