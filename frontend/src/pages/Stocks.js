import React, { useState, useEffect } from 'react';
import { matieresAPI } from '../services/api';
import './Production.css';

const Stocks = () => {
  const [matieres, setMatieres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showStockModal, setShowStockModal] = useState(false);
  const [selectedMatiere, setSelectedMatiere] = useState(null);
  const [stockUpdate, setStockUpdate] = useState({
    type: 'approvisionnement',
    quantite: ''
  });
  const [formData, setFormData] = useState({
    nom: '',
    type: 'Clinker',
    stockActuelT: '',
    stockMinimumT: '',
    stockMaximumT: '',
    consommationMoyenneJour: '',
    fournisseur: ''
  });

  useEffect(() => {
    fetchMatieres();
  }, []);

  const fetchMatieres = async () => {
    try {
      setLoading(true);
      const response = await matieresAPI.getAll();
      setMatieres(response.data.data);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await matieresAPI.create(formData);
      setShowModal(false);
      fetchMatieres();
      setFormData({
        nom: '',
        type: 'Clinker',
        stockActuelT: '',
        stockMinimumT: '',
        stockMaximumT: '',
        consommationMoyenneJour: '',
        fournisseur: ''
      });
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de l\'ajout de la matière première');
    }
  };

  const handleStockUpdate = async (e) => {
    e.preventDefault();
    try {
      await matieresAPI.updateStock(selectedMatiere._id, {
        type: stockUpdate.type,
        quantite: parseFloat(stockUpdate.quantite)
      });
      setShowStockModal(false);
      setSelectedMatiere(null);
      setStockUpdate({ type: 'approvisionnement', quantite: '' });
      fetchMatieres();
    } catch (error) {
      console.error('Erreur:', error);
      alert(error.response?.data?.message || 'Erreur lors de la mise à jour du stock');
    }
  };

  const openStockModal = (matiere) => {
    setSelectedMatiere(matiere);
    setShowStockModal(true);
  };

  const getAlertClass = (matiere) => {
    if (matiere.stockActuelT <= matiere.stockMinimumT) {
      return 'badge-danger';
    } else if (matiere.stockActuelT <= matiere.stockMinimumT * 1.2) {
      return 'badge-warning';
    }
    return 'badge-success';
  };

  if (loading) {
    return <div className="loading">Chargement...</div>;
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Gestion des Stocks</h1>
        <button className="btn-add" onClick={() => setShowModal(true)}>
          + Nouvelle Matière Première
        </button>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Type</th>
              <th>Stock Actuel (T)</th>
              <th>Stock Min (T)</th>
              <th>Stock Max (T)</th>
              <th>Conso. Moy/Jour (T)</th>
              <th>Fournisseur</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {matieres.map((matiere) => (
              <tr key={matiere._id}>
                <td><strong>{matiere.nom}</strong></td>
                <td>{matiere.type}</td>
                <td>{matiere.stockActuelT}</td>
                <td>{matiere.stockMinimumT}</td>
                <td>{matiere.stockMaximumT}</td>
                <td>{matiere.consommationMoyenneJour || 'N/A'}</td>
                <td>{matiere.fournisseur || 'N/A'}</td>
                <td>
                  <span className={`badge ${getAlertClass(matiere)}`}>
                    {matiere.stockActuelT <= matiere.stockMinimumT
                      ? 'Critique'
                      : matiere.stockActuelT <= matiere.stockMinimumT * 1.2
                      ? 'Avertissement'
                      : 'Normal'}
                  </span>
                </td>
                <td>
                  <button
                    className="btn-add"
                    style={{ fontSize: '0.85rem', padding: '0.4rem 0.8rem' }}
                    onClick={() => openStockModal(matiere)}
                  >
                    Gérer Stock
                  </button>
                </td>
              </tr>
            ))}
            {matieres.length === 0 && (
              <tr>
                <td colSpan="9" style={{ textAlign: 'center' }}>
                  Aucune matière première enregistrée
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Nouvelle Matière Première</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Nom</label>
                  <input
                    type="text"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Type</label>
                  <select name="type" value={formData.type} onChange={handleChange}>
                    <option value="Clinker">Clinker</option>
                    <option value="Gypse">Gypse</option>
                    <option value="Calcaire">Calcaire</option>
                    <option value="Pouzzolane">Pouzzolane</option>
                    <option value="Additifs">Additifs</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Stock Actuel (T)</label>
                  <input
                    type="number"
                    name="stockActuelT"
                    value={formData.stockActuelT}
                    onChange={handleChange}
                    required
                    min="0"
                  />
                </div>
                <div className="form-group">
                  <label>Stock Minimum (T)</label>
                  <input
                    type="number"
                    name="stockMinimumT"
                    value={formData.stockMinimumT}
                    onChange={handleChange}
                    required
                    min="0"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Stock Maximum (T)</label>
                  <input
                    type="number"
                    name="stockMaximumT"
                    value={formData.stockMaximumT}
                    onChange={handleChange}
                    required
                    min="0"
                  />
                </div>
                <div className="form-group">
                  <label>Consommation Moy/Jour (T)</label>
                  <input
                    type="number"
                    name="consommationMoyenneJour"
                    value={formData.consommationMoyenneJour}
                    onChange={handleChange}
                    min="0"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Fournisseur</label>
                <input
                  type="text"
                  name="fournisseur"
                  value={formData.fournisseur}
                  onChange={handleChange}
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>
                  Annuler
                </button>
                <button type="submit" className="btn-submit">
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showStockModal && selectedMatiere && (
        <div className="modal-overlay" onClick={() => setShowStockModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '400px' }}>
            <h2>Gérer le Stock</h2>
            <h3 style={{ color: '#7f8c8d', marginBottom: '1.5rem' }}>{selectedMatiere.nom}</h3>
            <p>Stock actuel: <strong>{selectedMatiere.stockActuelT} T</strong></p>

            <form onSubmit={handleStockUpdate}>
              <div className="form-group">
                <label>Type d'opération</label>
                <select
                  value={stockUpdate.type}
                  onChange={(e) => setStockUpdate({ ...stockUpdate, type: e.target.value })}
                >
                  <option value="approvisionnement">Approvisionnement</option>
                  <option value="consommation">Consommation</option>
                </select>
              </div>

              <div className="form-group">
                <label>Quantité (T)</label>
                <input
                  type="number"
                  value={stockUpdate.quantite}
                  onChange={(e) => setStockUpdate({ ...stockUpdate, quantite: e.target.value })}
                  required
                  min="0"
                  step="0.01"
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowStockModal(false)}>
                  Annuler
                </button>
                <button type="submit" className="btn-submit">
                  Valider
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Stocks;
