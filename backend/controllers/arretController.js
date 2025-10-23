const Arret = require('../models/Arret');

// @desc    Get all arrets
// @route   GET /api/arrets
// @access  Private
exports.getAllArrets = async (req, res) => {
  try {
    const { startDate, endDate, ligne, statut } = req.query;
    let query = {};

    if (startDate || endDate) {
      query.dateDebut = {};
      if (startDate) query.dateDebut.$gte = new Date(startDate);
      if (endDate) query.dateDebut.$lte = new Date(endDate);
    }

    if (ligne) query.ligne = ligne;
    if (statut) query.statut = statut;

    const arrets = await Arret.find(query)
      .populate('responsable', 'nom prenom')
      .sort({ dateDebut: -1 });

    res.json({
      count: arrets.length,
      data: arrets
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get single arret
// @route   GET /api/arrets/:id
// @access  Private
exports.getArret = async (req, res) => {
  try {
    const arret = await Arret.findById(req.params.id)
      .populate('responsable', 'nom prenom');

    if (!arret) {
      return res.status(404).json({ message: 'Arrêt non trouvé' });
    }

    res.json(arret);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Create arret
// @route   POST /api/arrets
// @access  Private
exports.createArret = async (req, res) => {
  try {
    const arret = await Arret.create({
      ...req.body,
      responsable: req.user._id
    });

    res.status(201).json(arret);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update arret
// @route   PUT /api/arrets/:id
// @access  Private
exports.updateArret = async (req, res) => {
  try {
    const arret = await Arret.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!arret) {
      return res.status(404).json({ message: 'Arrêt non trouvé' });
    }

    res.json(arret);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete arret
// @route   DELETE /api/arrets/:id
// @access  Private (Admin/Superviseur)
exports.deleteArret = async (req, res) => {
  try {
    const arret = await Arret.findByIdAndDelete(req.params.id);

    if (!arret) {
      return res.status(404).json({ message: 'Arrêt non trouvé' });
    }

    res.json({ message: 'Arrêt supprimé avec succès' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get arrets statistics
// @route   GET /api/arrets/stats/summary
// @access  Private
exports.getArretStats = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    let matchStage = {};

    if (startDate || endDate) {
      matchStage.dateDebut = {};
      if (startDate) matchStage.dateDebut.$gte = new Date(startDate);
      if (endDate) matchStage.dateDebut.$lte = new Date(endDate);
    }

    const stats = await Arret.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: '$typeArret',
          nombre: { $sum: 1 },
          dureeTotale: { $sum: '$dureeMinutes' }
        }
      },
      { $sort: { dureeTotale: -1 } }
    ]);

    const total = await Arret.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: null,
          nombreTotal: { $sum: 1 },
          dureeTotale: { $sum: '$dureeMinutes' }
        }
      }
    ]);

    res.json({
      parType: stats,
      total: total[0] || { nombreTotal: 0, dureeTotale: 0 }
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
