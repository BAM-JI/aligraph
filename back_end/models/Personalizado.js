const moongoose = require('mongoose');

const PersonalizadosSchema = new moongoose.Schema({
    ubicacion: { type: String, required: true },
    texto: {
        menudeo: { type: Number, default: 0 },
        mayoreo: { type: Number, default: 0 },
        especial: { type: Number, default: 0 },
    },
    aplicacionTela: {
        menudeo: { type: Number, default: 0 },
        mayoreo: { type: Number, default: 0 },
        especial: { type: Number, default: 0 },
    },

    aplicacionSublimado: {
        menudeo: { type: Number, default: 0 },
        mayoreo: { type: Number, default: 0 },
        especial: { type: Number, default: 0 },
    },
    plasta: {
        menudeo: { type: Number, default: 0 },
        mayoreo: { type: Number, default: 0 },
        especial: { type: Number, default: 0 },
    }
}, { timestamps: true });

module.exports = moongoose.model('Personalizado', PersonalizadosSchema)