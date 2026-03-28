import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const AnalyticsCharts = ({ transactions, summary }) => {
  // 1. Prepare Bar Chart Data (Income vs Expense)
  const barData = {
    labels: ['Total'],
    datasets: [
      {
        label: 'Income',
        data: [summary.totalIncome],
        backgroundColor: '#00d28a',
        borderRadius: 8,
      },
      {
        label: 'Expense',
        data: [summary.totalExpense],
        backgroundColor: '#ff4d6d',
        borderRadius: 8,
      }
    ]
  };

  // 2. Prepare Pie Chart Data (Expenses by Category)
  const expenseTransactions = transactions.filter(tx => tx.type === 'expense');
  const categoryMap = expenseTransactions.reduce((acc, tx) => {
    acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
    return acc;
  }, {});

  const pieData = {
    labels: Object.keys(categoryMap),
    datasets: [
      {
        data: Object.values(categoryMap),
        backgroundColor: [
          '#646cff', '#00d28a', '#ff4d6d', '#ffc107', '#17a2b8', 
          '#fd7e14', '#20c997', '#6610f2', '#e83e8c'
        ],
        borderWidth: 0,
        hoverOffset: 12
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: '#94a3b8', font: { family: 'Inter', size: 12 } }
      }
    },
    scales: {
      y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } },
      x: { ticks: { color: '#94a3b8' }, grid: { display: false } }
    }
  };

  return (
    <div className="analytics-grid">
      <div className="chart-card">
        <h3>Income vs Expense</h3>
        <div className="chart-container">
          <Bar data={barData} options={chartOptions} />
        </div>
      </div>
      
      <div className="chart-card">
        <h3>Expenses by Category</h3>
        <div className="chart-container">
          {expenseTransactions.length > 0 ? (
            <Pie data={pieData} options={{...chartOptions, scales: {}}} />
          ) : (
             <p className="no-data">Add expenses to see breakdown</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsCharts;
