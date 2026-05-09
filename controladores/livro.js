const fs = require('fs');

const { getTodosLivros, getLivroPorId, insereLivro, modificaLivro, apagaLivro } = require('../servicos/livro.js')

function getLivros(req, res) {
    try {
        const livros = getTodosLivros();
        res.json(livros);
        //res.send(dados)
    } catch (error) {
        res.status(500)
        res.send(error.message)
    }
}

function getLivro(req, res) {
    try {
        const id = req.params.id
        if (id && Number(id)) {
            const livro = getLivroPorId(id)
            if(!livro){
                res.status(404).send('Livro não encontrado')
                return
            }
            console.log('livro', livro)
            res.send(livro)
        } else {
            res.status(422).send('Id inválido')
        }
    } catch (error) {
        res.status(500)
        res.send(error.message)
    }
}

function postLivro(req, res) {
    try {
        if(req.body.nome){
            const novoLivro = req.body;
            insereLivro(novoLivro);
            res.status(201).send('Livro inserido com sucesso')
        } else {
            res.status(422).send('Nome do livro é obrigatório')
        }
    } catch (error) {
        res.status(500)
        res.send(error.message)
    }
}

function patchLivro(req, res) {
    try {
        const id = req.params.id;
        const livroExistente = getLivroPorId(id);
        if(id && Number(id)){
            if(!livroExistente){
                res.status(404).send('Livro não encontrado')
                return
            }
            const modificacoes = req.body;
            modificaLivro(modificacoes, id);
            res.send('Livro atualizado com sucesso');
        } else {
            res.status(422).send('Id inválido')
        }
    } catch (error) {
        res.status(500)
        res.send(error.message)
    }
}

function deleteLivro(req, res) {
    try {
        const id = req.params.id;
        const livroExistente = getLivroPorId(id);
        if(id && Number(id)){
            if(!livroExistente){
                res.status(404).send('Livro não encontrado')
                return
            }
            apagaLivro(id);
            res.send('Livro apagado com sucesso');
        } else {
            res.status(422).send('Id inválido')
        }
    } catch (error) {
        res.status(500)
        res.send(error.message)
    }
}


module.exports = {
    getLivros,
    getLivro,
    postLivro,
    patchLivro,
    deleteLivro
} 
