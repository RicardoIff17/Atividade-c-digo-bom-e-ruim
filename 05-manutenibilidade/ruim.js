// Tudo misturado em um único arquivo e função
function processarPedido(pedido) {
  // Validação
  if (!pedido || !pedido.itens || pedido.itens.length === 0) {
    throw new Error('Pedido inválido');
  }
  // Calcular total
  let total = 0;
  for (const item of pedido.itens) {
    total += item.preco * item.quantidade;
  }
  // Aplicar desconto
  if (pedido.cliente.fidelidade > 5) {
    total *= 0.9;
  } else if (pedido.cliente.fidelidade > 2) {
    total *= 0.95;
  }
  // Gerar nota fiscal
  const nota = {
    numero: Math.floor(Math.random() * 100000),
    itens: pedido.itens,
    total,
    data: new Date()
  };
  // Enviar email
  console.log('Email enviado para', pedido.cliente.email, 'com total', total);
  // Salvar no banco (simulado)
  console.log('Pedido salvo no banco:', nota.numero);
  return nota;
}
