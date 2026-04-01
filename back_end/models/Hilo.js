const mongoose = require('mongoose');

const hiloSchema = new mongoose.Schema({
    producto: {
        type: String,
        required: true,
        trim: true,
    },
    presentacion: {
        type: String,
        required: true,
        trim: true,
    },
    metros: {
        type: Number, required: true 
    },
    precio: {
        type: Number,
        required: true,
        trim: true,
        min: 0,
    }
}, {timestamps: true});

module.exports = mongoose.model('Hilo', hiloSchema)