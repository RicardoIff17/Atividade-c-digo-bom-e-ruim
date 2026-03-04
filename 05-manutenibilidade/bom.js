// Separação por responsabilidade - cada módulo/função faz UMA coisa

function validarPedido(pedido) {
  if (!pedido || !pedido.itens || pedido.itens.length === 0) {
    throw new Error('Pedido inválido');
  }
}

function calcularSubtotal(itens) {
  return itens.reduce((acc, item) => acc + item.preco * item.quantidade, 0);
}

function calcularDescontoPorFidelidade(total, nivelFidelidade) {
  if (nivelFidelidade > 5) return total * 0.9;
  if (nivelFidelidade > 2) return total * 0.95;
  return total;
}

function gerarNotaFiscal(pedido, total) {
  return {
    numero: Math.floor(Math.random() * 100000),
    itens: pedido.itens,
    total,
    data: new Date()
  };
}

function enviarEmailConfirmacao(cliente, total) {
  console.log('Email enviado para', cliente.email, 'com total', total);
}

function persistirPedido(nota) {
  console.log('Pedido salvo no banco:', nota.numero);
}

/**
 * Orquestra o processamento do pedido, delegando cada etapa.
 * Responsabilidade: coordenar o fluxo, não implementar os detalhes.
 */
function processarPedido(pedido) {
  validarPedido(pedido);

  const subtotal = calcularSubtotal(pedido.itens);
  const total = calcularDescontoPorFidelidade(subtotal, pedido.cliente.fidelidade);
  const nota = gerarNotaFiscal(pedido, total);

  enviarEmailConfirmacao(pedido.cliente, total);
  persistirPedido(nota);

  return nota;
}
