import React from 'react';
import './DetailModal.css';

function DetailModal({ filament, onClose, onEdit, onDelete }) {
    if (!filament) return null;

    const daysSince = Math.floor((new Date() - new Date(filament.lastUsed)) / (1000 * 60 * 60 * 24));
    const isLowStock = filament.weight < 200;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h3>{filament.name}</h3>
                    <button className="modal-close" onClick={onClose}>&times;</button>
                </div>

                <div className="detail-content">
                    <div className="detail-row">
                        <span className="detail-label">Materiál</span>
                        <span className="detail-value">{filament.material}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">Barva</span>
                        <span className="detail-value">{filament.color || '—'}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">Teplota tisku</span>
                        <span className="detail-value">{filament.temp}°C</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">Teplota podložky</span>
                        <span className="detail-value">{filament.bedTemp}°C</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">Zbývající množství</span>
                        <span className={`detail-value ${isLowStock ? 'warning' : ''}`}>{filament.weight} g</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">Poslední použití</span>
                        <span className="detail-value">{filament.lastUsed} (před {daysSince} dny)</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">Vlhkost</span>
                        <span className="detail-value">{filament.humidity ? filament.humidity + '%' : '—'}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">Potřebuje sušit</span>
                        <span className="detail-value">{filament.needsDrying ? '✅ Ano' : '❌ Ne'}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">Doporučené sušení</span>
                        <span className="detail-value">{filament.dryingTime} při {filament.dryingTemp}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">Výrobce</span>
                        <span className="detail-value">{filament.manufacturer || '—'}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">Poznámka</span>
                        <span className="detail-value">{filament.notes || '—'}</span>
                    </div>
                </div>

                <div className="modal-buttons">
                    <button className="btn-secondary" onClick={onEdit}>✏️ Upravit</button>
                    <button className="btn-danger" onClick={onDelete}>🗑️ Smazat</button>
                    <button className="btn-primary" onClick={onClose}>Zavřít</button>
                </div>
            </div>
        </div>
    );
}

export default DetailModal;