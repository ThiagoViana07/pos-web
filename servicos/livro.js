const fs = require('fs');

function getTodosLivros() {
    return JSON.parse(fs.readFileSync("livros.json", "utf-8"));
}

function getLivroPorId(id) {
    const livros = getTodosLivros();
    const livro = livros.find(livro => livro.id == id);
    // if (!livro) {
    //     throw new Error('Livro não encontrado');
    // }
    return livro;
}

function insereLivro(novoLivro) {
    const livros = getTodosLivros();
    const novaListaDeLivros = [...livros, novoLivro];
    fs.writeFileSync("livros.json", JSON.stringify(novaListaDeLivros));
}

function modificaLivro(modificacoes, id) {
    let livrosAtuais = getTodosLivros();
    const indiceModificado = livrosAtuais.findIndex(livro => livro.id == id);
    // if (indiceModificado === -1) {
    //     throw new Error('Livro não encontrado');
    // }
    const conteudoMudado = {
        ...livrosAtuais[indiceModificado],
        ...modificacoes
    }
    livrosAtuais[indiceModificado] = conteudoMudado;
    fs.writeFileSync("livros.json", JSON.stringify(livrosAtuais));
}

function apagaLivro(id) {
    let livrosAtuais = getTodosLivros();
    const livrosFiltrados = livrosAtuais.filter(livro => livro.id != id);
    // const indiceModificado = livrosAtuais.findIndex(livro => livro.id == id);
    // const itemRemovido = livrosAtuais.splice(indiceModificado, 1);
    fs.writeFileSync("livros.json", JSON.stringify(livrosFiltrados));
}

module.exports = {
    getTodosLivros,
    getLivroPorId,
    modificaLivro,
    insereLivro,
    apagaLivro
}