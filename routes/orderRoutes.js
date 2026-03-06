/**
 * @swagger
 * tags:
 *   name: Pedidos
 *   description: API para gerenciamento de pedidos
 */

/**
 * @swagger
 * /order:
 *   post:
 *     summary: Cria um novo pedido
 *     tags: [Pedidos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Pedido'
 *     responses:
 *       201:
 *         description: Pedido criado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PedidoResponse'
 *       400:
 *         description: Dados inválidos
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Erro'
 *       409:
 *         description: Pedido já existe
 */

/**
 * @swagger
 * /order/list:
 *   get:
 *     summary: Lista todos os pedidos
 *     tags: [Pedidos]
 *     responses:
 *       200:
 *         description: Lista de pedidos retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 count:
 *                   type: integer
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/PedidoMapeado'
 */

/**
 * @swagger
 * /order/{orderNumber}:
 *   get:
 *     summary: Obtém um pedido específico pelo número
 *     tags: [Pedidos]
 *     parameters:
 *       - in: path
 *         name: orderNumber
 *         required: true
 *         schema:
 *           type: string
 *         description: Número do pedido
 *     responses:
 *       200:
 *         description: Pedido encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PedidoResponse'
 *       404:
 *         description: Pedido não encontrado
 *   put:
 *     summary: Atualiza um pedido existente
 *     tags: [Pedidos]
 *     parameters:
 *       - in: path
 *         name: orderNumber
 *         required: true
 *         schema:
 *           type: string
 *         description: Número do pedido a ser atualizado
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Pedido'
 *     responses:
 *       200:
 *         description: Pedido atualizado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PedidoResponse'
 *       404:
 *         description: Pedido não encontrado
 */

/**
 * @swagger
 * /order/{orderNumber}:
 *   delete:
 *     summary: Exclui um pedido
 *     tags: [Pedidos]
 *     parameters:
 *       - in: path
 *         name: orderNumber
 *         required: true
 *         schema:
 *           type: string
 *         description: Número do pedido a ser excluído
 *     responses:
 *       200:
 *         description: Pedido excluído com sucesso
 *       404:
 *         description: Pedido não encontrado
 */

const express = require('express');
const router = express.Router();

// Importa o controller baseado no tipo de banco de dados configurado
let orderController;
if (global.dbType === 'MONGODB') {
    orderController = require('../controllers/orderController');
} else {
    orderController = require('../controllers/orderControllerJSON');
}

// Rota GET - Listar todos os pedidos (Opcional)
// URL: http://localhost:3000/order/list
router.get('/list', orderController.getAllOrders);

// Rota POST - Criar novo pedido
// URL: http://localhost:3000/order
router.post('/', orderController.createOrder);

// Rota GET - Obter pedido específico pelo número
// URL: http://localhost:3000/order/v10089016vdb
router.get('/:orderNumber', orderController.getOrder);

// Rota PUT - Atualizar pedido existente (Opcional)
// URL: http://localhost:3000/order/v10089016vdb
router.put('/:orderNumber', orderController.updateOrder);

// Rota DELETE - Excluir pedido (Opcional)
// URL: http://localhost:3000/order/v10089016vdb
router.delete('/:orderNumber', orderController.deleteOrder);

module.exports = router;
