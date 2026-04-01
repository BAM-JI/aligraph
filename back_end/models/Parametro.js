const mongoose = require('mongoose');

const parametroSchema = new mongoose.Schema({
  bobina: Number,
  luz: Number,
  maquina: Number,
  operario: Number,
  pellon: Number,
  renta: Number,
  pistolaAire: Number,

  deshebradoEva: [
    {
      tipo: String, // "Sencillo", "Medio", "Complejo"
      precio: Number
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('Parametro', parametroSchema);
