const express = require('express');
const router = express.Router();
const Producto = require('../models/Producto');

//obtener todos los productos

router.get('/', async (req, res) => {
    try {
        const productos = await Producto.find();
        res.json(productos);
    } catch (err) {
        res.status(500).json({ error: 'Error al obtener los productos' });
    }
});
// Crear nuevo producto
router.post('/', async (req, res) => {
  const { nombre, precioBlanco, precioColor } = req.body;
  try {
    const nuevoProducto = new Producto({ nombre, precioBlanco, precioColor });
    await nuevoProducto.save();
    res.status(201).json(nuevoProducto);
  } catch (err) {
    res.status(400).json({ error: 'Error al crear producto' });
  }
});

// Editar producto
router.put('/:id', async (req, res) => {
  const { nombre, precioBlanco, precioColor } = req.body;
  try {
    const productoActualizado = await Producto.findByIdAndUpdate(
      req.params.id,
      { nombre, precioBlanco, precioColor },
      { new: true }
    );
    res.json(productoActualizado);
  } catch (err) {
    res.status(400).json({ error: 'Error al actualizar producto' });
  }
});

// Eliminar producto
router.delete('/:id', async (req, res) => {
  try {
    await Producto.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Producto eliminado' });
  } catch (err) {
    res.status(400).json({ error: 'Error al eliminar producto' });
  }
});

module.exports = router;
