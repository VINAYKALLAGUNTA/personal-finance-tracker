import React from 'react';

const Filters = ({ filters, setFilters, onFilter }) => {
  const { type, category, startDate, endDate } = filters;

  const onChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const clearFilters = () => {
    setFilters({
      type: 'all',
      category: '',
      startDate: '',
      endDate: ''
    });
    onFilter(); // Trigger refresh with empty filters
  };

  return (
    <div className="filters-container">
      <div className="filter-item search">
        <input
          type="text"
          name="category"
          placeholder="Search items..."
          value={category}
          onChange={onChange}
        />
      </div>
      
      <div className="filter-item">
        <select name="type" value={type} onChange={onChange}>
          <option value="all">All Types</option>
          <option value="income">Income Only</option>
          <option value="expense">Expense Only</option>
        </select>
      </div>

      <div className="filter-item date">
        <input
          type="date"
          name="startDate"
          value={startDate}
          onChange={onChange}
          title="Start Date"
        />
        <span>to</span>
        <input
          type="date"
          name="endDate"
          value={endDate}
          onChange={onChange}
          title="End Date"
        />
      </div>

      <button onClick={onFilter} className="filter-btn">Apply</button>
      <button onClick={clearFilters} className="clear-btn">Reset</button>
    </div>
  );
};

export default Filters;
