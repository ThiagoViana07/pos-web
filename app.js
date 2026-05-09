const express = require('express');
const rotaLivro = require('./rotas/livros');
const rotaFavorito = require('./rotas/favoritos');  

const app = express();
app.use(express.json());
const port = 8000;


app.use('/livros', rotaLivro);
app.use('/favoritos', rotaFavorito);



app.listen(port, () => {
    console.log(`Escutando a porta ${port}`);
})