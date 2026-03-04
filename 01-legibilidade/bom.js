/**
 * Calcula o total com acréscimo de 10% sobre cada item.
 * @param {number[]} precos - Lista de preços dos produtos
 * @returns {number} Total com acréscimo aplicado
 */
function calcularTotalComAcrescimo(precos) {
  const TAXA_ACRESCIMO = 1.1;
  let total = 0;

  for (const preco of precos) {
    total += preco * TAXA_ACRESCIMO;
  }

  return total;
}

/**
 * Calcula o preço final com desconto de 5%.
 * @param {number} precoUnitario - Preço de uma unidade
 * @param {number} quantidade - Quantidade de itens
 * @returns {number} Preço final com desconto
 */
function calcularPrecoComDesconto(precoUnitario, quantidade) {
  const DESCONTO = 0.05;
  const subtotal = precoUnitario * quantidade;
  return subtotal - (subtotal * DESCONTO);
}

// Uso
const precosProdutos = [100, 200, 300];
const totalCarrinho = calcularTotalComAcrescimo(precosProdutos);
const precoFinal = calcularPrecoComDesconto(50, 3);

console.log('Total do carrinho:', totalCarrinho);
console.log('Preço final com desconto:', precoFinal);
