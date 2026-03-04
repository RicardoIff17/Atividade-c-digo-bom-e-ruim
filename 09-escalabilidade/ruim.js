// Tudo em memória - não escala
const pedidos = [];
const usuarios = {};

function adicionarPedido(pedido) {
  pedidos.push({ ...pedido, id: pedidos.length + 1 });
}

function buscarPedido(id) {
  return pedidos.find(p => p.id === id);
}

function listarPedidos() {
  return [...pedidos]; // cópia de todo o array
}

// Problema: com 1 milhão de pedidos, tudo em RAM, busca O(n), sem paginação
