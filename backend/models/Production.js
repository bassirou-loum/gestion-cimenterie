const mongoose = require('mongoose');

const productionSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: [true, 'La date est requise'],
    default: Date.now
  },
  ligne: {
    type: String,
    required: [true, 'La ligne de production est requise'],
    enum: ['Ligne 1', 'Ligne 2', 'Ligne 3']
  },
  typeCiment: {
    type: String,
    required: [true, 'Le type de ciment est requis'],
    enum: ['CPJ 35', 'CPJ 45', 'CPJ 55', 'CPA 55']
  },
  quantiteProduiteT: {
    type: Number,
    required: [true, 'La quantité produite est requise'],
    min: 0
  },
  quantitePrevueT: {
    type: Number,
    required: [true, 'La quantité prévue est requise'],
    min: 0
  },
  tauxUtilisation: {
    type: Number,
    min: 0,
    max: 100
  },
  shift: {
    type: String,
    enum: ['Matin', 'Après-midi', 'Nuit'],
    required: true
  },
  operateur: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  observations: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Calculate taux d'utilisation before saving
productionSchema.pre('save', function(next) {
  if (this.quantitePrevueT > 0) {
    this.tauxUtilisation = Math.round((this.quantiteProduiteT / this.quantitePrevueT) * 100);
  }
  next();
});

module.exports = mongoose.model('Production', productionSchema);
