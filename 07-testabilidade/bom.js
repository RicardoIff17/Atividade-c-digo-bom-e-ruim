/**
 * Serviço de pagamento - recebe repositório por injeção de dependência.
 * Permite mock em testes sem tocar no banco real.
 */
function createPaymentService(userRepository) {
  return {
    obterSaldo(userId) {
      const usuario = userRepository.buscarPorId(userId);
      if (!usuario) throw new Error('Usuário não encontrado');
      return usuario.saldo;
    },

    processarPagamento(userId, valor) {
      const saldo = this.obterSaldo(userId);
      if (saldo < valor) {
        throw new Error('Saldo insuficiente');
      }
      userRepository.atualizarSaldo(userId, saldo - valor);
      return true;
    }
  };
}

// Em produção: injeta o repositório real
// const userRepo = new DatabaseUserRepository();
// const paymentService = createPaymentService(userRepo);

// Em teste: injeta mock
const mockRepo = {
  buscarPorId: (id) => (id === 1 ? { saldo: 100 } : null),
  atualizarSaldo: (id, novoSaldo) => { /* simulando atualização */ }
};
const paymentService = createPaymentService(mockRepo);

// Teste manual
console.log(paymentService.obterSaldo(1)); // 100
console.log(paymentService.processarPagamento(1, 50)); // true
