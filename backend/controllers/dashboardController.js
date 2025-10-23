const Production = require('../models/Production');
const MatieresPremiere = require('../models/MatieresPremiere');
const Arret = require('../models/Arret');

// @desc    Get dashboard statistics
// @route   GET /api/dashboard
// @access  Private
exports.getDashboardStats = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const endOfToday = new Date(today);
    endOfToday.setHours(23, 59, 59, 999);

    // Production du jour
    const productionAujourdhui = await Production.aggregate([
      {
        $match: {
          date: { $gte: today, $lte: endOfToday }
        }
      },
      {
        $group: {
          _id: null,
          totalProduit: { $sum: '$quantiteProduiteT' },
          totalPrevu: { $sum: '$quantitePrevueT' },
          tauxMoyen: { $avg: '$tauxUtilisation' }
        }
      }
    ]);

    // Production des 7 derniers jours
    const last7Days = new Date(today);
    last7Days.setDate(last7Days.getDate() - 7);

    const productionSemaine = await Production.aggregate([
      {
        $match: {
          date: { $gte: last7Days, $lte: endOfToday }
        }
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
          totalProduit: { $sum: '$quantiteProduiteT' },
          totalPrevu: { $sum: '$quantitePrevueT' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Production par type de ciment (mois en cours)
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    const productionParType = await Production.aggregate([
      {
        $match: {
          date: { $gte: startOfMonth, $lte: endOfToday }
        }
      },
      {
        $group: {
          _id: '$typeCiment',
          total: { $sum: '$quantiteProduiteT' }
        }
      },
      { $sort: { total: -1 } }
    ]);

    // Arrêts en cours
    const arretsEnCours = await Arret.find({ statut: 'En cours' })
      .populate('responsable', 'nom prenom')
      .sort({ dateDebut: -1 })
      .limit(5);

    // Durée totale des arrêts du jour
    const arretsAujourdhui = await Arret.aggregate([
      {
        $match: {
          dateDebut: { $gte: today, $lte: endOfToday }
        }
      },
      {
        $group: {
          _id: null,
          dureeTotale: { $sum: '$dureeMinutes' },
          nombre: { $sum: 1 }
        }
      }
    ]);

    // Alertes stock
    const matieresPremieres = await MatieresPremiere.find();
    const alertesStock = matieresPremieres.filter(m => {
      return m.stockActuelT <= m.stockMinimumT * 1.2;
    }).map(m => ({
      _id: m._id,
      nom: m.nom,
      stockActuel: m.stockActuelT,
      stockMinimum: m.stockMinimumT,
      alerte: m.alerteStock
    }));

    // Production par ligne (mois en cours)
    const productionParLigne = await Production.aggregate([
      {
        $match: {
          date: { $gte: startOfMonth, $lte: endOfToday }
        }
      },
      {
        $group: {
          _id: '$ligne',
          totalProduit: { $sum: '$quantiteProduiteT' },
          tauxMoyen: { $avg: '$tauxUtilisation' }
        }
      },
      { $sort: { totalProduit: -1 } }
    ]);

    res.json({
      productionAujourdhui: productionAujourdhui[0] || { totalProduit: 0, totalPrevu: 0, tauxMoyen: 0 },
      productionSemaine,
      productionParType,
      productionParLigne,
      arretsEnCours: {
        count: arretsEnCours.length,
        data: arretsEnCours
      },
      arretsAujourdhui: arretsAujourdhui[0] || { dureeTotale: 0, nombre: 0 },
      alertesStock: {
        count: alertesStock.length,
        data: alertesStock
      }
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
