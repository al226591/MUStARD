// Importa el framework Express para crear el servidor
const express = require('express');

// Importa MongoClient para conectarse a MongoDB
const { MongoClient, ServerApiVersion } = require('mongodb');

// Inicializa la app de Express
const app = express();

// Puerto donde correrá el servidor
const PORT = 3000;


// URI de conexión a MongoDB Atlas (base de datos en la nube)
const uri = "mongodb://gustavo19guzman19:Guhg1924@ac-lau1plt-shard-00-00.onqhrrw.mongodb.net:27017,ac-lau1plt-shard-00-01.onqhrrw.mongodb.net:27017,ac-lau1plt-shard-00-02.onqhrrw.mongodb.net:27017/?ssl=true&replicaSet=atlas-mz54t9-shard-0&authSource=admin&appName=Cluster0";

// Crea el cliente de MongoDB con configuración de la API
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1, // versión de la API
        strict: true, // modo estricto
        deprecationErrors: true // errores si usas funciones obsoletas
    }
});


// Permite servir archivos estáticos desde la carpeta "public"
// (HTML, CSS, JS del frontend)
app.use(express.static('public'));


// Función principal para iniciar el servidor
async function start() {
    try {
        // Conexión a la base de datos
        await client.connect();
        console.log("Conectado a MongoDB");

        // Endpoint GET para obtener un speaker aleatorio
        app.get('/api/random-speaker', async (req, res) => {
            try {
                // Selecciona la base de datos
                const db = client.db("SWII");

                // Selecciona la colección
                const collection = db.collection("MUStARD");

                // Obtiene un documento (el primero que encuentre)
                const result = await collection.findOne();

                // Muestra el documento completo en consola
                console.log("RESULTADO:", result);

                // Si no hay datos, manda error 404
                if (!result) {
                    return res.status(404).json({ error: "No hay datos" });
                }

                // Obtiene todas las llaves del documento excepto el _id
                const keys = Object.keys(result).filter(k => k !== "_id");

                // Selecciona una llave al azar
                const randomKey = keys[Math.floor(Math.random() * keys.length)];

                // Obtiene el contenido asociado a esa llave
                const randomData = result[randomKey];

                // Muestra el dato aleatorio en consola
                console.log(randomData);

                // Envía el dato como respuesta en formato JSON
                res.json(randomData);

            } catch (err) {
                // Manejo de errores internos del endpoint
                res.status(500).json({ error: err.message });
            }
        });

        // Inicia el servidor en el puerto definido
        app.listen(PORT, () =>
            console.log(`Servidor en http://localhost:${PORT}`)
        );

    } catch (err) {
        // Error al conectar con MongoDB
        console.error("Error de conexión:", err);
    }
}

// Ejecuta la función principal
start();