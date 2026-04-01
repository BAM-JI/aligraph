const express = require('express');
const router = express.Router();
const TamanoBordado = require('../models/TamanoBordado');

// Obtener todos los tamaños
router.get('/', async (req, res) => {
    try{
        const tamanos = await TamanoBordado.find();
        res.json(tamanos);
    }catch (err) {
        res.status(500).json({error: 'Error al obtener tamaños'});
    }
});

// Crear nuevo tamaño
router.post('/', async (req, res) => {
    try{
        const{ tamano, precios } = req.body;
        const nuevo = new TamanoBordado({ tamano, precios});
        await nuevo.save();
        res.status(201).json(nuevo);
    }catch (err){
        res.status(400).json({ error:'Error al crear tamaño '});
    }
});

// Actualizar tamaño
router.put('/:id', async (req, res) => {
    try {
        const { tamano, precios } = req.body;
        const actualizado = await TamanoBordado.findByIdAndUpdate(
            req.params.id,
            { tamano, precios },
            { new: true }
        );
        res.json(actualizado);
    } catch (err) {
        res.status(400).json({ error: 'Error al actualizar tamaño'});
    }
});

// Eliminar Tamaño
router.delete('/:id', async (req, res) => {
    try {
        await TamanoBordado.findByIdAndDelete(req.params.id);
        res.json({ mensaje: 'Tamaño Eliminado'  });
    }catch (err) {
        res.status(400).json({ error: 'Error al eliminar un Tamaño'});
    }
});

module.exports = router;