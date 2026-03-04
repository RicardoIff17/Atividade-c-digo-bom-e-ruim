/**
 * Abstração de repositório - permite trocar implementação (memória, banco, API).
 * O código de negócio não sabe onde os dados estão armazenados.
 */
function createPedidoService(repository) {
  return {
    adicionar(pedido) {
      return repository.criar(pedido);
    },
    buscarPorId(id) {
      return repository.buscarPorId(id);
    },
    listar(opcoes = {}) {
      const { pagina = 1, limite = 20 } = opcoes;
      return repository.listarComPaginacao(pagina, limite);
    }
  };
}

/**
 * Implementação em memória - para desenvolvimento.
 * Em produção: DatabaseRepository, ApiRepository, etc.
 */
const repositoryEmMemoria = {
  _pedidos: new Map(),
  _contador: 0,

  criar(pedido) {
    const id = ++this._contador;
    const novo = { ...pedido, id };
    this._pedidos.set(id, novo);
    return novo;
  },

  buscarPorId(id) {
    return this._pedidos.get(id);
  },

  listarComPaginacao(pagina, limite) {
    const todos = Array.from(this._pedidos.values());
    const inicio = (pagina - 1) * limite;
    return {
      dados: todos.slice(inicio, inicio + limite),
      total: todos.length,
      pagina,
      totalPaginas: Math.ceil(todos.length / limite)
    };
  }
};

// Uso - fácil trocar repository por uma implementação que usa banco/cache
const pedidoService = createPedidoService(repositoryEmMemoria);
pedidoService.adicionar({ cliente: 'Ana', valor: 100 });
console.log(pedidoService.listar({ pagina: 1, limite: 10 }));
