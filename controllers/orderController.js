/**
 * Controller de Pedidos
 * Responsável por gerenciar todas as operações relacionadas a pedidos
 * Inclui: criação, leitura, atualização e exclusão
 */

const Order = require('../models/Order');
const { mapInputToDatabase, mapDatabaseToResponse } = require('../utils/dataMapper');

/**
 * POST /order
 * Cria um novo pedido no banco de dados
 * 
 * @route POST /order
 * @access Público
 */
async function createOrder(req, res) {
    try {
        // Recebe os dados do body da requisição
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

        // Verifica se já existe pedido com mesmo número
        const existingOrder = await Order.findOne({ orderId: orderData.orderId });
        if (existingOrder) {
            return res.status(409).json({
                success: false,
                message: `Já existe um pedido com o número ${orderData.orderId}`
            });
        }

        // Cria o pedido no banco de dados
        const order = await Order.create(orderData);

        // Retorna sucesso na criação
        res.status(201).json({
            success: true,
            message: 'Pedido criado com sucesso',
            data: mapDatabaseToResponse(order)
        });

    } catch (error) {
        console.error('Erro ao criar pedido:', error);
        
        // Trata erros de validação do mongoose
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                message: 'Erro de validação',
                errors: messages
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
 * 
 * @route GET /order/:orderNumber
 * @access Público
 */
async function getOrder(req, res) {
    try {
        const orderNumber = req.params.orderNumber;

        // Busca o pedido no banco de dados
        const order = await Order.findOne({ orderId: orderNumber });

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
 * 
 * @route GET /order/list
 * @access Público
 */
async function getAllOrders(req, res) {
    try {
        // Busca todos os pedidos no banco
        const orders = await Order.find().sort({ creationDate: -1 }); // Ordena por data mais recente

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
 * 
 * @route PUT /order/:orderNumber
 * @access Público
 */
async function updateOrder(req, res) {
    try {
        const orderNumber = req.params.orderNumber;
        const inputData = req.body;

        // Busca o pedido existente
        const existingOrder = await Order.findOne({ orderId: orderNumber });

        if (!existingOrder) {
            return res.status(404).json({
                success: false,
                message: `Pedido ${orderNumber} não encontrado para atualização`
            });
        }

        // Mapeia os novos dados
        const updatedData = mapInputToDatabase(inputData);

        // Atualiza o pedido no banco
        const order = await Order.findOneAndUpdate(
            { orderId: orderNumber },
            updatedData,
            {
                new: true,           // Retorna o documento atualizado
                runValidators: true  // Executa validações na atualização
            }
        );

        // Retorna sucesso na atualização
        res.status(200).json({
            success: true,
            message: 'Pedido atualizado com sucesso',
            data: mapDatabaseToResponse(order)
        });

    } catch (error) {
        console.error('Erro ao atualizar pedido:', error);
        
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                message: 'Erro de validação',
                errors: messages
            });
        }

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
 * 
 * @route DELETE /order/:orderNumber
 * @access Público
 */
async function deleteOrder(req, res) {
    try {
        const orderNumber = req.params.orderNumber;

        // Busca o pedido existente
        const order = await Order.findOne({ orderId: orderNumber });

        if (!order) {
            return res.status(404).json({
                success: false,
                message: `Pedido ${orderNumber} não encontrado para exclusão`
            });
        }

        // Remove o pedido do banco
        await Order.deleteOne({ orderId: orderNumber });

        // Retorna sucesso na exclusão
        res.status(200).json({
            success: true,
            message: `Pedido ${orderNumber} excluído com sucesso`,
            deletedOrder: mapDatabaseToResponse(order)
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
