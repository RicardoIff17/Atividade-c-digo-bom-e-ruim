function dividir(a, b) {
  return a / b;
}

function buscarUsuario(id) {
  const usuarios = { 1: { nome: 'Ana' }, 2: { nome: 'João' } };
  return usuarios[id];
}

function processarLista(lista) {
  return lista.map(item => item * 2);
}

// Uso - nada protege contra entradas inválidas
console.log(dividir(10, 0));        // Infinity
console.log(buscarUsuario(999));    // undefined
console.log(processarLista(null));  // Erro!
