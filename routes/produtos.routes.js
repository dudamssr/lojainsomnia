const express = require("express");
const router = express.Router();

const produtosController = require("../controllers/produtos.controllers");


router.get("/produtos", produtosController.listar);
router.get("/produtos/:id", produtosController.buscar);
router.post("/produtos", produtosController.cadastrar);
router.delete("/produtos/:id", produtosController.apagar);
router.put("/produtos/:id", produtosController.alterar);

module.exports = router;