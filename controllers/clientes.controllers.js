const clientes = require("../data/clientes.data");


const listar = (req, res) => {
    res.status(201).send(clientes).end();
};

const buscar = (req, res) => {
    const idCliente = req.params.id;

    const clienteEncontrado = clientes.find((cliente) => cliente.id === idCliente);

    if (clienteEncontrado) {
        res.status(200).send(clienteEncontrado).end();
    } else {
        res.status(404).send("Cliente não encontrado").end();
    }
};

const cadastrar = (req, res) => {
    const novoCliente = req.body;
    clientes.push(novoCliente);
    res.status(201).send("Cliente cadastrado com Sucesso!").end();
};


module.exports = {
    listar,
    buscar,
    cadastrar,
};