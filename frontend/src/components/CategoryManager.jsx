import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CategoryManager = ({ type, onRefresh }) => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem('token');
  const config = {
    headers: { Authorization: `Bearer ${token}` }
  };

  useEffect(() => {
    fetchCategories();
  }, [type]);

  const fetchCategories = async () => {
    try {
      const res = await axios.get('/categories', config);
      setCategories(res.data.data.filter(c => c.type === type));
    } catch (err) {
      console.error(err);
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!name) return;
    setLoading(true);
    try {
      await axios.post('/categories', { name, type }, config);
      setName('');
      fetchCategories();
      if (onRefresh) onRefresh();
    } catch (err) {
      alert(err.response.data.error || 'Error adding category');
    }
    setLoading(false);
  };

  const onDelete = async (id) => {
    if (window.confirm('Delete category?')) {
      try {
        await axios.delete(`/categories/${id}`, config);
        fetchCategories();
        if (onRefresh) onRefresh();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="category-manager">
      <h4>Manage {type} Categories</h4>
      <form onSubmit={onSubmit} className="mini-form">
        <input
          type="text"
          placeholder="New category..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit" disabled={loading}>+</button>
      </form>
      <div className="category-chips">
        {categories.map(cat => (
          <div key={cat._id} className="chip">
            {cat.name}
            <span onClick={() => onDelete(cat._id)}>&times;</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryManager;
