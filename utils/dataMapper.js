/**
 * Utilitário para mapeamento de dados
 * Responsável por transformar os dados do formato de entrada para o formato do banco de dados
 */

/**
 * Mapeia o JSON de entrada para o formato esperado pelo MongoDB
 * Transforma campos do português para inglês e ajusta tipos de dados
 * 
 * @param {Object} inputData - Dados recebidos na requisição
 * @returns {Object} - Dados mapeados para o formato do banco
 */
function mapInputToDatabase(inputData) {
    // Extrai os dados do pedido
    const { numeroPedido, valorTotal, dataCriacao, items } = inputData;

    // Mapeia os itens do pedido
    const mappedItems = items.map(item => ({
        productId: parseInt(item.idItem),      // Converte string para número
        quantity: parseInt(item.quantidadeItem), // Converte string para número
        price: parseFloat(item.valorItem)       // Converte para número decimal
    }));

    // Cria o objeto no formato do banco de dados
    const orderData = {
        orderId: numeroPedido,                  // numeroPedido → orderId
        value: parseFloat(valorTotal),          // valorTotal → value (converte para número)
        creationDate: new Date(dataCriacao),   // dataCriacao → creationDate (converte para Date)
        items: mappedItems                      // items → items (mapeia campos internos)
    };

    return orderData;
}

/**
 * Mapeia os dados do banco para o formato de resposta da API
 * (Opcional - caso queira retornar em um formato específico)
 * 
 * @param {Object} order - Pedido do banco de dados
 * @returns {Object} - Dados formatados para resposta
 */
function mapDatabaseToResponse(order) {
    return {
        orderId: order.orderId,
        value: order.value,
        creationDate: order.creationDate,
        items: order.items.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price
        }))
    };
}

module.exports = {
    mapInputToDatabase,
    mapDatabaseToResponse
};
