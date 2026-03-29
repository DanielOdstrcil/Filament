import React from 'react';
import FilamentCard from './FilamentCard';
import './FilamentList.css';

function FilamentList({ filaments, onFilamentClick, onEditClick, onDeleteClick }) {
    if (filaments.length === 0) {
        return (
            <div className="empty-state">
                <span className="empty-icon">🖨️</span>
                <p>Žádné filamenty k zobrazení</p>
                <p className="empty-hint">Přidejte svůj první filament</p>
            </div>
        );
    }

    return (
        <div className="filaments-list">
            {filaments.map(filament => (
                <FilamentCard
                    key={filament.id}
                    filament={filament}
                    onClick={() => onFilamentClick(filament)}
                    onEdit={() => onEditClick(filament)}
                    onDelete={() => onDeleteClick(filament.id)}
                />
            ))}
        </div>
    );
}

export default FilamentList;