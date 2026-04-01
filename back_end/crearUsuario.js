// crearUsuario.js
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const uri = 'mongodb://127.0.0.1:27017/serviciosDB'; // cambia el nombre de tu BD
mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const userSchema = new mongoose.Schema({
  username: String,
  password: String,
  role: String,
});
const User = mongoose.model('User', userSchema);

async function crearUsuario() {
  const passwordHasheada = await bcrypt.hash('textiles123', 10);

  const nuevoUsuario = new User({
    username: 'admin',
    password: passwordHasheada,
    role: 'admin',
  });

  await nuevoUsuario.save();
  console.log('✅ Usuario creado con éxito');
  mongoose.disconnect();
}

crearUsuario();
