import React, { useState } from 'react';
import axios from 'axios';

function TransactionForm({ onTxAdded }) {
    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('expense');
    const [category, setCategory] = useState('Food');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title || !amount) return;

        const token = localStorage.getItem('token');

        await axios.post('http://localhost:5000/api/transactions', {
            title, amount: Number(amount), type, category
        }, { headers: { 'Authorization': token } });

        setTitle('');
        setAmount('');
        onTxAdded(); 
    };

    return (
        <form onSubmit={handleSubmit} style={{ background: '#f3f4f6', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
            <h3>Add New Transaction</h3>
            <input type="text" placeholder="Enter Transaction Tittle" value={title} onChange={e => setTitle(e.target.value)} style={{ display: 'block', margin: '10px 0', padding: '8px', width: '100%', borderRadius: '4px', border: '1px solid #ccc' }} />
            <input type="number" placeholder="Enter Amount (₹)" value={amount} onChange={e => setAmount(e.target.value)} style={{ display: 'block', margin: '10px 0', padding: '8px', width: '100%', borderRadius: '4px', border: '1px solid #ccc' }} />
            
            <label style={{ marginRight: '5px' }}>Type: </label>
            <select value={type} onChange={e => setType(e.target.value)} style={{ padding: '8px', marginRight: '15px' }}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
            </select>

            <label style={{ marginRight: '5px' }}>Category: </label>
            <select value={category} onChange={e => setCategory(e.target.value)} style={{ padding: '8px' }}>
                <option value="Food">Food</option>
                <option value="Rent">Rent</option>
                <option value="Travel">Travel</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Salary">Salary</option>
            </select>

            <button type="submit" style={{ display: 'block', marginTop: '15px', background: '#2563eb', color: '#fff', padding: '10px 15px', border: 'none', borderRadius: '5px', cursor: 'pointer', width: '100%', fontWeight: 'bold' }}>Add Transaction</button>
        </form>
    );
}

export default TransactionForm;