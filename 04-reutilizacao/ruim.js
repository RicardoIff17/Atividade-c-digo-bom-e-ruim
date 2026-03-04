// Cadastro de cliente
function cadastrarCliente(nome, email, telefone) {
  const dados = {
    nome: nome,
    email: email,
    telefone: telefone,
    dataCadastro: new Date().toISOString()
  };
  console.log('Cliente cadastrado:', dados);
  return dados;
}

// Cadastro de fornecedor
function cadastrarFornecedor(nome, email, telefone) {
  const dados = {
    nome: nome,
    email: email,
    telefone: telefone,
    dataCadastro: new Date().toISOString()
  };
  console.log('Fornecedor cadastrado:', dados);
  return dados;
}

// Cadastro de funcionário
function cadastrarFuncionario(nome, email, telefone) {
  const dados = {
    nome: nome,
    email: email,
    telefone: telefone,
    dataCadastro: new Date().toISOString()
  };
  console.log('Funcionário cadastrado:', dados);
  return dados;
}
