export const materialDatabase = {
    'PLA': { temp: 210, bedTemp: 60, dryingTime: '4-6 hodin', dryingTemp: '50°C', humidityMax: 20 },
    'PLA+': { temp: 220, bedTemp: 65, dryingTime: '4-6 hodin', dryingTemp: '55°C', humidityMax: 20 },
    'PETG': { temp: 240, bedTemp: 80, dryingTime: '4-6 hodin', dryingTemp: '65°C', humidityMax: 15 },
    'ABS': { temp: 250, bedTemp: 100, dryingTime: '4-8 hodin', dryingTemp: '75°C', humidityMax: 10 },
    'ASA': { temp: 250, bedTemp: 100, dryingTime: '4-8 hodin', dryingTemp: '75°C', humidityMax: 10 },
    'TPU': { temp: 230, bedTemp: 60, dryingTime: '4-5 hodin', dryingTemp: '50°C', humidityMax: 15 },
    'Nylon': { temp: 260, bedTemp: 90, dryingTime: '8-12 hodin', dryingTemp: '80°C', humidityMax: 5 },
    'PC': { temp: 280, bedTemp: 110, dryingTime: '6-10 hodin', dryingTemp: '80°C', humidityMax: 10 },
    'PEEK': { temp: 380, bedTemp: 140, dryingTime: '12-24 hodin', dryingTemp: '150°C', humidityMax: 5 },
    'Wood': { temp: 210, bedTemp: 55, dryingTime: '4-6 hodin', dryingTemp: '45°C', humidityMax: 20 },
    'Carbon': { temp: 240, bedTemp: 80, dryingTime: '4-6 hodin', dryingTemp: '65°C', humidityMax: 15 },
    'Glow': { temp: 210, bedTemp: 60, dryingTime: '4-6 hodin', dryingTemp: '50°C', humidityMax: 20 },
    'Metal': { temp: 220, bedTemp: 70, dryingTime: '4-6 hodin', dryingTemp: '55°C', humidityMax: 20 }
};

export const getMaterialData = (material) => {
    if (materialDatabase[material]) {
        return materialDatabase[material];
    }
    return { temp: 0, bedTemp: 0, dryingTime: '4-6 hodin', dryingTemp: '50-60°C', humidityMax: 20 };
};

export const getAllMaterials = () => {
    return Object.keys(materialDatabase);
};