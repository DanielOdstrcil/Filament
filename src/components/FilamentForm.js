import React, { useState, useEffect } from 'react';
import { materialDatabase, getMaterialData } from '../utils/materialDatabase';
import './FilamentForm.css';

function FilamentForm({ isOpen, onClose, onSave, editingFilament }) {
    const [formData, setFormData] = useState({
        name: '',
        material: '',
        color: '',
        temp: '',
        bedTemp: '',
        weight: '',
        lastUsed: '',
        humidity: '',
        needsDrying: false,
        manufacturer: '',
        notes: ''
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (editingFilament) {
            setFormData({
                name: editingFilament.name,
                material: editingFilament.material,
                color: editingFilament.color || '',
                temp: editingFilament.temp,
                bedTemp: editingFilament.bedTemp,
                weight: editingFilament.weight,
                lastUsed: editingFilament.lastUsed,
                humidity: editingFilament.humidity || '',
                needsDrying: editingFilament.needsDrying,
                manufacturer: editingFilament.manufacturer || '',
                notes: editingFilament.notes || ''
            });
        } else {
            setFormData({
                name: '',
                material: '',
                color: '',
                temp: '',
                bedTemp: '',
                weight: '',
                lastUsed: new Date().toISOString().split('T')[0],
                humidity: '',
                needsDrying: false,
                manufacturer: '',
                notes: ''
            });
        }
    }, [editingFilament]);

    const handleMaterialChange = (material) => {
        const materialData = getMaterialData(material);
        setFormData({
            ...formData,
            material,
            temp: materialData.temp,
            bedTemp: materialData.bedTemp
        });
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Název je povinný';
        if (!formData.material) newErrors.material = 'Materiál je povinný';
        if (!formData.weight) newErrors.weight = 'Množství je povinné';
        else if (formData.weight < 0 || formData.weight > 1000) newErrors.weight = 'Množství 0-1000 g';
        if (!formData.lastUsed) newErrors.lastUsed = 'Datum je povinné';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        onSave({
            ...formData,
            id: editingFilament?.id,
            temp: Number(formData.temp),
            bedTemp: Number(formData.bedTemp),
            weight: Number(formData.weight),
            humidity: formData.humidity ? Number(formData.humidity) : null
        });

        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h3>{editingFilament ? 'Upravit filament' : 'Nový filament'}</h3>
                    <button className="modal-close" onClick={onClose}>&times;</button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Název filamentu *</label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            placeholder="např. PLA Galaxy Black"
                        />
                        {errors.name && <small className="error">{errors.name}</small>}
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Materiál *</label>
                            <select
                                value={formData.material}
                                onChange={(e) => handleMaterialChange(e.target.value)}
                            >
                                <option value="">Vyberte materiál</option>
                                <optgroup label="🌱 Běžné materiály">
                                    <option value="PLA">PLA</option>
                                    <option value="PLA+">PLA+</option>
                                    <option value="PETG">PETG</option>
                                    <option value="ABS">ABS</option>
                                    <option value="ASA">ASA</option>
                                    <option value="TPU">TPU</option>
                                </optgroup>
                                <optgroup label="🔥 Inženýrské">
                                    <option value="Nylon">Nylon</option>
                                    <option value="PC">PC</option>
                                    <option value="PEEK">PEEK</option>
                                </optgroup>
                                <optgroup label="✨ Speciální">
                                    <option value="Wood">Wood Fill</option>
                                    <option value="Carbon">Carbon Fiber</option>
                                    <option value="Glow">Glow in the Dark</option>
                                    <option value="Metal">Metal Fill</option>
                                </optgroup>
                            </select>
                            {errors.material && <small className="error">{errors.material}</small>}
                        </div>

                        <div className="form-group">
                            <label>Barva</label>
                            <input
                                type="text"
                                value={formData.color}
                                onChange={(e) => setFormData({...formData, color: e.target.value})}
                                placeholder="např. Černá"
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Teplota tisku (°C)</label>
                            <input
                                type="number"
                                value={formData.temp}
                                onChange={(e) => setFormData({...formData, temp: e.target.value})}
                                placeholder="automaticky"
                            />
                        </div>

                        <div className="form-group">
                            <label>Teplota podložky (°C)</label>
                            <input
                                type="number"
                                value={formData.bedTemp}
                                onChange={(e) => setFormData({...formData, bedTemp: e.target.value})}
                                placeholder="automaticky"
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Zbývající množství (g) *</label>
                            <input
                                type="number"
                                value={formData.weight}
                                onChange={(e) => setFormData({...formData, weight: e.target.value})}
                                placeholder="např. 750"
                            />
                            {errors.weight && <small className="error">{errors.weight}</small>}
                        </div>

                        <div className="form-group">
                            <label>Poslední použití *</label>
                            <input
                                type="date"
                                value={formData.lastUsed}
                                onChange={(e) => setFormData({...formData, lastUsed: e.target.value})}
                            />
                            {errors.lastUsed && <small className="error">{errors.lastUsed}</small>}
                        </div>
                    </div>

                    <div className="drying-section">
                        <h4>💧 Informace o sušení</h4>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Aktuální vlhkost (%)</label>
                                <input
                                    type="number"
                                    value={formData.humidity}
                                    onChange={(e) => setFormData({...formData, humidity: e.target.value})}
                                    placeholder="např. 35"
                                />
                            </div>
                            <div className="form-group">
                                <label>Potřebuje sušit?</label>
                                <div className="checkbox-wrapper">
                                    <input
                                        type="checkbox"
                                        id="needsDrying"
                                        checked={formData.needsDrying}
                                        onChange={(e) => setFormData({...formData, needsDrying: e.target.checked})}
                                    />
                                    <label htmlFor="needsDrying">Ano, potřebuje sušit</label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Výrobce</label>
                            <input
                                type="text"
                                value={formData.manufacturer}
                                onChange={(e) => setFormData({...formData, manufacturer: e.target.value})}
                                placeholder="např. Prusament"
                            />
                        </div>

                        <div className="form-group">
                            <label>Poznámka</label>
                            <input
                                type="text"
                                value={formData.notes}
                                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                                placeholder="Další informace..."
                            />
                        </div>
                    </div>

                    <div className="modal-buttons">
                        <button type="button" className="btn-secondary" onClick={onClose}>Zrušit</button>
                        <button type="submit" className="btn-primary">Uložit filament</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default FilamentForm;