import React, { useState } from 'react';

const BudgetView = ({ budget, currentSpending, onSetBudget }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newLimit, setNewLimit] = useState(budget?.limit || 0);

  const onSubmit = (e) => {
    e.preventDefault();
    onSetBudget(newLimit);
    setIsEditing(false);
  };

  const remaining = (budget?.limit || 0) - currentSpending;
  const isExceeded = remaining < 0;
  const percentage = budget?.limit > 0 
    ? Math.min((currentSpending / budget.limit) * 100, 100) 
    : 0;

  return (
    <div className={`budget-card ${isExceeded ? 'exceeded' : ''}`}>
      <div className="budget-header">
        <h4>Monthly Budget</h4>
        <button className="edit-mini-btn" onClick={() => setIsEditing(!isEditing)}>
          {isEditing ? 'Cancel' : 'Set Limit'}
        </button>
      </div>

      {isEditing ? (
        <form onSubmit={onSubmit} className="mini-form">
          <input 
            type="number" 
            value={newLimit} 
            onChange={(e) => setNewLimit(e.target.value)}
            placeholder="Set your budget..."
          />
          <button type="submit">Save</button>
        </form>
      ) : (
        <div className="budget-info">
          <div className="limit-row">
             <span>Goal: <strong>${budget?.limit || 0}</strong></span>
             <span>Spent: <strong>${currentSpending}</strong></span>
          </div>
          
          <div className="progress-bar">
             <div 
              className="progress-fill" 
              style={{ width: `${percentage}%`, background: isExceeded ? '#ff4d6d' : '#646cff' }}
             ></div>
          </div>

          <div className="remaining-row">
            {isExceeded ? (
              <span className="warning-text">Exceeded by ${Math.abs(remaining).toFixed(2)} ⚠️</span>
            ) : (
              <span className="success-text">${remaining.toFixed(2)} remaining</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default BudgetView;
