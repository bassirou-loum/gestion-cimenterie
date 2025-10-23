const mongoose = require('mongoose');

const arretSchema = new mongoose.Schema({
  ligne: {
    type: String,
    required: [true, 'La ligne est requise'],
    enum: ['Ligne 1', 'Ligne 2', 'Ligne 3']
  },
  dateDebut: {
    type: Date,
    required: [true, 'La date de début est requise']
  },
  dateFin: {
    type: Date
  },
  dureeMinutes: {
    type: Number,
    min: 0
  },
  typeArret: {
    type: String,
    required: [true, 'Le type d\'arrêt est requis'],
    enum: ['Panne', 'Maintenance préventive', 'Maintenance corrective', 'Manque matière première', 'Coupure électrique', 'Autre']
  },
  description: {
    type: String,
    required: [true, 'La description est requise'],
    trim: true
  },
  impact: {
    type: String,
    enum: ['Faible', 'Moyen', 'Élevé', 'Critique'],
    default: 'Moyen'
  },
  responsable: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  statut: {
    type: String,
    enum: ['En cours', 'Résolu', 'En attente'],
    default: 'En cours'
  },
  actionsCorrectives: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Calculate duration before saving
arretSchema.pre('save', function(next) {
  if (this.dateFin && this.dateDebut) {
    this.dureeMinutes = Math.round((this.dateFin - this.dateDebut) / (1000 * 60));
  }
  next();
});

module.exports = mongoose.model('Arret', arretSchema);
