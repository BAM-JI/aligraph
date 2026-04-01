const express = require('express');
const router = express.Router();
const Parametro = require('../models/Parametro');

// Obtener los parámetros
router.get('/', async (req, res) => {
  try {
    const parametros = await Parametro.findOne();
    if (!parametros) {
      return res.status(404).json({ error: 'No se encontraron parámetros.' });
    }
    res.json(parametros);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener los parámetros' });
  }
});

// Actualizar o crear los parámetros
router.put('/', async (req, res) => {
  try {
    const update = req.body;
    const result = await Parametro.findOneAndUpdate({}, update, {
      new: true,
      upsert: true,
    });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar los parámetros' });
  }
});

module.exports = router;
