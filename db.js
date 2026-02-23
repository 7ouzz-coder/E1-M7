const { Pool } = require('pg');

const config = {
    user: 'postgres', // Cambiar por usuario local de PostgreSQL
    host: 'localhost',
    database: 'test', // Cambiar por nombre de base de datos local de PostgreSQL
    password: 'postgres', // Cambiar por pw local de PostgreSQL
    port: 5432,
};

const pool = new Pool(config);

async function verifyConnection() {
    let client;
    try {
        client = await pool.connect();
        console.log('Conectado a base de datos con exito');
    } catch (err) {
        console.error('Error al conectar a la base de datos:', err);
    } finally {
        if (client) {
            client.release();
            await pool.end();
        }
    }
}

verifyConnection();