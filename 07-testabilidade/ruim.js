// Dependências fixas - impossível testar sem "conectar" ao banco real
// Em produção, seria: const database = require('./database');
const database = {
  query: () => ({ saldo: 100 }),
  execute: () => {}
};

function obterSaldoUsuario(userId) {
  const usuario = database.query('SELECT saldo FROM users WHERE id = ?', [userId]);
  return usuario.saldo;
}

function processarPagamento(userId, valor) {
  const saldo = obterSaldoUsuario(userId);
  if (saldo < valor) {
    throw new Error('Saldo insuficiente');
  }
  database.execute('UPDATE users SET saldo = saldo - ? WHERE id = ?', [valor, userId]);
  return true;
}
