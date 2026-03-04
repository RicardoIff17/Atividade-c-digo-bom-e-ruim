/**
 * Usa parâmetros preparados (prepared statements) - proteção contra SQL Injection.
 * O valor é escapado pelo driver, não concatenado na string.
 */
function buscarUsuario(nome, database) {
  const query = 'SELECT * FROM users WHERE nome = ?';
  return database.execute(query, [nome]);
}

/**
 * Hash de senha - NUNCA armazene senha em texto plano.
 * Em produção, use bcrypt ou argon2.
 */
function criarUsuario(email, senhaPlana) {
  const hash = hashSenha(senhaPlana); // simulando - use crypto.scrypt ou bcrypt
  return { email, senhaHash: hash };
}

function hashSenha(senha) {
  // Simulação - em produção: require('crypto').scryptSync(senha, salt, 64).toString('hex')
  return 'hash_' + Buffer.from(senha).toString('base64');
}

/**
 * Validação e sanitização - permite apenas campos esperados.
 */
const CAMPOS_PERMITIDOS = ['nome', 'bio', 'avatar'];
function atualizarPerfil(dados, database) {
  const sanitizado = {};
  for (const campo of CAMPOS_PERMITIDOS) {
    if (dados[campo] !== undefined && typeof dados[campo] === 'string') {
      sanitizado[campo] = dados[campo].slice(0, 500); // limita tamanho
    }
  }
  return database.update('users', sanitizado);
}

// Demo com mock
const dbMock = {
  execute: (q, params) => ({ nome: params[0] }),
  update: (table, obj) => obj
};
console.log('Buscar usuario:', buscarUsuario('Ana', dbMock));
console.log('Criar usuario:', criarUsuario('a@b.com', 'senha123'));
console.log('Atualizar perfil:', atualizarPerfil({ nome: 'João', isAdmin: true }, dbMock));
