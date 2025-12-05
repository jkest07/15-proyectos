const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

// Rutas
const userRoutes = require('./routes/userRoutes');

const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.json({
        mensaje: 'API de Gestión de Tareas',
        version: '1.0.0',
        endpoints: {
            users: '/api/users',
            teams: '/api/teams',
            tasks: '/api/tasks'
        }
    });
});

app.use('/api/users', userRoutes);

// 404
app.use((req, res) => {
    res.status(404).json({
        error: 'Ruta no encontrada',
        mensaje: `No se encontró ${req.method} ${req.url}`
    });
});

// Error handler
app.use((error, req, res, next) => {
    console.error('Error:', error);
    res.status(error.status || 500).json({
        error: error.message || 'Error interno del servidor'
    });
});

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});
