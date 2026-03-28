import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TransactionForm = ({ onAdd, editing, onUpdate, clearEdit }) => {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    type: 'expense',
    amount: '',
    category: '',
    note: ''
  });

  const token = localStorage.getItem('token');
  const config = {
    headers: { Authorization: `Bearer ${token}` }
  };

  useEffect(() => {
    fetchCategories();
  }, [formData.type]);

  useEffect(() => {
    if (editing) {
      setFormData(editing);
    } else {
      setFormData({
        type: 'expense',
        amount: '',
        category: '',
        note: ''
      });
    }
  }, [editing]);

  const fetchCategories = async () => {
    try {
      const res = await axios.get('/categories', config);
      setCategories(res.data.data.filter(c => c.type === formData.type));
    } catch (err) {
      console.error(err);
    }
  };

  const { type, amount, category, note } = formData;

  const onChange = (e) => {
    const { name, value } = e.target;
    if (name === 'type') {
      setFormData({ ...formData, [name]: value, category: '' }); // Reset category on type change
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!category) return alert('Please select a category');
    if (editing) {
      onUpdate(editing._id, formData);
    } else {
      onAdd(formData);
    }
    setFormData({ type: 'expense', amount: '', category: '', note: '' });
  };

  return (
    <div className="transaction-form">
      <h3>{editing ? 'Edit Transaction' : 'Add Transaction'}</h3>
      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label>Transaction Type</label>
          <select name="type" value={type} onChange={onChange}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        <div className="form-group">
          <label>Amount</label>
          <input
            type="number"
            name="amount"
            placeholder="0.00"
            value={amount}
            onChange={onChange}
            required
            min="0"
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select name="category" value={category} onChange={onChange} required>
            <option value="">Select Category</option>
            {categories.map(cat => (
              <option key={cat._id} value={cat.name}>{cat.name}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Note</label>
          <input
            type="text"
            name="note"
            placeholder="What was this for?"
            value={note}
            onChange={onChange}
          />
        </div>

        <div className="form-actions">
          <button type="submit">{editing ? 'Update' : 'Add'}</button>
          {editing && (
            <button type="button" onClick={clearEdit} className="cancel-btn">
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default TransactionForm;
