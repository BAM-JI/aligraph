const mongoose = require('mongoose');

const precioPorTipoSchema = new mongoose.Schema({
    menudeo: { type: Number, required: true },
  mayoreo: { type: Number, required: true },
  especial: { type: Number, required: true }
}, { _id: false });

const tamanoBordadoSchema = new mongoose.Schema({
    tamano: { type: String, required: true, unique: true},
    precios: {
        texto: precioPorTipoSchema,
        aplicacion: precioPorTipoSchema,
        plasta: precioPorTipoSchema
    }
},{ timestamps: true});

module.exports = mongoose.model('TamanoBordado', tamanoBordadoSchema);

