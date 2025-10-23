import React, { useState, useEffect } from 'react';
import { productionAPI } from '../services/api';
import './Production.css';

const Production = () => {
  const [productions, setProductions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    ligne: 'Ligne 1',
    typeCiment: 'CPJ 35',
    quantiteProduiteT: '',
    quantitePrevueT: '',
    shift: 'Matin',
    date: new Date().toISOString().split('T')[0],
    observations: ''
  });

  useEffect(() => {
    fetchProductions();
  }, []);

  const fetchProductions = async () => {
    try {
      setLoading(true);
      const response = await productionAPI.getAll();
      setProductions(response.data.data);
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
      await productionAPI.create(formData);
      setShowModal(false);
      fetchProductions();
      setFormData({
        ligne: 'Ligne 1',
        typeCiment: 'CPJ 35',
        quantiteProduiteT: '',
        quantitePrevueT: '',
        shift: 'Matin',
        date: new Date().toISOString().split('T')[0],
        observations: ''
      });
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de l\'ajout de la production');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette production ?')) {
      try {
        await productionAPI.delete(id);
        fetchProductions();
      } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors de la suppression');
      }
    }
  };

  if (loading) {
    return <div className="loading">Chargement...</div>;
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Gestion de la Production</h1>
        <button className="btn-add" onClick={() => setShowModal(true)}>
          + Nouvelle Production
        </button>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Ligne</th>
              <th>Type Ciment</th>
              <th>Produit (T)</th>
              <th>Prévu (T)</th>
              <th>Taux</th>
              <th>Shift</th>
              <th>Opérateur</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {productions.map((prod) => (
              <tr key={prod._id}>
                <td>{new Date(prod.date).toLocaleDateString('fr-FR')}</td>
                <td>{prod.ligne}</td>
                <td>{prod.typeCiment}</td>
                <td>{prod.quantiteProduiteT}</td>
                <td>{prod.quantitePrevueT}</td>
                <td>
                  <span
                    className={`badge ${
                      prod.tauxUtilisation >= 80
                        ? 'badge-success'
                        : prod.tauxUtilisation >= 60
                        ? 'badge-warning'
                        : 'badge-danger'
                    }`}
                  >
                    {prod.tauxUtilisation}%
                  </span>
                </td>
                <td>{prod.shift}</td>
                <td>
                  {prod.operateur?.prenom} {prod.operateur?.nom}
                </td>
                <td>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(prod._id)}
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
            {productions.length === 0 && (
              <tr>
                <td colSpan="9" style={{ textAlign: 'center' }}>
                  Aucune production enregistrée
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Nouvelle Production</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Shift</label>
                  <select name="shift" value={formData.shift} onChange={handleChange}>
                    <option value="Matin">Matin</option>
                    <option value="Après-midi">Après-midi</option>
                    <option value="Nuit">Nuit</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Ligne</label>
                  <select name="ligne" value={formData.ligne} onChange={handleChange}>
                    <option value="Ligne 1">Ligne 1</option>
                    <option value="Ligne 2">Ligne 2</option>
                    <option value="Ligne 3">Ligne 3</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Type de Ciment</label>
                  <select
                    name="typeCiment"
                    value={formData.typeCiment}
                    onChange={handleChange}
                  >
                    <option value="CPJ 35">CPJ 35</option>
                    <option value="CPJ 45">CPJ 45</option>
                    <option value="CPJ 55">CPJ 55</option>
                    <option value="CPA 55">CPA 55</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Quantité Produite (T)</label>
                  <input
                    type="number"
                    name="quantiteProduiteT"
                    value={formData.quantiteProduiteT}
                    onChange={handleChange}
                    required
                    min="0"
                  />
                </div>
                <div className="form-group">
                  <label>Quantité Prévue (T)</label>
                  <input
                    type="number"
                    name="quantitePrevueT"
                    value={formData.quantitePrevueT}
                    onChange={handleChange}
                    required
                    min="0"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Observations</label>
                <textarea
                  name="observations"
                  value={formData.observations}
                  onChange={handleChange}
                  rows="3"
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
    </div>
  );
};

export default Production;
