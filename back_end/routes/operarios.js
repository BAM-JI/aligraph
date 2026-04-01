const expres = express = require('express');
const router = expres.Router();
const bcrypt = require('bcrypt');
const User = require('../models/User');

// Crear nuevo operario
router.post('/', async (req, res) => {
  try {
    const { nombre, username, password, role } = req.body;

    if (!nombre || !username || !password || !role)
      return res.status(400).json({ message: 'Todos los campos son obligatorios' });

    const existingUser = await User.findOne({ username });
    if (existingUser)
      return res.status(400).json({ message: 'El nombre de usuario ya existe' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      nombre,
      username,
      password: hashedPassword,
      role,
    });

    await newUser.save();
    res.status(201).json({ message: 'Usuario creado correctamente' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

// Obtener todos los operarios
router.get('/', async (req, res) => {
  try {
    const users = await User.find({}, '-password'); // excluye la contraseña
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener usuarios' });
  }
});

// Actualizar operario
router.put('/:id', async (req, res) => {
  try {
    const { nombre, username, password, role } = req.body;

    const updateFields = { nombre, username, role };
    if (password) {
      updateFields.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      updateFields,
      { new: true }
    );

    if (!updatedUser)
      return res.status(404).json({ message: 'Usuario no encontrado' });

    res.json({ message: 'Usuario actualizado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar usuario' });
  }
});

// Eliminar operario
router.delete('/:id', async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser)
      return res.status(404).json({ message: 'Usuario no encontrado' });

    res.json({ message: 'Usuario eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar usuario' });
  }
});

module.exports = router;