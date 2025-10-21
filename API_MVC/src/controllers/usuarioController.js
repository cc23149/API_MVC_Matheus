const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const Usuario = require("../models/usuarioModel");
require("dotenv").config();
const SECRET = process.env.SECRET;

// =======================
// LOGIN
// =======================
async function login(req, res) {
  try {
    const { username, senha } = req.body;

    // Busca usuário pelo username
    const usuario = await Usuario.buscar(username);
    if (!usuario) {
      return res.status(401).json({ msg: "Credenciais inválidas" });
    }

    // Compara senha digitada com hash do banco
    const senhaValida = await bcrypt.compare(senha, usuario.senha);
    if (!senhaValida) {
      return res.status(401).json({ msg: "Credenciais inválidas" });
    }

    // Gera token
    const token = jwt.sign(
      { id: usuario.id, username: usuario.username, role: usuario.role },
      SECRET,
      { expiresIn: "1h" }
    );

    return res.json({ token });
  } catch (err) {
    console.error("Erro no login:", err);
    return res.status(500).json({ erro: err.message });
  }
}

// =======================
// INSERIR (CADASTRO)
// =======================
async function inserir(req, res) {
  try {
    const { username, senha, role } = req.body;

    // Validação simples
    if (!username || !senha) {
      return res.status(400).json({ erro: "Username e senha são obrigatórios" });
    }

    // Verifica se usuário já existe
    const usuarioExistente = await Usuario.buscar(username);
    if (usuarioExistente) {
      return res.status(409).json({ erro: "Usuário já existe" });
    }

    // Chama o Model (que já faz o hash)
    const resultado = await Usuario.inserir({ username, senha, role });

    return res.status(201).json(resultado);
  } catch (err) {
    console.error("Erro ao inserir usuário:", err);
    return res.status(500).json({ erro: "Falha ao inserir usuário" });
  }
}

module.exports = { login, inserir };
