/**
 * Servidor Principal da API de Gerenciamento de Pedidos
 * 
 * Este arquivo é o ponto de entrada da aplicação.
 * Configura o Express, conecta ao MongoDB e inicia o servidor.
 */

// Importa dependências necessárias
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Carrega variáveis de ambiente do arquivo .env
dotenv.config();

// Importa função de conexão com banco de dados
const connectDB = require('./config/database');

// Importa configuração do Swagger
const swaggerSpec = require('./config/swagger');
const swaggerUi = require('swagger-ui-express');

// Importa rotas da API
const orderRoutes = require('./routes/orderRoutes');

// Verifica qual tipo de banco de dados usar
const DB_TYPE = process.env.DB_TYPE || 'JSON';

if (DB_TYPE.toUpperCase() === 'MONGODB') {
    // Usa MongoDB real
    const mongoose = require('mongoose');
    global.dbType = 'MONGODB';
} else {
    // Usa banco JSON para testes
    global.dbType = 'JSON';
    console.log('⚠️  Usando banco de dados JSON (apenas para testes)');
}

// Inicializa aplicação Express
const app = express();

// Configura middleware para aceitar dados em formato JSON
app.use(express.json());

// Configura middleware para permitir requisições de outros domínios (CORS)
app.use(cors());

// Configura middleware para logs das requisições no console
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Middleware para tratar erro de JSON inválido
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({
            success: false,
            message: 'JSON inválido. Verifique o formato dos dados enviados.'
        });
    }
    next();
});

// Define rota base para a API
app.get('/', (req, res) => {
    res.json({
        message: 'API de Gerenciamento de Pedidos - Jitterbit',
        version: '1.0.0',
        endpoints: {
            criarPedido: 'POST /order',
            obterPedido: 'GET /order/:orderNumber',
            listarPedidos: 'GET /order/list',
            atualizarPedido: 'PUT /order/:orderNumber',
            deletarPedido: 'DELETE /order/:orderNumber',
        },
        documentacao: 'http://localhost:' + process.env.PORT + '/api-docs',
    });
});

// Monta documentação Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    explorer: true,
    customCss: '.swagger-ui .topbar { display: none }',
}));

// Monta as rotas de pedidos
app.use('/order', orderRoutes);

// Middleware para rotas não encontradas (404)
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Rota ${req.method} ${req.path} não encontrada`
    });
});

// Middleware global para tratamento de erros
app.use((err, req, res, next) => {
    console.error('Erro não tratado:', err);
    
    res.status(500).json({
        success: false,
        message: 'Erro interno no servidor',
        error: process.env.NODE_ENV === 'development' ? err.message : 'Erro desconhecido'
    });
});

// Função para iniciar o servidor
async function startServer() {
    try {
        // Conecta ao banco de dados apenas se for MongoDB
        if (global.dbType === 'MONGODB') {
            await connectDB();
            console.log('✅ Banco de dados MongoDB inicializado');
        } else {
            console.log('⚠️  Usando banco de dados JSON (apenas para testes)');
            console.log('💡 Para usar MongoDB, altere DB_TYPE=MONGODB no arquivo .env');
        }

        // Define a porta do servidor
        const PORT = process.env.PORT || 3000;

        // Inicia o servidor Express
        app.listen(PORT, () => {
            console.log(`\n🚀 Servidor rodando na porta ${PORT}`);
            console.log(`📍 URL: http://localhost:${PORT}`);
            console.log(`🗄️  Tipo de banco: ${global.dbType}`);
            console.log('\nEndpoints disponíveis:');
            console.log('  POST   /order               - Criar novo pedido');
            console.log('  GET    /order/:orderNumber  - Obter pedido específico');
            console.log('  GET    /order/list          - Listar todos os pedidos');
            console.log('  PUT    /order/:orderNumber  - Atualizar pedido');
            console.log('  DELETE /order/:orderNumber  - Excluir pedido\n');
            console.log('📝 Documentação Swagger: http://localhost:' + PORT + '/api-docs\n');
        });

    } catch (error) {
        console.error('❌ Erro ao iniciar servidor:', error);
        process.exit(1);
    }
}

// Inicia o servidor
startServer();

module.exports = app;
