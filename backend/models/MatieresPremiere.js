const mongoose = require('mongoose');

const matieresPremiereSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: [true, 'Le nom de la matière première est requis'],
    trim: true
  },
  type: {
    type: String,
    required: [true, 'Le type est requis'],
    enum: ['Clinker', 'Gypse', 'Calcaire', 'Pouzzolane', 'Additifs']
  },
  stockActuelT: {
    type: Number,
    required: [true, 'Le stock actuel est requis'],
    min: 0
  },
  stockMinimumT: {
    type: Number,
    required: [true, 'Le stock minimum est requis'],
    min: 0
  },
  stockMaximumT: {
    type: Number,
    required: [true, 'Le stock maximum est requis'],
    min: 0
  },
  unite: {
    type: String,
    default: 'Tonnes'
  },
  consommationMoyenneJour: {
    type: Number,
    min: 0
  },
  fournisseur: {
    type: String,
    trim: true
  },
  dernierApprovisionnement: {
    date: Date,
    quantite: Number
  }
}, {
  timestamps: true
});

// Virtual for alert status
matieresPremiereSchema.virtual('alerteStock').get(function() {
  if (this.stockActuelT <= this.stockMinimumT) {
    return 'critique';
  } else if (this.stockActuelT <= this.stockMinimumT * 1.2) {
    return 'avertissement';
  }
  return 'normal';
});

matieresPremiereSchema.set('toJSON', { virtuals: true });
matieresPremiereSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('MatieresPremiere', matieresPremiereSchema);
