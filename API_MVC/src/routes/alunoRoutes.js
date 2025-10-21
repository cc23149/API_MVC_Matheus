const express = require("express");
const router = express.Router();
const alunoController = require("../controllers/alunoController");
const { autenticar } = require("../services/auth");

router.get("/todosAlunos", alunoController.listarAlunos);
router.post("/", autenticar, alunoController.criarAluno);
router.delete("/:ra", alunoController.deletarAluno);
router.patch("/:ra", alunoController.atualizarAluno);

module.exports = router;
