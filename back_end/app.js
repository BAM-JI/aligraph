const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const errorHandler = require('./middlerwares/errorHandler');
const parametrosRoutes = require('./routes/parametros');
const bordadoRoutes = require('./routes/bordados')
const operariosRoutes = require('./routes/operarios');
const productosRoutes = require('./routes/productos');
const hilosRoutes = require('./routes/hilos')
const tamanosRoutes = require('./routes/tamanos')
const personalizadosRoutes = require('./routes/personalizados')
const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/parametros', parametrosRoutes); 
app.use('/api/bordados', bordadoRoutes)
app.use(errorHandler);
app.use('/api/users', operariosRoutes);
app.use('/api/productos', productosRoutes);
app.use('/api/hilos', hilosRoutes)
app.use('/api/tamanos', tamanosRoutes)
app.use('/api/personalizados', personalizadosRoutes)


module.exports = app;
