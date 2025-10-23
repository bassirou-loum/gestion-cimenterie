const Production = require('../models/Production');

// @desc    Get all productions
// @route   GET /api/production
// @access  Private
exports.getAllProductions = async (req, res) => {
  try {
    const { startDate, endDate, ligne, typeCiment } = req.query;
    let query = {};

    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    if (ligne) query.ligne = ligne;
    if (typeCiment) query.typeCiment = typeCiment;

    const productions = await Production.find(query)
      .populate('operateur', 'nom prenom')
      .sort({ date: -1 });

    res.json({
      count: productions.length,
      data: productions
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get single production
// @route   GET /api/production/:id
// @access  Private
exports.getProduction = async (req, res) => {
  try {
    const production = await Production.findById(req.params.id)
      .populate('operateur', 'nom prenom');

    if (!production) {
      return res.status(404).json({ message: 'Production non trouvée' });
    }

    res.json(production);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Create production
// @route   POST /api/production
// @access  Private
exports.createProduction = async (req, res) => {
  try {
    const production = await Production.create({
      ...req.body,
      operateur: req.user._id
    });

    res.status(201).json(production);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update production
// @route   PUT /api/production/:id
// @access  Private
exports.updateProduction = async (req, res) => {
  try {
    const production = await Production.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!production) {
      return res.status(404).json({ message: 'Production non trouvée' });
    }

    res.json(production);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete production
// @route   DELETE /api/production/:id
// @access  Private (Admin/Superviseur)
exports.deleteProduction = async (req, res) => {
  try {
    const production = await Production.findByIdAndDelete(req.params.id);

    if (!production) {
      return res.status(404).json({ message: 'Production non trouvée' });
    }

    res.json({ message: 'Production supprimée avec succès' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get production statistics
// @route   GET /api/production/stats/summary
// @access  Private
exports.getProductionStats = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    let matchStage = {};

    if (startDate || endDate) {
      matchStage.date = {};
      if (startDate) matchStage.date.$gte = new Date(startDate);
      if (endDate) matchStage.date.$lte = new Date(endDate);
    }

    const stats = await Production.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: null,
          totalProduit: { $sum: '$quantiteProduiteT' },
          totalPrevu: { $sum: '$quantitePrevueT' },
          tauxMoyen: { $avg: '$tauxUtilisation' },
          nombreEnregistrements: { $sum: 1 }
        }
      }
    ]);

    res.json(stats[0] || {});
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
