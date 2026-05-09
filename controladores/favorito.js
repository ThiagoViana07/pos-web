const fs = require('fs');

const { getTodosFavoritos, getFavoritoPorId, apagaFavorito, insereFavorito } = require('../servicos/favorito.js')

const { getLivroPorId } = require('../servicos/livro.js')

function getFavoritos(req, res) {
    try {
        const favoritos = getTodosFavoritos();
        res.json(favoritos);
    } catch (error) {
        res.status(500)
        res.send(error.message)
    }
}

function getFavorito(req, res) {
    try {
        const id = req.params.id
        if (id && Number(id)) {
            const favorito = getFavoritoPorId(id)
            if(!favorito){
                res.status(404).send('Favorito não encontrado')
                return
            }
            res.json(favorito)
        } else {
            res.status(422).send('Id inválido')
        }
    } catch (error) {
        res.status(500)
        res.send(error.message)
    }
}

function postFavorito(req, res) {
    try {
        if (req.params.id) {
            const idNovoFavorito = req.params.id;
            const livroExistente = getLivroPorId(idNovoFavorito);
            if(!livroExistente){
                res.status(404).send('Livro não encontrado')
                return
            }
            insereFavorito(idNovoFavorito);
            res.status(201).send('Favorito inserido com sucesso')
        } else {
            res.status(422).send('Id do livro é obrigatório')
        }
    } catch (error) {
        res.status(500)
        res.send(error.message)
    }
}

function patchFavorito(req, res) {
  
}

function deleteFavorito(req, res) {
    try {
        const id = req.params.id;
        if (id && Number(id)) {
            const favoritoExistente = getFavoritoPorId(id);
            if(!favoritoExistente){
                res.status(404).send('Favorito não encontrado na lista de favoritos')
                return
            }
            apagaFavorito(id);
            res.send('Favorito apagado com sucesso');
        } else {
            res.status(422).send('Id inválido')
        }
    } catch (error) {
        res.status(500)
        res.send(error.message)
    }
}


module.exports = {
    getFavoritos,
    getFavorito,
    postFavorito,
    patchFavorito,
    deleteFavorito
} 
