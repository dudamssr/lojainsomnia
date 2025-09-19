const express = require("express");
const router = express.Router();

const registrosController = require("../controllers/registros.controllers");


router.get("/registros", registrosController.listar);
router.get("/registros/:id", registrosController.buscar);
router.post("/registros", registrosController.cadastrar);
router.delete("/registros/:id", registrosController.apagar);
router.put("/registros/:id", registrosController.alterar);

module.exports = router;