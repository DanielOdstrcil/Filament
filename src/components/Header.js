import React from 'react';
import './Header.css';

function Header({ darkMode, toggleDarkMode, onAddClick }) {
    return (
        <header className="app-header">
            <div className="header-content">
                <div className="logo">
                    <span className="logo-icon"></span>
                    <h1>Filament<span>Manager</span></h1>
                </div>
                <button className="theme-btn" onClick={toggleDarkMode}>
                    {darkMode ? '☀️' : '🌙'}
                </button>
            </div>
            <p className="header-subtitle">Správa filamentů pro 3D tisk</p>
            <button className="add-floating-btn" onClick={onAddClick}>
                <span>+</span>
            </button>
        </header>
    );
}

export default Header;