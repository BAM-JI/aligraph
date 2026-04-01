const expressc = require('express');
const router = expressc.Router();
const Personalizado = require('../models/Personalizado');

//obetener todo 
router.get('/', async (requestAnimationFrame, res) => {
    try {
        const data = await Personalizado.find();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

//Crear un personalizado nuevo
router.post('/', async (req, res) => {
    try {
        const nuevo = new Personalizado(req.body);
        const guardado = await nuevo.save();
        res.json(guardado);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Actualizamos
router.put('/:id', async (req, res) => {
    try {
        const actualizado = await Personalizado.findByIdAndUpdate(req.params.id, req.body, { new: true});
        res.json(actualizado);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

//Para eliminar
router.delete('/:id', async (req, res) => {
    try {
        await Personalizado.findByIdAndDelete(req.params.id);
        res.json({ mensaje: 'Elimnado correctamente'});
    } catch (err) {
        res.status(400).json({ error: err.message})
    }
});

module.exports = router;