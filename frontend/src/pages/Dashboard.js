import React, { useState, useEffect } from 'react';
import { dashboardAPI } from '../services/api';
import Card from '../components/Card';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      const response = await dashboardAPI.getStats();
      setStats(response.data);
      setError(null);
    } catch (err) {
      setError('Erreur lors du chargement des statistiques');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Chargement...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (!stats) return null;

  return (
    <div className="dashboard">
      <h1>Tableau de Bord</h1>

      <div className="stats-grid">
        <Card
          title="Production du jour"
          value={`${stats.productionAujourdhui?.totalProduit?.toFixed(0) || 0} T`}
          subtitle={`Prévu: ${stats.productionAujourdhui?.totalPrevu?.toFixed(0) || 0} T`}
          color="primary"
        />
        <Card
          title="Taux d'utilisation"
          value={`${stats.productionAujourdhui?.tauxMoyen?.toFixed(1) || 0}%`}
          color={
            stats.productionAujourdhui?.tauxMoyen >= 80
              ? 'success'
              : stats.productionAujourdhui?.tauxMoyen >= 60
              ? 'warning'
              : 'danger'
          }
        />
        <Card
          title="Arrêts en cours"
          value={stats.arretsEnCours?.count || 0}
          color="warning"
        />
        <Card
          title="Alertes stock"
          value={stats.alertesStock?.count || 0}
          color={stats.alertesStock?.count > 0 ? 'danger' : 'success'}
        />
      </div>

      <div className="dashboard-row">
        <div className="dashboard-section">
          <h2>Production par ligne (ce mois)</h2>
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Ligne</th>
                  <th>Production (T)</th>
                  <th>Taux moyen</th>
                </tr>
              </thead>
              <tbody>
                {stats.productionParLigne?.map((ligne, index) => (
                  <tr key={index}>
                    <td>{ligne._id}</td>
                    <td>{ligne.totalProduit?.toFixed(0)}</td>
                    <td>{ligne.tauxMoyen?.toFixed(1)}%</td>
                  </tr>
                ))}
                {(!stats.productionParLigne || stats.productionParLigne.length === 0) && (
                  <tr>
                    <td colSpan="3" style={{ textAlign: 'center' }}>
                      Aucune donnée disponible
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="dashboard-section">
          <h2>Production par type (ce mois)</h2>
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Type de ciment</th>
                  <th>Production (T)</th>
                </tr>
              </thead>
              <tbody>
                {stats.productionParType?.map((type, index) => (
                  <tr key={index}>
                    <td>{type._id}</td>
                    <td>{type.total?.toFixed(0)}</td>
                  </tr>
                ))}
                {(!stats.productionParType || stats.productionParType.length === 0) && (
                  <tr>
                    <td colSpan="2" style={{ textAlign: 'center' }}>
                      Aucune donnée disponible
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {stats.arretsEnCours?.data?.length > 0 && (
        <div className="dashboard-section">
          <h2>Arrêts en cours</h2>
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Ligne</th>
                  <th>Type</th>
                  <th>Description</th>
                  <th>Impact</th>
                  <th>Date début</th>
                </tr>
              </thead>
              <tbody>
                {stats.arretsEnCours.data.map((arret) => (
                  <tr key={arret._id}>
                    <td>{arret.ligne}</td>
                    <td>{arret.typeArret}</td>
                    <td>{arret.description}</td>
                    <td>
                      <span className={`badge badge-${arret.impact.toLowerCase()}`}>
                        {arret.impact}
                      </span>
                    </td>
                    <td>{new Date(arret.dateDebut).toLocaleString('fr-FR')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {stats.alertesStock?.data?.length > 0 && (
        <div className="dashboard-section">
          <h2>Alertes de stock</h2>
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Matière première</th>
                  <th>Stock actuel (T)</th>
                  <th>Stock minimum (T)</th>
                  <th>Statut</th>
                </tr>
              </thead>
              <tbody>
                {stats.alertesStock.data.map((alerte) => (
                  <tr key={alerte._id}>
                    <td>{alerte.nom}</td>
                    <td>{alerte.stockActuel}</td>
                    <td>{alerte.stockMinimum}</td>
                    <td>
                      <span className={`badge badge-${alerte.alerte}`}>
                        {alerte.alerte === 'critique' ? 'Critique' : 'Avertissement'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
