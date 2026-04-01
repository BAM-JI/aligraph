import mongoose from "mongoose";

const productSchema = new mongoose({
    nombre: { type: String, required: true },
    descripcion: String,
    imagenUrl: String,
    tipoDeServicio: { type: String, required: true },
    puntadas: Number,
    tipoHilo: String,
    precioFinal: Number,
    es3D: Boolean,
    eva: {
        cm2: Number,
        costo: Number
    },
    aireCaliente: {
        piezas: Number,
        costo: Number
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Product', productSchema);


