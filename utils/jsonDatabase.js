/**
 * Banco de dados em memória usando arquivo JSON
 * Esta é uma alternativa para testes sem MongoDB instalado
 * 
 * ATENÇÃO: Este é apenas para fins de teste e demonstração.
 * Para produção, use o MongoDB real configurado no .env
 */

const fs = require('fs');
const path = require('path');

// Caminho do arquivo JSON que armazena os pedidos
const DB_FILE = path.join(__dirname, '../data/db.json');

/**
 * Garante que o diretório data existe
 */
function ensureDataDir() {
    const dataDir = path.join(__dirname, '../data');
    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
    }
}

/**
 * Inicializa o banco de dados se não existir
 */
function initDB() {
    ensureDataDir();
    if (!fs.existsSync(DB_FILE)) {
        fs.writeFileSync(DB_FILE, JSON.stringify({ orders: [] }, null, 2));
    }
}

/**
 * Lê todos os pedidos do banco de dados
 * @returns {Array} Lista de pedidos
 */
function readAll() {
    initDB();
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data).orders;
}

/**
 * Salva a lista completa de pedidos no banco de dados
 * @param {Array} orders - Lista de pedidos para salvar
 */
function writeAll(orders) {
    ensureDataDir();
    fs.writeFileSync(DB_FILE, JSON.stringify({ orders }, null, 2), 'utf-8');
}

/**
 * Busca um pedido pelo orderId
 * @param {String} orderId - Número do pedido
 * @returns {Object|null} Pedido encontrado ou null
 */
function findOne(orderId) {
    const orders = readAll();
    const order = orders.find(o => o.orderId === orderId);
    return order || null;
}

/**
 * Cria um novo pedido
 * @param {Object} orderData - Dados do pedido
 * @returns {Object} Pedido criado
 */
function create(orderData) {
    const orders = readAll();
    
    // Verifica se já existe pedido com mesmo número
    const existing = orders.find(o => o.orderId === orderData.orderId);
    if (existing) {
        throw new Error(`Já existe um pedido com o número ${orderData.orderId}`);
    }
    
    // Adiciona timestamps
    const newOrder = {
        ...orderData,
        _id: String(Date.now()),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    
    orders.push(newOrder);
    writeAll(orders);
    
    return newOrder;
}

/**
 * Atualiza um pedido existente
 * @param {String} orderId - Número do pedido
 * @param {Object} updateData - Novos dados do pedido
 * @returns {Object|null} Pedido atualizado ou null
 */
function update(orderId, updateData) {
    const orders = readAll();
    const index = orders.findIndex(o => o.orderId === orderId);
    
    if (index === -1) {
        return null;
    }
    
    // Atualiza o pedido
    orders[index] = {
        ...orders[index],
        ...updateData,
        updatedAt: new Date().toISOString()
    };
    
    writeAll(orders);
    return orders[index];
}

/**
 * Remove um pedido do banco de dados
 * @param {String} orderId - Número do pedido
 * @returns {Boolean} true se removido, false se não encontrado
 */
function remove(orderId) {
    const orders = readAll();
    const index = orders.findIndex(o => o.orderId === orderId);
    
    if (index === -1) {
        return false;
    }
    
    const deleted = orders.splice(index, 1)[0];
    writeAll(orders);
    return true;
}

module.exports = {
    readAll,
    findOne,
    create,
    update,
    remove
};
