/**
 * Script de teste para a API de Pedidos
 * Testa todos os endpoints usando o módulo http nativo do Node.js
 */

const http = require('http');

// Configurações da API
const HOST = 'localhost';
const PORT = 3000;

/**
 * Faz uma requisição HTTP
 * @param {string} method - Método HTTP (GET, POST, PUT, DELETE)
 * @param {string} path - Caminho da URL
 * @param {object} data - Dados para enviar no body (opcional)
 */
function makeRequest(method, path, data = null) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: HOST,
            port: PORT,
            path: path,
            method: method,
            headers: {
                'Content-Type': 'application/json'
            }
        };

        const req = http.request(options, (res) => {
            let responseBody = '';
            
            res.on('data', (chunk) => {
                responseBody += chunk;
            });
            
            res.on('end', () => {
                try {
                    const responseJson = JSON.parse(responseBody);
                    resolve({
                        statusCode: res.statusCode,
                        data: responseJson
                    });
                } catch (error) {
                    resolve({
                        statusCode: res.statusCode,
                        data: responseBody
                    });
                }
            });
        });

        req.on('error', (error) => {
            reject(error);
        });

        if (data) {
            req.write(JSON.stringify(data));
        }

        req.end();
    });
}

/**
 * Função principal que executa todos os testes
 */
async function runTests() {
    console.log('\n🧪 Iniciando testes da API de Pedidos\n');
    console.log('=' .repeat(60));

    try {
        // Teste 1: Criar novo pedido
        console.log('\n📝 Teste 1: Criar novo pedido (POST /order)');
        console.log('-'.repeat(60));
        
        const newOrderData = {
            numeroPedido: "v10089015vdb-01",
            valorTotal: 10000,
            dataCriacao: "2023-07-19T12:24:11.5299601+00:00",
            items: [
                {
                    idItem: "2434",
                    quantidadeItem: 1,
                    valorItem: 1000
                }
            ]
        };

        const createResponse = await makeRequest('POST', '/order', newOrderData);
        console.log('Status:', createResponse.statusCode);
        console.log('Resposta:', JSON.stringify(createResponse.data, null, 2));

        // Teste 2: Obter pedido criado
        console.log('\n\n🔍 Teste 2: Obter pedido específico (GET /order/v10089015vdb-01)');
        console.log('-'.repeat(60));
        
        const getResponse = await makeRequest('GET', '/order/v10089015vdb-01');
        console.log('Status:', getResponse.statusCode);
        console.log('Resposta:', JSON.stringify(getResponse.data, null, 2));

        // Teste 3: Listar todos os pedidos
        console.log('\n\n📋 Teste 3: Listar todos os pedidos (GET /order/list)');
        console.log('-'.repeat(60));
        
        const listResponse = await makeRequest('GET', '/order/list');
        console.log('Status:', listResponse.statusCode);
        console.log('Resposta:', JSON.stringify(listResponse.data, null, 2));

        // Teste 4: Atualizar pedido
        console.log('\n\n✏️  Teste 4: Atualizar pedido (PUT /order/v10089015vdb-01)');
        console.log('-'.repeat(60));
        
        const updateOrderData = {
            numeroPedido: "v10089015vdb-01",
            valorTotal: 15000,
            dataCriacao: "2023-07-19T12:24:11.5299601+00:00",
            items: [
                {
                    idItem: "2434",
                    quantidadeItem: 2,
                    valorItem: 1000
                },
                {
                    idItem: "5678",
                    quantidadeItem: 1,
                    valorItem: 500
                }
            ]
        };

        const updateResponse = await makeRequest('PUT', '/order/v10089015vdb-01', updateOrderData);
        console.log('Status:', updateResponse.statusCode);
        console.log('Resposta:', JSON.stringify(updateResponse.data, null, 2));

        // Teste 5: Tentar criar pedido duplicado
        console.log('\n\n⚠️  Teste 5: Tentar criar pedido duplicado (POST /order)');
        console.log('-'.repeat(60));
        
        const duplicateResponse = await makeRequest('POST', '/order', newOrderData);
        console.log('Status:', duplicateResponse.statusCode);
        console.log('Resposta:', JSON.stringify(duplicateResponse.data, null, 2));

        // Teste 6: Buscar pedido inexistente
        console.log('\n\n❌ Teste 6: Buscar pedido inexistente (GET /order/NAOEXISTE)');
        console.log('-'.repeat(60));
        
        const notFoundResponse = await makeRequest('GET', '/order/NAOEXISTE');
        console.log('Status:', notFoundResponse.statusCode);
        console.log('Resposta:', JSON.stringify(notFoundResponse.data, null, 2));

        // Teste 7: Deletar pedido
        console.log('\n\n🗑️  Teste 7: Deletar pedido (DELETE /order/v10089015vdb-01)');
        console.log('-'.repeat(60));
        
        const deleteResponse = await makeRequest('DELETE', '/order/v10089015vdb-01');
        console.log('Status:', deleteResponse.statusCode);
        console.log('Resposta:', JSON.stringify(deleteResponse.data, null, 2));

        // Teste 8: Confirmar que pedido foi deletado
        console.log('\n\n🔍 Teste 8: Confirmar exclusão (GET /order/v10089015vdb-01)');
        console.log('-'.repeat(60));
        
        const afterDeleteResponse = await makeRequest('GET', '/order/v10089015vdb-01');
        console.log('Status:', afterDeleteResponse.statusCode);
        console.log('Resposta:', JSON.stringify(afterDeleteResponse.data, null, 2));

        console.log('\n' + '='.repeat(60));
        console.log('✅ Todos os testes foram executados!\n');

    } catch (error) {
        console.error('\n❌ Erro ao executar testes:', error.message);
        console.log('\nCertifique-se de que a API está rodando (npm start)\n');
    }
}

// Executa os testes
runTests();
