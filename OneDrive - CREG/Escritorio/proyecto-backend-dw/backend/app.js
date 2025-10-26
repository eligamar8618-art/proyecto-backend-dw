// backend/app.js

// 1. Importar dependencias
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv'); 
const mongoose = require('mongoose'); // Mongoose para la conexión a MongoDB

// 2. Cargar variables de entorno del archivo .env
dotenv.config();

// 3. Inicializar la aplicación Express
const app = express();

// 4. Configuración de Middlewares
app.use(express.json()); // Permite a Express leer datos JSON
app.use(cors()); // Permite peticiones desde el frontend

// 5. Definir el Puerto del Servidor
const PORT = process.env.PORT || 3000; 

// 6. Endpoint Inicial (Ruta de prueba)
app.get('/', (req, res) => {
    res.status(200).send({
        mensaje: "¡Servidor de Backend corriendo correctamente!",
        estado: "OK"
    });
});


// 7. Función principal: Conecta a DB y levanta el servidor
async function conectarDB() {
    try {
        // Conexión usando la URL del archivo .env
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('📦 Conexión a MongoDB: ¡ÉXITO!');

        // Solo levantamos el servidor si la conexión a DB fue exitosa
        app.listen(PORT, () => {
            console.log(`🚀 Servidor Express escuchando en el puerto ${PORT}`);
            console.log(`URL de prueba: http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error('❌ Error al conectar a MongoDB. Revisa tu MONGODB_URI:', error.message);
        process.exit(1); // Sale de la aplicación si hay error de DB
    }
}

// Iniciar la aplicación
conectarDB();