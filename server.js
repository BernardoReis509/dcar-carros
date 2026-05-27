const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const conexao = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'bergalo13.',
    database: 'loja_carros'
});

// CONEXÃO MYSQL
conexao.connect((erro) => {

    if (erro) {
        console.log(erro);
    } else {
        console.log("MySQL conectado!");
    }

});

// CADASTRAR CARRO
app.post('/carros', (req, res) => {

    const {
    nome,
    ano,
    preco,
    km,
    combustivel,
    cambio,
    foto1,
    foto2,
    foto3,
    foto4,
    foto5,
    foto6,
    foto7,
    foto8,
    foto9,
    foto10
} = req.body;

   const sql = `
INSERT INTO carros
(
nome,
ano,
preco,
km,
combustivel,
cambio,
foto1,
foto2,
foto3,
foto4,
foto5,
foto6,
foto7,
foto8,
foto9,
foto10
)
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`;

    conexao.query(
        sql,
        [
    nome,
    ano,
    preco,
    km,
    combustivel,
    cambio,
    foto1,
    foto2,
    foto3,
    foto4,
    foto5,
    foto6,
    foto7,
    foto8,
    foto9,
    foto10
],
        (erro, resultado) => {

            if (erro) {
                console.log(erro);
                res.status(500).send("Erro ao cadastrar");
            } else {
                res.send("Carro cadastrado!");
            }

        }
    );

});

// LISTAR CARROS
app.get('/carros', (req, res) => {

    const sql = "SELECT * FROM carros";

    conexao.query(sql, (erro, resultado) => {

        if (erro) {
            console.log(erro);
        } else {
            res.json(resultado);
        }

    });

});

// DELETAR CARRO
app.delete('/carros/:id', (req, res) => {

    const { id } = req.params;

    const sql = "DELETE FROM carros WHERE id = ?";

    conexao.query(sql, [id], (erro, resultado) => {

        if (erro) {
            console.log(erro);
            res.status(500).send("Erro ao deletar");
        } else {
            res.send("Carro deletado!");
        }

    });

});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});
