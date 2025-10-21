const express = require("express");
const router = express.Router();
const UsuarioController = require("../controllers/usuarioController");

router.post("/login", UsuarioController.login);
router.post("/", UsuarioController.inserir);

module.exports = router;
