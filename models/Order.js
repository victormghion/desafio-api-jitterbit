/**
 * Model (Schema) do Pedido no MongoDB
 * Define a estrutura dos dados como serão armazenados no banco
 */

const mongoose = require('mongoose');

// Schema dos itens do pedido
const ItemSchema = new mongoose.Schema({
    productId: {
        type: Number,
        required: [true, 'ID do produto é obrigatório']
    },
    quantity: {
        type: Number,
        required: [true, 'Quantidade é obrigatória'],
        min: [1, 'Quantidade mínima é 1']
    },
    price: {
        type: Number,
        required: [true, 'Preço é obrigatório'],
        min: [0, 'Preço não pode ser negativo']
    }
});

// Schema principal do pedido
const OrderSchema = new mongoose.Schema({
    orderId: {
        type: String,
        required: [true, 'Número do pedido é obrigatório'],
        unique: true,
        trim: true
    },
    value: {
        type: Number,
        required: [true, 'Valor total é obrigatório'],
        min: [0, 'Valor não pode ser negativo']
    },
    creationDate: {
        type: Date,
        required: [true, 'Data de criação é obrigatória'],
        default: Date.now
    },
    items: {
        type: [ItemSchema],
        required: [true, 'Itens do pedido são obrigatórios'],
        validate: {
            validator: function(items) {
                return items && items.length > 0;
            },
            message: 'Pedido deve ter pelo menos um item'
        }
    }
}, {
    timestamps: true // Adiciona createdAt e updatedAt automaticamente
});

// Cria e exporta o model
const Order = mongoose.model('Order', OrderSchema);

module.exports = Order;
