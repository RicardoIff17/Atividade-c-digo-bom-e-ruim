function dividir(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Ambos os argumentos devem ser números');
  }
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida');
  }
  return a / b;
}

function buscarUsuario(id) {
  const usuarios = { 1: { nome: 'Ana' }, 2: { nome: 'João' } };
  const usuario = usuarios[id];
  if (usuario === undefined) {
    throw new Error(`Usuário com id ${id} não encontrado`);
  }
  return usuario;
}

function processarLista(lista) {
  if (!Array.isArray(lista)) {
    throw new TypeError('Esperado um array como parâmetro');
  }
  return lista.map(item => {
    if (typeof item !== 'number') {
      throw new TypeError(`Item inválido na lista: ${item}`);
    }
    return item * 2;
  });
}

// Uso - com tratamento de erros
try {
  console.log(dividir(10, 2)); // 5
  console.log(dividir(10, 0)); // Lança erro
} catch (erro) {
  console.error('Erro na divisão:', erro.message);
}
