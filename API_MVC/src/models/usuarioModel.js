const { mssql } = require("../config/db");
const bcrypt = require("bcrypt");


// BUSCAR POR USERNAME

async function buscar(username) {
  const result = await mssql.query`
    SELECT * FROM dbo.Usuario WHERE username = ${username}
  `;
  return result.recordset[0];
}


// INSERIR (com hash)

async function inserir({ username, senha, role }) {
  // Gera hash da senha
  const senhaHash = await bcrypt.hash(senha, 10);

  const result = await mssql.query`
    INSERT INTO dbo.Usuario (username, senha, role)
    VALUES (${username}, ${senhaHash}, ${role})
  `;

  return {
    mensagem: "Usuário inserido com sucesso",
    rowsAffected: result.rowsAffected
  };
}

module.exports = { buscar, inserir };
