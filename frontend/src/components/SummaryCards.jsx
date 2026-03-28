import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const SummaryCards = ({ summary }) => {
  const { currency } = useContext(AuthContext);
  return (
    <div className="summary-cards">
      <div className="card balance">
        <h4>Total Balance</h4>
        <p>{currency}{summary.balance.toLocaleString()}</p>
      </div>
      <div className="card income">
        <h4>Income</h4>
        <p className="plus">+{currency}{summary.totalIncome.toLocaleString()}</p>
      </div>
      <div className="card expense">
        <h4>Expense</h4>
        <p className="minus">-{currency}{summary.totalExpense.toLocaleString()}</p>
      </div>
    </div>
  );
};

export default SummaryCards;
