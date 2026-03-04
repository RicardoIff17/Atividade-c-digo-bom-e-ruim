// VULNERÁVEL a SQL Injection - NUNCA concatene input na query!
function buscarUsuario(nome) {
  const query = "SELECT * FROM users WHERE nome = '" + nome + "'";
  // Se nome = "'; DROP TABLE users; --" -> desastre! SQL Injection
  // return database.execute(query);
  console.log('Query perigosa:', query);
}

// Senha em texto plano - NUNCA armazene assim!
function criarUsuario(email, senha) {
  return { email, senha }; // Senha exposta em memória e no banco
}

// Sem validação - aceita qualquer campo (inclusive isAdmin: true)
function atualizarPerfil(dados) {
  return dados; // dados podem conter campos maliciosos
}
