function calc(a, b, op) {
  if (op === '+') return a + b;
  if (op === '-') return a - b;
  if (op === '*') return a * b;
  if (op === '/') return a / b;
  return 0;
}

const users = [
  { n: 'Ana', i: 25, s: 'ativo' },
  { n: 'João', i: 30, s: 'inativo' }
];

function getActiveUsers(users) {
  return users.filter(u => u.s === 'ativo');
}
