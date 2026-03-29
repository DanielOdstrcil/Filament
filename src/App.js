import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import Header from './components/Header';
import Stats from './components/Stats';
import Filters from './components/Filters';
import FilamentForm from './components/FilamentForm';
import FilamentList from './components/FilamentList';
import DetailModal from './components/DetailModal';
import { materialDatabase, getMaterialData } from './utils/materialDatabase';
import useLocalStorage from './hooks/useLocalStorage';  // ← SPRÁVNÝ IMPORT

function App() {
    const [filaments, setFilaments] = useLocalStorage('filaments', []);
    const [filterMaterial, setFilterMaterial] = useState('all');
    const [sortBy, setSortBy] = useState('date');
    const [showLowStockOnly, setShowLowStockOnly] = useState(false);
    const [showDryingOnly, setShowDryingOnly] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingFilament, setEditingFilament] = useState(null);
    const [selectedFilament, setSelectedFilament] = useState(null);
    const [darkMode, setDarkMode] = useLocalStorage('darkMode', false);

    useEffect(() => {
        if (darkMode) {
            document.body.classList.add('dark');
        } else {
            document.body.classList.remove('dark');
        }
    }, [darkMode]);

    const toggleDarkMode = () => setDarkMode(!darkMode);

    const addFilament = (filamentData) => {
        const newFilament = {
            ...filamentData,
            id: Date.now(),
            ...getMaterialData(filamentData.material)
        };
        setFilaments([newFilament, ...filaments]);
        setShowForm(false);
    };

    const updateFilament = (filamentData) => {
        const updated = {
            ...filamentData,
            ...getMaterialData(filamentData.material)
        };
        setFilaments(filaments.map(f => f.id === updated.id ? updated : f));
        setEditingFilament(null);
        setShowForm(false);
    };

    const deleteFilament = (id) => {
        if (window.confirm('Opravdu chcete smazat tento filament?')) {
            setFilaments(filaments.filter(f => f.id !== id));
            setSelectedFilament(null);
        }
    };

    const getFilteredFilaments = useCallback(() => {
        let filtered = [...filaments];

        if (filterMaterial !== 'all') {
            filtered = filtered.filter(f => f.material === filterMaterial);
        }

        if (showLowStockOnly) {
            filtered = filtered.filter(f => f.weight < 200);
        }

        if (showDryingOnly) {
            filtered = filtered.filter(f => f.needsDrying);
        }

        if (sortBy === 'name') {
            filtered.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sortBy === 'weight') {
            filtered.sort((a, b) => a.weight - b.weight);
        } else {
            filtered.sort((a, b) => new Date(b.lastUsed) - new Date(a.lastUsed));
        }

        return filtered;
    }, [filaments, filterMaterial, sortBy, showLowStockOnly, showDryingOnly]);

    const stats = {
        total: filaments.length,
        lowStock: filaments.filter(f => f.weight < 200).length,
        needsDrying: filaments.filter(f => f.needsDrying).length
    };

    // Ukázková data pro první spuštění
    React.useEffect(() => {
        if (filaments.length === 0) {
            const sampleData = [
                {
                    id: Date.now(),
                    name: 'PLA Černá',
                    material: 'PLA',
                    color: 'Černá',
                    temp: 210,
                    bedTemp: 60,
                    weight: 850,
                    lastUsed: new Date().toISOString().split('T')[0],
                    humidity: 18,
                    needsDrying: false,
                    dryingTime: '4-6 hodin',
                    dryingTemp: '50°C',
                    manufacturer: 'Prusament',
                    notes: 'Skvělý pro detailní tisky'
                },
                {
                    id: Date.now() + 1,
                    name: 'PETG Průhledný',
                    material: 'PETG',
                    color: 'Průhledný',
                    temp: 240,
                    bedTemp: 80,
                    weight: 450,
                    lastUsed: new Date().toISOString().split('T')[0],
                    humidity: 35,
                    needsDrying: true,
                    dryingTime: '4-6 hodin',
                    dryingTemp: '65°C',
                    manufacturer: 'Hatchbox',
                    notes: 'Vyžaduje sušení před tiskem'
                }
            ];
            setFilaments(sampleData);
        }
    }, [filaments.length, setFilaments]);

    return (
        <div className="app-container">
            <Header
                darkMode={darkMode}
                toggleDarkMode={toggleDarkMode}
                onAddClick={() => {
                    setEditingFilament(null);
                    setShowForm(true);
                }}
            />

            <main className="app-main">
                <Stats stats={stats} />

                <Filters
                    filterMaterial={filterMaterial}
                    setFilterMaterial={setFilterMaterial}
                    sortBy={sortBy}
                    setSortBy={setSortBy}
                    showLowStockOnly={showLowStockOnly}
                    setShowLowStockOnly={setShowLowStockOnly}
                    showDryingOnly={showDryingOnly}
                    setShowDryingOnly={setShowDryingOnly}
                />

                <FilamentList
                    filaments={getFilteredFilaments()}
                    onFilamentClick={setSelectedFilament}
                    onEditClick={(f) => {
                        setEditingFilament(f);
                        setShowForm(true);
                    }}
                    onDeleteClick={deleteFilament}
                />
            </main>

            <FilamentForm
                isOpen={showForm}
                onClose={() => {
                    setShowForm(false);
                    setEditingFilament(null);
                }}
                onSave={editingFilament ? updateFilament : addFilament}
                editingFilament={editingFilament}
            />

            <DetailModal
                filament={selectedFilament}
                onClose={() => setSelectedFilament(null)}
                onEdit={() => {
                    setEditingFilament(selectedFilament);
                    setSelectedFilament(null);
                    setShowForm(true);
                }}
                onDelete={() => {
                    deleteFilament(selectedFilament?.id);
                    setSelectedFilament(null);
                }}
            />
        </div>
    );
}

export default App;