/**
 * Controller de Pedidos - Versão com Banco de Dados JSON
 * Responsável por gerenciar todas as operações relacionadas a pedidos
 * Usa arquivo JSON como armazenamento temporário para testes
 */

const jsonDB = require('../utils/jsonDatabase');
const { mapInputToDatabase, mapDatabaseToResponse } = require('../utils/dataMapper');

/**
 * POST /order
 * Cria um novo pedido no banco de dados
 */
async function createOrder(req, res) {
    try {
        const inputData = req.body;

        // Valida campos obrigatórios
        if (!inputData.numeroPedido || !inputData.valorTotal || !inputData.dataCriacao || !inputData.items) {
            return res.status(400).json({
                success: false,
                message: 'Campos obrigatórios ausentes',
                requiredFields: ['numeroPedido', 'valorTotal', 'dataCriacao', 'items']
            });
        }

        // Valida se items é um array
        if (!Array.isArray(inputData.items)) {
            return res.status(400).json({
                success: false,
                message: 'O campo "items" deve ser um array'
            });
        }

        // Valida se há pelo menos um item
        if (inputData.items.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'O pedido deve ter pelo menos um item'
            });
        }

        // Mapeia os dados para o formato do banco
        const orderData = mapInputToDatabase(inputData);

        // Cria o pedido no banco de dados JSON
        const order = jsonDB.create(orderData);

        // Retorna sucesso na criação
        res.status(201).json({
            success: true,
            message: 'Pedido criado com sucesso',
            data: mapDatabaseToResponse(order)
        });

    } catch (error) {
        console.error('Erro ao criar pedido:', error);
        
        // Trata erro de pedido duplicado
        if (error.message.includes('Já existe um pedido')) {
            return res.status(409).json({
                success: false,
                message: error.message
            });
        }

        // Erro genérico
        res.status(500).json({
            success: false,
            message: 'Erro interno ao criar pedido',
            error: error.message
        });
    }
}

/**
 * GET /order/:orderNumber
 * Obtém os dados de um pedido específico pelo número
 */
async function getOrder(req, res) {
    try {
        const orderNumber = req.params.orderNumber;

        // Busca o pedido no banco de dados
        const order = jsonDB.findOne(orderNumber);

        // Verifica se o pedido foi encontrado
        if (!order) {
            return res.status(404).json({
                success: false,
                message: `Pedido ${orderNumber} não encontrado`
            });
        }

        // Retorna os dados do pedido
        res.status(200).json({
            success: true,
            data: mapDatabaseToResponse(order)
        });

    } catch (error) {
        console.error('Erro ao buscar pedido:', error);
        
        res.status(500).json({
            success: false,
            message: 'Erro interno ao buscar pedido',
            error: error.message
        });
    }
}

/**
 * GET /order/list
 * Lista todos os pedidos cadastrados no banco de dados
 */
async function getAllOrders(req, res) {
    try {
        // Busca todos os pedidos no banco
        const orders = jsonDB.readAll();

        // Retorna a lista de pedidos
        res.status(200).json({
            success: true,
            count: orders.length,
            data: orders.map(order => mapDatabaseToResponse(order))
        });

    } catch (error) {
        console.error('Erro ao listar pedidos:', error);
        
        res.status(500).json({
            success: false,
            message: 'Erro interno ao listar pedidos',
            error: error.message
        });
    }
}

/**
 * PUT /order/:orderNumber
 * Atualiza um pedido existente
 */
async function updateOrder(req, res) {
    try {
        const orderNumber = req.params.orderNumber;
        const inputData = req.body;

        // Mapeia os novos dados
        const updatedData = mapInputToDatabase(inputData);

        // Atualiza o pedido no banco
        const order = jsonDB.update(orderNumber, updatedData);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: `Pedido ${orderNumber} não encontrado para atualização`
            });
        }

        // Retorna sucesso na atualização
        res.status(200).json({
            success: true,
            message: 'Pedido atualizado com sucesso',
            data: mapDatabaseToResponse(order)
        });

    } catch (error) {
        console.error('Erro ao atualizar pedido:', error);
        
        res.status(500).json({
            success: false,
            message: 'Erro interno ao atualizar pedido',
            error: error.message
        });
    }
}

/**
 * DELETE /order/:orderNumber
 * Exclui um pedido do banco de dados
 */
async function deleteOrder(req, res) {
    try {
        const orderNumber = req.params.orderNumber;

        // Remove o pedido do banco
        const removed = jsonDB.remove(orderNumber);

        if (!removed) {
            return res.status(404).json({
                success: false,
                message: `Pedido ${orderNumber} não encontrado para exclusão`
            });
        }

        // Retorna sucesso na exclusão
        res.status(200).json({
            success: true,
            message: `Pedido ${orderNumber} excluído com sucesso`
        });

    } catch (error) {
        console.error('Erro ao excluir pedido:', error);
        
        res.status(500).json({
            success: false,
            message: 'Erro interno ao excluir pedido',
            error: error.message
        });
    }
}

module.exports = {
    createOrder,
    getOrder,
    getAllOrders,
    updateOrder,
    deleteOrder
};
