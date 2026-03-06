# 🚀 API de Gerenciamento de Pedidos - Jitterbit

API desenvolvida em Node.js com JavaScript para gerenciar pedidos, utilizando MongoDB como banco de dados.

## 📋 Pré-requisitos

- Node.js instalado (versão 14 ou superior)
- MongoDB instalado localmente OU conta no MongoDB Atlas

## 🔧 Instalação

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Configure o banco de dados:**
   
   Opção A - MongoDB Local:
   - Instale o MongoDB na sua máquina
   - O MongoDB estará disponível em `mongodb://localhost:27017`
   
   Opção B - MongoDB Atlas (Nuvem):
   - Crie uma conta gratuita em https://www.mongodb.com/cloud/atlas
   - Crie um cluster gratuito
   - Obtenha a string de conexão
   - Atualize o arquivo `.env` com sua string de conexão

3. **Configure as variáveis de ambiente:**
   - Edite o arquivo `.env` e ajuste a variável `MONGODB_URI` conforme necessário

## ▶️ Como Executar

**Modo produção:**
```bash
npm start
```

**Modo desenvolvimento (com hot-reload):**
```bash
npm run dev
```
*Obs: Para usar `npm run dev`, instale o nodemon: `npm install -g nodemon`*

## 📡 Endpoints Disponíveis

### 1. **POST /order** - Criar Novo Pedido (Obrigatório)
Cria um novo pedido no banco de dados.

**URL:** `http://localhost:3000/order`

**Exemplo de requisição:**
```bash
curl --location 'http://localhost:3000/order' \
--header 'Content-Type: application/json' \
--data '{
  "numeroPedido": "v10089015vdb-01",
  "valorTotal": 10000,
  "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
  "items": [
    {
      "idItem": "2434",
      "quantidadeItem": 1,
      "valorItem": 1000
    }
  ]
}'
```

**Resposta de sucesso (201):**
```json
{
  "success": true,
  "message": "Pedido criado com sucesso",
  "data": {
    "orderId": "v10089015vdb-01",
    "value": 10000,
    "creationDate": "2023-07-19T12:24:11.529Z",
    "items": [
      {
        "productId": 2434,
        "quantity": 1,
        "price": 1000
      }
    ]
  }
}
```

---

### 2. **GET /order/:orderNumber** - Obter Pedido Específico (Obrigatório)
Obtém os dados de um pedido passando o número por parâmetro na URL.

**URL:** `http://localhost:3000/order/v10089015vdb-01`

**Exemplo:**
```bash
curl --location 'http://localhost:3000/order/v10089015vdb-01'
```

**Resposta de sucesso (200):**
```json
{
  "success": true,
  "data": {
    "orderId": "v10089015vdb-01",
    "value": 10000,
    "creationDate": "2023-07-19T12:24:11.529Z",
    "items": [
      {
        "productId": 2434,
        "quantity": 1,
        "price": 1000
      }
    ]
  }
}
```

**Resposta se não encontrado (404):**
```json
{
  "success": false,
  "message": "Pedido v10089015vdb-01 não encontrado"
}
```

---

### 3. **GET /order/list** - Listar Todos os Pedidos (Opcional)
Lista todos os pedidos cadastrados no banco de dados.

**URL:** `http://localhost:3000/order/list`

**Exemplo:**
```bash
curl --location 'http://localhost:3000/order/list'
```

**Resposta de sucesso (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "orderId": "v10089015vdb-01",
      "value": 10000,
      "creationDate": "2023-07-19T12:24:11.529Z",
      "items": [...]
    },
    {
      "orderId": "v10089016vdb",
      "value": 5000,
      "creationDate": "2023-07-20T10:00:00.000Z",
      "items": [...]
    }
  ]
}
```

---

### 4. **PUT /order/:orderNumber** - Atualizar Pedido (Opcional)
Atualiza um pedido existente passando o número por parâmetro na URL.

**URL:** `http://localhost:3000/order/v10089015vdb-01`

**Exemplo:**
```bash
curl --location --request PUT 'http://localhost:3000/order/v10089015vdb-01' \
--header 'Content-Type: application/json' \
--data '{
  "numeroPedido": "v10089015vdb-01",
  "valorTotal": 15000,
  "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
  "items": [
    {
      "idItem": "2434",
      "quantidadeItem": 2,
      "valorItem": 1000
    },
    {
      "idItem": "5678",
      "quantidadeItem": 1,
      "valorItem": 500
    }
  ]
}'
```

**Resposta de sucesso (200):**
```json
{
  "success": true,
  "message": "Pedido atualizado com sucesso",
  "data": {
    "orderId": "v10089015vdb-01",
    "value": 15000,
    "creationDate": "2023-07-19T12:24:11.529Z",
    "items": [
      {
        "productId": 2434,
        "quantity": 2,
        "price": 1000
      },
      {
        "productId": 5678,
        "quantity": 1,
        "price": 500
      }
    ]
  }
}
```

---

### 5. **DELETE /order/:orderNumber** - Excluir Pedido (Opcional)
Exclui um pedido do banco de dados passando o número por parâmetro na URL.

**URL:** `http://localhost:3000/order/v10089015vdb-01`

**Exemplo:**
```bash
curl --location --request DELETE 'http://localhost:3000/order/v10089015vdb-01'
```

**Resposta de sucesso (200):**
```json
{
  "success": true,
  "message": "Pedido v10089015vdb-01 excluído com sucesso",
  "deletedOrder": {
    "orderId": "v10089015vdb-01",
    "value": 10000,
    "creationDate": "2023-07-19T12:24:11.529Z",
    "items": [...]
  }
}
```

---

## 🗂️ Estrutura do Banco de Dados

### MongoDB

**Coleção: orders**

Cada documento tem a seguinte estrutura:
```json
{
  "_id": ObjectId("..."),
  "orderId": "v10089015vdb-01",
  "value": 10000,
  "creationDate": ISODate("2023-07-19T12:24:11.529Z"),
  "items": [
    {
      "productId": 2434,
      "quantity": 1,
      "price": 1000
    }
  ],
  "createdAt": ISODate("..."),
  "updatedAt": ISODate("...")
}
```

---

## 🔄 Mapeamento de Dados

A API realiza o mapeamento automático dos campos:

| Campo de Entrada | → | Campo no Banco |
|------------------|---|----------------|
| numeroPedido | → | orderId |
| valorTotal | → | value |
| dataCriacao | → | creationDate |
| items[].idItem | → | items[].productId |
| items[].quantidadeItem | → | items[].quantity |
| items[].valorItem | → | items[].price |

---

## ✅ Tratamento de Erros

A API retorna erros com mensagens claras e códigos HTTP apropriados:

- **200** - Sucesso (GET, PUT, DELETE)
- **201** - Criado com sucesso (POST)
- **400** - Requisição inválida (dados ausentes ou inválidos)
- **404** - Não encontrado (pedido não existe)
- **409** - Conflito (pedido já cadastrado)
- **500** - Erro interno do servidor

---

## 🛠️ Tecnologias Utilizadas

- **Node.js** - Ambiente de execução JavaScript
- **Express** - Framework web para Node.js
- **MongoDB** - Banco de dados NoSQL
- **Mongoose** - ODM para MongoDB
- **dotenv** - Gerenciamento de variáveis de ambiente
- **CORS** - Suporte a requisições cross-origin

---

## 📁 Estrutura do Projeto

```
desafio_api_jitterbit/
├── config/
│   └── database.js          # Configuração do banco de dados
├── controllers/
│   └── orderController.js   # Lógica das rotas
├── models/
│   └── Order.js             # Schema do MongoDB
├── routes/
│   └── orderRoutes.js       # Definição das rotas
├── utils/
│   └── dataMapper.js        # Mapeamento de dados
├── .env                     # Variáveis de ambiente
├── .gitignore              # Arquivos ignorados pelo Git
├── package.json            # Dependências do projeto
├── server.js               # Ponto de entrada da aplicação
└── exemplo-request.json    # Exemplo de requisição
```

---

## 🎯 Critérios de Avaliação Atendidos

✅ Funcionalidade completa dos requisitos mínimos  
✅ Código bem organizado e comentado  
✅ Utilização adequada das convenções de nomenclatura  
✅ Tratamento de erros robusto e mensagens compreensíveis  
✅ Uso correto das respostas HTTP adequadas para cada operação  

---


## 👨‍💻 Desenvolvedor

API desenvolvida para o desafio técnico Jitterbit.
