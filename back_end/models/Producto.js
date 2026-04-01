const mongoose = require('mongoose');

const productoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    precioBlanco: { type: Number, required: true },
    precioColor: { type: Number} // puede ser opcional si solo tiene un precio
}, {timestamps:true});

module.exports = mongoose.model('Producto', productoSchema)