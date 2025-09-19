const express = require("express");
const router = express.Router();

const clientesController = require("../controllers/clientes.controllers");


router.get("/clientes", clientesController.listar);
router.get("/clientes/:id", clientesController.buscar);
router.post("/clientes", clientesController.cadastrar);

module.exports = router;