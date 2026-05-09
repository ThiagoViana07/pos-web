const fs = require('fs');

const { getTodosLivros } = require('./livro.js')

function getTodosFavoritos() {
    return JSON.parse(fs.readFileSync("favoritos.json", "utf-8"));
}

function getFavoritoPorId(id) {
    const favoritos = getTodosFavoritos();
    const favorito = favoritos.find(favorito => favorito.id == id);
    // if (!favorito) {
    //     throw new Error('Favorito não encontrado');
    // }
    return favorito;
}

function insereFavorito(idNovoFavorito) {
    const livros = getTodosLivros();
    const livroEncontrado = livros.find(livro => livro.id == idNovoFavorito);
    // if (!livroEncontrado) {
    //     throw new Error('Livro não encontrado para adicionar aos favoritos');
    // }
    const favoritos = getTodosFavoritos();
    const novaListaDeFavoritos = [...favoritos, livroEncontrado];
    fs.writeFileSync("favoritos.json", JSON.stringify(novaListaDeFavoritos));
}

function modificaFavorito(modificacoes, id) {
    
}

function apagaFavorito(id) {
    let favoritosAtuais = getTodosFavoritos();
    // const indiceModificado = favoritosAtuais.findIndex(favorito => favorito.id == id);
    // const itemRemovido = favoritosAtuais.splice(indiceModificado, 1);
    const favoritosFiltrados = favoritosAtuais.filter(favorito => favorito.id != id);
    fs.writeFileSync("favoritos.json", JSON.stringify(favoritosFiltrados)); 
}

module.exports = {
    getTodosFavoritos,
    getFavoritoPorId,
    //modificaFavorito,
    insereFavorito,
    apagaFavorito
}