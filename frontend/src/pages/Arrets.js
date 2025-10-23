import React, { useState, useEffect } from 'react';
import { arretsAPI } from '../services/api';
import './Production.css';

const Arrets = () => {
  const [arrets, setArrets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    ligne: 'Ligne 1',
    dateDebut: new Date().toISOString().slice(0, 16),
    dateFin: '',
    typeArret: 'Panne',
    description: '',
    impact: 'Moyen',
    statut: 'En cours',
    actionsCorrectives: ''
  });

  useEffect(() => {
    fetchArrets();
  }, []);

  const fetchArrets = async () => {
    try {
      setLoading(true);
      const response = await arretsAPI.getAll();
      setArrets(response.data.data);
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
      const dataToSend = { ...formData };
      if (!dataToSend.dateFin) {
        delete dataToSend.dateFin;
      }
      await arretsAPI.create(dataToSend);
      setShowModal(false);
      fetchArrets();
      setFormData({
        ligne: 'Ligne 1',
        dateDebut: new Date().toISOString().slice(0, 16),
        dateFin: '',
        typeArret: 'Panne',
        description: '',
        impact: 'Moyen',
        statut: 'En cours',
        actionsCorrectives: ''
      });
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de l\'ajout de l\'arrêt');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet arrêt ?')) {
      try {
        await arretsAPI.delete(id);
        fetchArrets();
      } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors de la suppression');
      }
    }
  };

  const getImpactClass = (impact) => {
    switch (impact) {
      case 'Critique':
        return 'badge-danger';
      case 'Élevé':
        return 'badge-warning';
      case 'Moyen':
        return 'badge-warning';
      case 'Faible':
        return 'badge-success';
      default:
        return 'badge-success';
    }
  };

  const getStatutClass = (statut) => {
    switch (statut) {
      case 'En cours':
        return 'badge-warning';
      case 'Résolu':
        return 'badge-success';
      case 'En attente':
        return 'badge-danger';
      default:
        return 'badge-success';
    }
  };

  if (loading) {
    return <div className="loading">Chargement...</div>;
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Gestion des Arrêts</h1>
        <button className="btn-add" onClick={() => setShowModal(true)}>
          + Nouvel Arrêt
        </button>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Ligne</th>
              <th>Type</th>
              <th>Description</th>
              <th>Date Début</th>
              <th>Date Fin</th>
              <th>Durée (min)</th>
              <th>Impact</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {arrets.map((arret) => (
              <tr key={arret._id}>
                <td>{arret.ligne}</td>
                <td>{arret.typeArret}</td>
                <td style={{ maxWidth: '200px' }}>{arret.description}</td>
                <td>{new Date(arret.dateDebut).toLocaleString('fr-FR')}</td>
                <td>
                  {arret.dateFin
                    ? new Date(arret.dateFin).toLocaleString('fr-FR')
                    : 'En cours'}
                </td>
                <td>{arret.dureeMinutes || 'N/A'}</td>
                <td>
                  <span className={`badge ${getImpactClass(arret.impact)}`}>
                    {arret.impact}
                  </span>
                </td>
                <td>
                  <span className={`badge ${getStatutClass(arret.statut)}`}>
                    {arret.statut}
                  </span>
                </td>
                <td>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(arret._id)}
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
            {arrets.length === 0 && (
              <tr>
                <td colSpan="9" style={{ textAlign: 'center' }}>
                  Aucun arrêt enregistré
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Nouvel Arrêt</h2>
            <form onSubmit={handleSubmit}>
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
                  <label>Type d'Arrêt</label>
                  <select name="typeArret" value={formData.typeArret} onChange={handleChange}>
                    <option value="Panne">Panne</option>
                    <option value="Maintenance préventive">Maintenance préventive</option>
                    <option value="Maintenance corrective">Maintenance corrective</option>
                    <option value="Manque matière première">Manque matière première</option>
                    <option value="Coupure électrique">Coupure électrique</option>
                    <option value="Autre">Autre</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Date et Heure Début</label>
                  <input
                    type="datetime-local"
                    name="dateDebut"
                    value={formData.dateDebut}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Date et Heure Fin (optionnel)</label>
                  <input
                    type="datetime-local"
                    name="dateFin"
                    value={formData.dateFin}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Impact</label>
                  <select name="impact" value={formData.impact} onChange={handleChange}>
                    <option value="Faible">Faible</option>
                    <option value="Moyen">Moyen</option>
                    <option value="Élevé">Élevé</option>
                    <option value="Critique">Critique</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Statut</label>
                  <select name="statut" value={formData.statut} onChange={handleChange}>
                    <option value="En cours">En cours</option>
                    <option value="Résolu">Résolu</option>
                    <option value="En attente">En attente</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  required
                />
              </div>

              <div className="form-group">
                <label>Actions Correctives</label>
                <textarea
                  name="actionsCorrectives"
                  value={formData.actionsCorrectives}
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

export default Arrets;
