/**
 * Configuração do Swagger para documentação da API
 * Gera documentação automática e interativa
 */

const swaggerJsdoc = require('swagger-jsdoc');

// Metadados da API
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API de Gerenciamento de Pedidos - Jitterbit',
            version: '1.0.0',
            description: `
API RESTful para gerenciamento de pedidos desenvolvida para o teste técnico da Jitterbit.

## Funcionalidades:
- ✅ Criar novos pedidos
- ✅ Consultar pedidos por número
- ✅ Listar todos os pedidos
- ✅ Atualizar pedidos existentes
- ✅ Excluir pedidos

## Autenticação:
Esta API é pública e não requer autenticação.

## Formato dos Dados:
Todos os dados são trafegados em formato JSON.
            `,
            contact: {
                name: 'Desenvolvedor',
            },
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Servidor de Desenvolvimento',
            },
        ],
        components: {
            schemas: {
                Pedido: {
                    type: 'object',
                    required: ['numeroPedido', 'valorTotal', 'dataCriacao', 'items'],
                    properties: {
                        numeroPedido: {
                            type: 'string',
                            example: 'v10089015vdb-01',
                            description: 'Número único do pedido',
                        },
                        valorTotal: {
                            type: 'number',
                            example: 10000,
                            description: 'Valor total do pedido em centavos',
                        },
                        dataCriacao: {
                            type: 'string',
                            format: 'date-time',
                            example: '2023-07-19T12:24:11.5299601+00:00',
                            description: 'Data e hora de criação do pedido',
                        },
                        items: {
                            type: 'array',
                            description: 'Lista de itens do pedido',
                            items: {
                                type: 'object',
                                required: ['idItem', 'quantidadeItem', 'valorItem'],
                                properties: {
                                    idItem: {
                                        type: 'string',
                                        example: '2434',
                                        description: 'ID do produto',
                                    },
                                    quantidadeItem: {
                                        type: 'integer',
                                        example: 1,
                                        description: 'Quantidade do item',
                                    },
                                    valorItem: {
                                        type: 'number',
                                        example: 1000,
                                        description: 'Valor unitário do item',
                                    },
                                },
                            },
                        },
                    },
                },
                PedidoResponse: {
                    type: 'object',
                    properties: {
                        success: {
                            type: 'boolean',
                            example: true,
                        },
                        message: {
                            type: 'string',
                            example: 'Pedido criado com sucesso',
                        },
                        data: {
                            $ref: '#/components/schemas/PedidoMapeado',
                        },
                    },
                },
                PedidoMapeado: {
                    type: 'object',
                    properties: {
                        orderId: {
                            type: 'string',
                            example: 'v10089015vdb-01',
                        },
                        value: {
                            type: 'number',
                            example: 10000,
                        },
                        creationDate: {
                            type: 'string',
                            format: 'date-time',
                            example: '2023-07-19T12:24:11.529Z',
                        },
                        items: {
                            type: 'array',
                            items: {
                                type: 'object',
                                properties: {
                                    productId: {
                                        type: 'integer',
                                        example: 2434,
                                    },
                                    quantity: {
                                        type: 'integer',
                                        example: 1,
                                    },
                                    price: {
                                        type: 'number',
                                        example: 1000,
                                    },
                                },
                            },
                        },
                    },
                },
                Erro: {
                    type: 'object',
                    properties: {
                        success: {
                            type: 'boolean',
                            example: false,
                        },
                        message: {
                            type: 'string',
                            example: 'Erro de validação',
                        },
                        errors: {
                            type: 'array',
                            items: {
                                type: 'string',
                            },
                        },
                    },
                },
            },
        },
    },
    apis: ['./routes/*.js'], // Arquivos onde estão as anotações Swagger
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

module.exports = swaggerSpec;
