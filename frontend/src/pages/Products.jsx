import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductForm from '../components/ProductForm';

function Products() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/products', {
        headers: { Authorization: localStorage.getItem('token') }
      });
      setProducts(res.data);
    } catch (error) {
      console.error('Error fetching products', error);
    }
  };

  const handleAddProduct = async (data) => {
    try {
      await axios.post('http://localhost:5000/api/products', data, {
        headers: { Authorization: localStorage.getItem('token') }
      });
      fetchProducts();
    } catch (error) {
      console.error('Error adding product', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`, {
        headers: { Authorization: localStorage.getItem('token') }
      });
      fetchProducts();
    } catch (error) {
      console.error('Error deleting product', error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="container mt-4">
      <h3>Add Product</h3>
      <ProductForm onSubmit={handleAddProduct} />

      <h4 className="mt-5">Product List</h4>
      <table className="table table-bordered mt-2">
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>GST Rate (%)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>₹{p.price}</td>
              <td>{p.gst}%</td>
              <td>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Products;
