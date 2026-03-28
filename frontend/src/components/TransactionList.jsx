import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const TransactionList = ({ transactions, onDelete, onEdit }) => {
  const { currency } = useContext(AuthContext);

  if (transactions.length === 0) {
    return <div className="no-transactions">No transactions found. Start adding some!</div>;
  }

  return (
    <div className="transaction-list">
      <h3>Recent Transactions</h3>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Note</th>
            <th>Amount</th>
            <th>Type</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr key={tx._id} className={tx.type}>
              <td>{new Date(tx.date).toLocaleDateString()}</td>
              <td>{tx.category}</td>
              <td>{tx.note || '-'}</td>
              <td>{currency}{tx.amount.toLocaleString()}</td>
              <td>
                <span className={`badge ${tx.type}`}>{tx.type}</span>
              </td>
              <td>
                <button onClick={() => onEdit(tx)} className="edit-btn">Edit</button>
                <button onClick={() => onDelete(tx._id)} className="delete-btn">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionList;
