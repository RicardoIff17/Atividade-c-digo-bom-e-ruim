const MAX_ITEMS = 10;

let userName = 'João';
let userAge = 30;
let userEmail = 'joao@email.com';

function getUserInfo() {
  return `${userName} - ${userAge} - ${userEmail}`;
}

function validateUser() {
  if (userName == null || userName === '') {
    return false;
  }
  if (userAge < 0 || userAge > 150) {
    return false;
  }
  return true;
}

const data = {
  id: 1,
  nome: 'Produto',
  preco: 99.99
};
