import React from 'react';
import './Stats.css';

function Stats({ stats }) {
    return (
        <div className="stats-row">
            <div className="stat-card">
                <span className="stat-icon">📦</span>
                <div className="stat-info">
                    <span className="stat-value">{stats.total}</span>
                    <span className="stat-label">celkem filamentů</span>
                </div>
            </div>
            <div className="stat-card">
                <span className="stat-icon">⚠️</span>
                <div className="stat-info">
                    <span className="stat-value">{stats.lowStock}</span>
                    <span className="stat-label">nízká zásoba</span>
                </div>
            </div>
            <div className="stat-card">
                <span className="stat-icon">💧</span>
                <div className="stat-info">
                    <span className="stat-value">{stats.needsDrying}</span>
                    <span className="stat-label">potřebuje sušit</span>
                </div>
            </div>
        </div>
    );
}

export default Stats;