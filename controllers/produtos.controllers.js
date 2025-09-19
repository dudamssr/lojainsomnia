const produtos = require("../data/produtos.data");


const listar = (req, res) => {
    res.status(201).send(produtos).end();
};

const buscar = (req, res) => {
    const idProduto = req.params.id;

    const produtoEncontrado = produtos.find((produto) => produto.id === idProduto);

    if (produtoEncontrado) {
        res.status(200).send(produtoEncontrado).end();
    } else {
        res.status(404).send("Produto não encontrado").end();
    }
};

const cadastrar = (req, res) => {
    const novoProduto = req.body;
    produtos.push(novoProduto);
    res.status(201).send("Produto cadastrado com Sucesso!").end();
};

const apagar = (req, res) => {
   
    const idproduto = req.params.id;

    var indice = -1;

    produtos.forEach((produto, index) => {
        if (produto.id === idproduto) {
            indice = index;
        }
    });

    if (indice === -1) {
        res.status(404).end();
    } else {
        produtos.splice(indice, 1);
        res.status(204).end();
    }
};

const alterar = (req, res) => {
    const produtoAlterado = req.body;

    var encontrei = false;

    produtos.forEach((produto, index) => {
        if (produto.id === produtoAlterado.id) {
            produto[index] = produtoAlterado;
            encontrei = true;
        }
    });

    if (encontrei === false) {
        res.status(404).end();
    } else {
        res.status(201).end();
    }
};


module.exports = {
    listar,
    buscar,
    cadastrar,
    apagar,
    alterar
};