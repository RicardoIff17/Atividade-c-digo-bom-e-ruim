/**
 * Calculadora simples que executa operações matemáticas básicas.
 *
 * @param {number} a - Primeiro operando
 * @param {number} b - Segundo operando
 * @param {'+'|'-'|'*'|'/'} operador - Operação a ser executada
 * @returns {number} Resultado da operação ou 0 se operador inválido
 *
 * @example
 * calcular(10, 5, '+')  // retorna 15
 * calcular(10, 5, '-')  // retorna 5
 * calcular(10, 5, '*')  // retorna 50
 * calcular(10, 5, '/')  // retorna 2
 */
function calcular(a, b, operador) {
  if (operador === '+') return a + b;
  if (operador === '-') return a - b;
  if (operador === '*') return a * b;
  if (operador === '/') return a / b;
  return 0;
}

/**
 * Lista de usuários do sistema.
 * Propriedades: nome (n), idade (i), status (s)
 */
const usuarios = [
  { nome: 'Ana', idade: 25, status: 'ativo' },
  { nome: 'João', idade: 30, status: 'inativo' }
];

/**
 * Filtra e retorna apenas usuários com status 'ativo'.
 * Útil para dashboards e relatórios que mostram usuários ativos.
 *
 * @param {Array<{nome: string, idade: number, status: string}>} listaUsuarios
 * @returns {Array} Usuários com status 'ativo'
 */
function obterUsuariosAtivos(listaUsuarios) {
  return listaUsuarios.filter(usuario => usuario.status === 'ativo');
}
