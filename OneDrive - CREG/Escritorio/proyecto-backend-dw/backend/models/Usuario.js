// backend/models/Usuario.js

const mongoose = require('mongoose');

// Definición del Esquema (Schema)
const UsuarioSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio.']
    },
    correo_electronico: {
        type: String,
        required: [true, 'El correo electrónico es obligatorio.'],
        unique: true, // No puede haber duplicados
        trim: true,
        lowercase: true,
        match: [/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, 'Por favor, introduce un correo electrónico válido.'] 
    },
    contrasena: {
        type: String,
        required: [true, 'La contraseña es obligatoria.']
    },
    rol: {
        type: String,
        required: [true, 'El rol es obligatorio.'],
        enum: ['admin', 'usuario'], // Solo permite admin o usuario
        default: 'usuario'
    }
}, { timestamps: true });

// Exportar el Modelo
module.exports = mongoose.model('Usuario', UsuarioSchema);