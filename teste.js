const fs = require('fs');

//console.log(fs.readFileSync("livros.json", "utf-8"));
const dadosAtuais =JSON.parse(fs.readFileSync("livros.json"));


const novoDado = {
    "id": 4,
    "nome": "O Senhor dos Anéis: O Retorno do Rei",
    "autor": "J.R.R. Tolkien",
    "ano_publicacao": 1954
}

fs.writeFileSync("livros.json",JSON.stringify([...dadosAtuais,novoDado]))

console.log(JSON.parse(fs.readFileSync("livros.json")));
    