const registros = require("../data/registros.data");


const listar = (req, res) => {
    res.status(201).send(registros).end();
};

const buscar = (req, res) => {
    const idRegistro = req.params.id;

    const registroEncontrado = registros.find((registro) => registro.id === idRegistro);

    if (registroEncontrado) {
        res.status(200).send(registroEncontrado).end();
    } else {
        res.status(404).send("Registro não encontrado").end();
    }
};

const cadastrar = (req, res) => {
    const novoRegistro = req.body;
    registros.push(novoRegistro);
    res.status(201).send("Registro feito com Sucesso!").end();
};

const apagar = (req, res) => {
   
    const idregistro = req.params.id;

    var indice = -1;

    registros.forEach((registro, index) => {
        if (registro.id === idregistro) {
            indice = index;
        }
    });

    if (indice === -1) {
        res.status(404).end();
    } else {
        registros.splice(indice, 1);
        res.status(204).end();
    }
};

const alterar = (req, res) => {
    const registroAlterado = req.body;

    var encontrei = false;

    registros.forEach((registro, index) => {
        if (registro.id === registroAlterado.id) {
            registro[index] = registroAlterado;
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