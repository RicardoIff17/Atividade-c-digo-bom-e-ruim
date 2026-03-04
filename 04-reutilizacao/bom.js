/**
 * Cria objeto base de cadastro com dados comuns e data de registro.
 * @param {string} nome
 * @param {string} email
 * @param {string} telefone
 * @param {string} tipo - Tipo da entidade (cliente, fornecedor, funcionário)
 * @returns {Object} Objeto com dados do cadastro
 */
function criarCadastro(nome, email, telefone, tipo) {
  return {
    nome,
    email,
    telefone,
    tipo,
    dataCadastro: new Date().toISOString()
  };
}

/**
 * Registra uma entidade no sistema (reutiliza lógica comum).
 * @param {string} nome
 * @param {string} email
 * @param {string} telefone
 * @param {string} tipo
 * @returns {Object}
 */
function registrar(nome, email, telefone, tipo) {
  const cadastro = criarCadastro(nome, email, telefone, tipo);
  console.log(`${tipo} cadastrado:`, cadastro);
  return cadastro;
}

// Uso específico - funções de conveniência que reutilizam o código comum
function cadastrarCliente(nome, email, telefone) {
  return registrar(nome, email, telefone, 'Cliente');
}

function cadastrarFornecedor(nome, email, telefone) {
  return registrar(nome, email, telefone, 'Fornecedor');
}

function cadastrarFuncionario(nome, email, telefone) {
  return registrar(nome, email, telefone, 'Funcionário');
}
