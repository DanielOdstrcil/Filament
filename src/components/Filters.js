import React from 'react';
import './Filters.css';

function Filters({
                     filterMaterial,
                     setFilterMaterial,
                     sortBy,
                     setSortBy,
                     showLowStockOnly,
                     setShowLowStockOnly,
                     showDryingOnly,
                     setShowDryingOnly
                 }) {
    const materials = ['all', 'PLA', 'PLA+', 'PETG', 'ABS', 'ASA', 'TPU', 'Nylon', 'PC'];

    return (
        <div className="filters-section">
            <div className="filter-group">
                <label>Filtrovat podle materiálu</label>
                <select
                    value={filterMaterial}
                    onChange={(e) => {
                        setFilterMaterial(e.target.value);
                        setShowLowStockOnly(false);
                        setShowDryingOnly(false);
                    }}
                >
                    {materials.map(m => (
                        <option key={m} value={m}>
                            {m === 'all' ? 'Všechny materiály' : m}
                        </option>
                    ))}
                </select>
            </div>

            <div className="filter-group">
                <label>Řadit podle</label>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="date">Naposledy použité</option>
                    <option value="name">Název A-Z</option>
                    <option value="weight">Zbývající hmotnost</option>
                </select>
            </div>

            <div className="filter-buttons">
                <button
                    className={`filter-btn ${showLowStockOnly ? 'active' : ''}`}
                    onClick={() => {
                        setShowLowStockOnly(!showLowStockOnly);
                        if (!showLowStockOnly) setShowDryingOnly(false);
                    }}
                >
                    ⚠️ Nízká zásoba
                </button>
                <button
                    className={`filter-btn ${showDryingOnly ? 'active' : ''}`}
                    onClick={() => {
                        setShowDryingOnly(!showDryingOnly);
                        if (!showDryingOnly) setShowLowStockOnly(false);
                    }}
                >
                    💧 Potřebuje sušit
                </button>
            </div>
        </div>
    );
}

export default Filters;