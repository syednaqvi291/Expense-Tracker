import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Dashboard from './Dashboard';
import TransactionForm from './TransactionForm';
import InsightCards from './Insightcards';

function DashboardMain() {
  const [summary, setSummary] = useState({ insights: [], categoryData: [] });
  const [transactions, setTransactions] = useState([]);
  const navigate = useNavigate();
  
  const token = localStorage.getItem('token');
  const config = { headers: { 'Authorization': token } };

  const fetchData = async () => {
    try {
      const insightRes = await axios.get('http://localhost:5000/api/transactions/insights', config);
      setSummary(insightRes.data);

      const txRes = await axios.get('http://localhost:5000/api/transactions', config);
      setTransactions(txRes.data);
    } catch (err) {
      console.error("Error fetching data from API:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/transactions/${id}`, config);
      fetchData();
    } catch (err) {
      console.error("Error deleting transaction:", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
    window.location.reload();
  };

  return (
    <div className="app-container">
      <button onClick={handleLogout} style={{ float: 'right', background: '#ef4444', color: 'white', padding: '8px 16px', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>
        Logout 🏃‍♂️
      </button>
      <h1 className="app-title">💰 Expense Tracker with Smart Insights</h1>
      
      <Dashboard summary={summary} />
      <InsightCards insights={summary.insights} />
      
      <div className="main-layout">
        {/* Pass config as prop or update form submission internally to use headers */}
        <TransactionForm onTxAdded={fetchData} />
        
        <div className="history-card">
          <h3>History (Recent Activity)</h3>
          <ul className="history-list">
            {transactions.map(tx => (
              <li key={tx._id} className={`history-item ${tx.type === 'expense' ? 'type-expense' : 'type-income'}`}>
                <span>{tx.title} <small className="category-tag">({tx.category})</small></span>
                <span className="amount-wrapper">
                  {tx.type === 'expense' ? '-' : '+'}₹{tx.amount}
                  <button onClick={() => handleDelete(tx._id)} className="delete-btn">❌</button>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default DashboardMain;