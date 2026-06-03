import React from 'react';

function Dashboard({ summary }) {
    return (
        <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
            <div style={{ background: '#dcfce7', padding: '20px', borderRadius: '8px', flex: 1, textAlign: 'center' }}>
                <h4 style={{ margin: '0 0 5px 0', color: '#15803d' }}>Total Income</h4>
                <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#15803d', margin: 0 }}>₹{summary.totalIncome || 0}</p>
            </div>
            <div style={{ background: '#fee2e2', padding: '20px', borderRadius: '8px', flex: 1, textAlign: 'center' }}>
                <h4 style={{ margin: '0 0 5px 0', color: '#b91c1c' }}>Total Expense</h4>
                <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#b91c1c', margin: 0 }}>₹{summary.totalExpense || 0}</p>
            </div>
            <div style={{ background: '#fef9c3', padding: '20px', borderRadius: '8px', flex: 1, textAlign: 'center' }}>
                <h4 style={{ margin: '0 0 5px 0', color: '#a16207' }}>Net Balance</h4>
                <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#a16207', margin: 0 }}>₹{summary.balance || 0}</p>
            </div>
        </div>
    );
}

export default Dashboard;