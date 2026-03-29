import React from 'react';
import './FilamentCard.css';

function FilamentCard({ filament, onClick, onEdit, onDelete }) {
    const isLowStock = filament.weight < 200;
    const daysSince = Math.floor((new Date() - new Date(filament.lastUsed)) / (1000 * 60 * 60 * 24));

    const handleEditClick = (e) => {
        e.stopPropagation();
        onEdit();
    };

    const handleDeleteClick = (e) => {
        e.stopPropagation();
        onDelete();
    };

    return (
        <div className="filament-card" onClick={onClick}>
            <div className="filament-header">
                <h3>{filament.name}</h3>
                <span className="filament-badge">{filament.material}</span>
            </div>

            <div className="filament-details">
                <span className="detail-item">
                    <span className="emoji">🌡️</span> {filament.temp}°C
                </span>
                <span className="detail-item">
                    <span className="emoji">⚖️</span>
                    <span className={isLowStock ? 'weight-warning' : ''}>{filament.weight}g</span>
                </span>
                <span className="detail-item">
                    <span className="emoji">📅</span> před {daysSince} dny
                </span>
            </div>

            {filament.needsDrying && (
                <div className="drying-badge">💧 Potřebuje sušit</div>
            )}

            {isLowStock && (
                <div className="low-stock-badge">⚠️ Nízká zásoba</div>
            )}

            <div className="card-actions">
                <button className="edit-btn" onClick={handleEditClick}>✏️ Upravit</button>
                <button className="delete-btn" onClick={handleDeleteClick}>🗑️ Smazat</button>
            </div>
        </div>
    );
}

export default FilamentCard;