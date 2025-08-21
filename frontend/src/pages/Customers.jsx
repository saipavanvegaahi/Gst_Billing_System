import React, { useEffect, useState } from 'react';
import axios from 'axios';
import CustomerForm from '../components/CustomerForm';

function Customers() {
  const [customers, setCustomers] = useState([]);

  const fetchCustomers = async () => {
    const res = await axios.get('http://localhost:5000/api/customers', {
      headers: { Authorization: localStorage.getItem('token') }
    });
    setCustomers(res.data);
  };

  const handleAddCustomer = async (data) => {
    await axios.post('http://localhost:5000/api/customers', data, {
      headers: { Authorization: localStorage.getItem('token') }
    });
    fetchCustomers();
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/customers/${id}`, {
      headers: { Authorization: localStorage.getItem('token') }
    });
    fetchCustomers();
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <div className="container mt-4">
      <h3>Add Customer</h3>
      <CustomerForm onSubmit={handleAddCustomer} />

      <h4 className="mt-5">Customer List</h4>
      <table className="table table-bordered mt-2">
        <thead>
          <tr>
            <th>Name</th>
            <th>GSTIN</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map(c => (
            <tr key={c._id}>
              <td>{c.name}</td>
              <td>{c.gstin}</td>
              <td>{c.address}</td>
              <td>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(c._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Customers;
