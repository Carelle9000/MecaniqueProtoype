import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './VehicleSearch.css';

function VehicleSearch() {
  const { t } = useTranslation();
  const [vehicleType, setVehicleType] = useState('');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');

  const vehicleTypes = ['Voiture', 'Camion', 'Engin BTP', 'Moto'];
  const brands = {
    'Voiture': ['Toyota', 'Peugeot', 'Renault', 'Honda', 'Nissan'],
    'Camion': ['Mercedes', 'MAN', 'Volvo', 'DAF', 'Iveco'],
    'Engin BTP': ['Caterpillar', 'Komatsu', 'JCB', 'John Deere'],
    'Moto': ['Yamaha', 'Honda', 'Suzuki', 'Bajaj']
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (vehicleType && brand && model) {
      window.location.href = `/catalogue?vehicle=${vehicleType}&brand=${brand}&model=${model}`;
    }
  };

  return (
    <div className="vehicle-search">
      <div className="container">
        <h1>
          <i className="fas fa-car"></i> Rechercher par Véhicule
        </h1>
        <p className="subtitle">
          <i className="fas fa-search"></i>
          {' '}Trouvez les pièces compatibles avec votre véhicule
        </p>

        <div className="search-form-wrapper">
          <form onSubmit={handleSearch}>
            <div className="form-row">
              <div className="form-group">
                <label>
                  <i className="fas fa-truck"></i> Type de Véhicule *
                </label>
                <select value={vehicleType} onChange={(e) => setVehicleType(e.target.value)} required>
                  <option value="">Sélectionnez un type</option>
                  {vehicleTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>
                  <i className="fas fa-flag"></i> Marque *
                </label>
                <select value={brand} onChange={(e) => setBrand(e.target.value)} disabled={!vehicleType} required>
                  <option value="">Sélectionnez une marque</option>
                  {vehicleType && brands[vehicleType]?.map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>
                  <i className="fas fa-tag"></i> Modèle *
                </label>
                <input
                  type="text"
                  placeholder="Ex: Corolla, 206..."
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn" disabled={!vehicleType || !brand || !model}>
              <i className="fas fa-search"></i> Chercher les Pièces
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default VehicleSearch;
