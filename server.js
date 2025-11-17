// Importar a biblioteca json-server
const jsonServer = require('json-server');

// Criar um instancia do servidor JsonServer 
const server = jsonServer.create();

// Criar um roteador com o arquivo db.json 
const router = jsonServer.router('db.json');

// Importar middlewares padrão do json-server (logs, CORS, etc)
const middlewares = jsonServer.defaults();

// Usar middlewares
server.use(middlewares);

// Importar Express pra servir o frontend
const express = require('express');
const app = express();

// Configura o servidor para entregar os arquivos HTML do frontend
app.use(express.static('public'));

// Rota principal apontando pro POST (inicio do sistema)
app.get('/', function(req, res) {
    res.sendFile(__dirname + '/public/principal');
});

// Porta do servidor
const porta = 3000;

// JSON Server rodando
server.use(router);

server.listen(porta, () => {
    console.log(`✅ JSON Server rodando em: http://localhost:${porta}`);
});
