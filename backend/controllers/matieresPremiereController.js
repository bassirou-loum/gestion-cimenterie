const MatieresPremiere = require('../models/MatieresPremiere');

// @desc    Get all matieres premieres
// @route   GET /api/matieres-premieres
// @access  Private
exports.getAllMatieresPremieres = async (req, res) => {
  try {
    const matieresPremieres = await MatieresPremiere.find().sort({ nom: 1 });
    res.json({
      count: matieresPremieres.length,
      data: matieresPremieres
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get single matiere premiere
// @route   GET /api/matieres-premieres/:id
// @access  Private
exports.getMatieresPremiere = async (req, res) => {
  try {
    const matiere = await MatieresPremiere.findById(req.params.id);

    if (!matiere) {
      return res.status(404).json({ message: 'Matière première non trouvée' });
    }

    res.json(matiere);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Create matiere premiere
// @route   POST /api/matieres-premieres
// @access  Private (Admin/Superviseur)
exports.createMatieresPremiere = async (req, res) => {
  try {
    const matiere = await MatieresPremiere.create(req.body);
    res.status(201).json(matiere);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update matiere premiere
// @route   PUT /api/matieres-premieres/:id
// @access  Private
exports.updateMatieresPremiere = async (req, res) => {
  try {
    const matiere = await MatieresPremiere.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!matiere) {
      return res.status(404).json({ message: 'Matière première non trouvée' });
    }

    res.json(matiere);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete matiere premiere
// @route   DELETE /api/matieres-premieres/:id
// @access  Private (Admin)
exports.deleteMatieresPremiere = async (req, res) => {
  try {
    const matiere = await MatieresPremiere.findByIdAndDelete(req.params.id);

    if (!matiere) {
      return res.status(404).json({ message: 'Matière première non trouvée' });
    }

    res.json({ message: 'Matière première supprimée avec succès' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get stock alerts
// @route   GET /api/matieres-premieres/alerts/stock
// @access  Private
exports.getStockAlerts = async (req, res) => {
  try {
    const matieresPremieres = await MatieresPremiere.find();

    const alerts = matieresPremieres.filter(m => {
      return m.stockActuelT <= m.stockMinimumT * 1.2;
    }).map(m => ({
      ...m.toObject(),
      alerteStock: m.alerteStock
    }));

    res.json({
      count: alerts.length,
      data: alerts
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update stock (approvisionnement ou consommation)
// @route   POST /api/matieres-premieres/:id/stock
// @access  Private
exports.updateStock = async (req, res) => {
  try {
    const { quantite, type } = req.body; // type: 'approvisionnement' ou 'consommation'
    const matiere = await MatieresPremiere.findById(req.params.id);

    if (!matiere) {
      return res.status(404).json({ message: 'Matière première non trouvée' });
    }

    if (type === 'approvisionnement') {
      matiere.stockActuelT += quantite;
      matiere.dernierApprovisionnement = {
        date: new Date(),
        quantite
      };
    } else if (type === 'consommation') {
      if (matiere.stockActuelT < quantite) {
        return res.status(400).json({ message: 'Stock insuffisant' });
      }
      matiere.stockActuelT -= quantite;
    }

    await matiere.save();
    res.json(matiere);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
