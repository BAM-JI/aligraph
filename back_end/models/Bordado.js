const mongoose = require('mongoose');

const BordadoSchema = new mongoose.Schema({
    nombre: { type: String, required: true},
    descripcion: { type: String },
  detalles: { type: String },
  imagenUrl: { type: String, required: true },
  precios: {
    menudeo: { type: Number, required: true },
    mayoreo: { type: Number, required: true },
    especial: { type: Number, required: true }
  }
}, {timestamps: true});

module.exports = mongoose.model('Bordado', BordadoSchema);
