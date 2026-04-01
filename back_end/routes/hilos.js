const express = require('express');
const router = express.Router();
const Hilo = require('../models/Hilo');

// GET todos los hilos
router.get('/', async (req, res) => {
  try {
    const hilos = await Hilo.find();
    res.json(hilos);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener los hilos' });
  }
});

// POST nuevo hilo
router.post('/', async (req, res) => {
  try {
    const { producto, presentacion, metros, precio } = req.body;
    const nuevoHilo = new Hilo({ producto, presentacion, metros, precio });
    await nuevoHilo.save();
    res.status(201).json(nuevoHilo);
  } catch (err) {
    res.status(400).json({ error: 'Error al crear hilo' });
  }
});

// DELETE hilo
router.delete('/:id', async (req, res) => {
  try {
    await Hilo.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Hilo eliminado' });
  } catch (err) {
    res.status(400).json({ error: 'Error al eliminar hilo' });
  }
});

// PUT editar hilo
router.put('/:id', async (req, res) => {
  try {
    const { producto, presentacion, metros, precio } = req.body;
    const hiloActualizado = await Hilo.findByIdAndUpdate(
      req.params.id,
      { producto, presentacion, metros, precio },
      { new: true }
    );
    res.json(hiloActualizado);
  } catch (err) {
    res.status(400).json({ error: 'Error al actualizar hilo' });
  }
});

module.exports = router;
