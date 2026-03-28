import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import SummaryCards from '../components/SummaryCards';
import Filters from '../components/Filters';
import CategoryManager from '../components/CategoryManager';
import AnalyticsCharts from '../components/AnalyticsCharts';
import BudgetView from '../components/BudgetView';
import { toast } from 'react-hot-toast';
import { LogOut, User as UserIcon, LayoutDashboard, Loader2, PieChart, Landmark, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Dashboard = () => {
  const { user, logout, currency, setCurrency } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'analytics', 'categories'
  
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0, balance: 0 });
  const [budget, setBudget] = useState({ limit: 0 });
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [filters, setFilters] = useState({
    type: 'all',
    category: '',
    startDate: '',
    endDate: ''
  });

  const token = localStorage.getItem('token');
  const config = {
    headers: { Authorization: `Bearer ${token}` }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async (currentFilters = filters) => {
    try {
      setLoading(true);
      let queryStr = '';
      if (currentFilters.type !== 'all') queryStr += `&type=${currentFilters.type}`;
      if (currentFilters.category) queryStr += `&category=${currentFilters.category}`;
      if (currentFilters.startDate) queryStr += `&startDate=${currentFilters.startDate}`;
      if (currentFilters.endDate) queryStr += `&endDate=${currentFilters.endDate}`;

      const [txRes, sumRes, budgetRes] = await Promise.all([
        axios.get(`/transactions?${queryStr}`, config),
        axios.get('/transactions/summary', config),
        axios.get('/budget', config)
      ]);
      setTransactions(txRes.data.data);
      setSummary(sumRes.data.data);
      setBudget(budgetRes.data.data);
      setLoading(false);
    } catch (err) {
      toast.error('Failed to sync data');
      setLoading(false);
    }
  };

  const updateBudget = async (newLimit) => {
    try {
      const res = await axios.post('/budget', { limit: newLimit }, config);
      setBudget(res.data.data);
      toast.success('Budget limit updated!');
    } catch (err) {
      toast.error('Failed to update budget');
    }
  };

  const addTransaction = async (data) => {
    try {
      await axios.post('/transactions', data, config);
      toast.success('Transaction added!');
      fetchData(); 
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to add transaction');
    }
  };

  const updateTransaction = async (id, data) => {
    try {
      await axios.put(`/transactions/${id}`, data, config);
      setEditing(null);
      toast.success('Transaction updated!');
      fetchData(); 
    } catch (err) {
      toast.error('Failed to update transaction');
    }
  };

  const deleteTransaction = async (id) => {
      try {
        await axios.delete(`/transactions/${id}`, config);
        toast.success('Deleted successfully');
        fetchData(); 
      } catch (err) {
        toast.error('Delete failed');
      }
  };

  if (loading) return (
    <div className="loading-screen">
      <Loader2 className="spinner" size={48} />
      <p>Synchronizing your finances...</p>
    </div>
  );

  return (
    <div className="dashboard-wrapper">
      {/* Navigation Header Bar */}
      <nav className="main-nav">
         <div className="nav-content">
            <div className="nav-logo">
               <Landmark className="logo-icon" size={28} />
               <span>Antigravity Finance</span>
            </div>
            
            <div className="nav-tabs">
               <button 
                className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
               >
                 <LayoutDashboard size={18} /> Overview
               </button>
               <button 
                className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
                onClick={() => setActiveTab('analytics')}
               >
                 <PieChart size={18} /> Analytics
               </button>
               <button 
                className={`tab-btn ${activeTab === 'categories' ? 'active' : ''}`}
                onClick={() => setActiveTab('categories')}
               >
                 <UserIcon size={18} /> Categories
               </button>
            </div>

            <div className="nav-user">
               <div className="currency-selector">
                  <Settings size={14} className="settings-icon" />
                  <select 
                    value={currency} 
                    onChange={(e) => {
                      setCurrency(e.target.value);
                      toast.success(`Currency changed to ${e.target.value}`);
                    }}
                    className="currency-dropdown"
                  >
                    <option value="$">USD ($)</option>
                    <option value="₹">INR (₹)</option>
                    <option value="€">EUR (€)</option>
                    <option value="£">GBP (£)</option>
                    <option value="¥">JPY (¥)</option>
                  </select>
               </div>
               
               <div className="user-badge-mini">
                  <UserIcon size={14} />
                  <span>{user?.name}</span>
               </div>
               <button onClick={logout} className="logout-icon-btn" title="Logout">
                  <LogOut size={18} />
               </button>
            </div>
         </div>
      </nav>

      <motion.div 
        key={activeTab}
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -10 }}
        className="dashboard-container"
      >
        <SummaryCards summary={summary} />

        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Filters filters={filters} setFilters={setFilters} onFilter={() => fetchData(filters)} />
              <div className="dashboard-grid">
                <div className="sidebar-container">
                  <TransactionForm 
                    onAdd={addTransaction} 
                    editing={editing} 
                    onUpdate={updateTransaction}
                    clearEdit={() => setEditing(null)}
                  />
                  <BudgetView 
                    budget={budget} 
                    currentSpending={summary.totalExpense} 
                    onSetBudget={updateBudget} 
                  />
                </div>
                <TransactionList 
                  transactions={transactions} 
                  onDelete={deleteTransaction} 
                  onEdit={(tx) => {
                    setEditing(tx);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </div>
            </motion.div>
          )}

          {activeTab === 'analytics' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
               <AnalyticsCharts transactions={transactions} summary={summary} />
            </motion.div>
          )}

          {activeTab === 'categories' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
               <div className="categories-grid-view">
                  <CategoryManager type="income" onRefresh={fetchData} />
                  <CategoryManager type="expense" onRefresh={fetchData} />
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default Dashboard;
