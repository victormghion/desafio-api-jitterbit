/**
 * Módulo de conexão com o banco de dados MongoDB
 * Responsável por estabelecer e gerenciar a conexão com o MongoDB
 */

const mongoose = require('mongoose');

/**
 * Função para conectar ao MongoDB
 * @returns {Promise} Promessa que resolve quando a conexão é estabelecida
 */
async function connectDB() {
    try {
        // Mongoose 7+ não precisa mais dessas opções
        const conn = await mongoose.connect(process.env.MONGODB_URI);

        console.log(`✅ MongoDB Conectado: ${conn.connection.host}`);
        console.log(`📦 Database: ${conn.connection.db.databaseName}`);
        return conn;
    } catch (error) {
        console.error(`❌ Erro na conexão com MongoDB: ${error.message}`);
        console.error(`💡 Verifique se o MongoDB está rodando em ${process.env.MONGODB_URI}`);
        process.exit(1); // Encerra o processo em caso de falha
    }
}

module.exports = connectDB;
