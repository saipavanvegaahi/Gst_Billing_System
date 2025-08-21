import React from 'react';
import { Link } from 'react-router-dom';

function Dashboard() {
  return (
    <div className="container mt-5">
      <h2 className="mb-4">Dashboard</h2>
      <div className="row">
        <div className="col-md-4 mb-3">
          <Link to="/customers" className="btn btn-primary w-100">Manage Customers</Link>
        </div>
        <div className="col-md-4 mb-3">
          <Link to="/products" className="btn btn-secondary w-100">Manage Products</Link>
        </div>
        <div className="col-md-4 mb-3">
          <Link to="/invoices" className="btn btn-success w-100">Generate Invoice</Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
