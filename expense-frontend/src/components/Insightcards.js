import React from 'react';

function InsightCards({ insights }) {
    return (
        <div style={{ background: '#eff6ff', padding: '20px', borderRadius: '8px', borderLeft: '5px solid #2563eb', marginBottom: '20px' }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#1e40af' }}>💡 Smart AI Insights</h3>
            <ul style={{ paddingLeft: '20px', margin: 0 }}>
                {insights.map((insight, idx) => (
                    <li key={idx} style={{ margin: '5px 0', color: '#1e3a8a', fontWeight: 'bold' }}>{insight}</li>
                ))}
            </ul>
        </div>
    );
}

export default InsightCards;