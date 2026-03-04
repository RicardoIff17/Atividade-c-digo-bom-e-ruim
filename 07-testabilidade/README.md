# 7️⃣ Testabilidade

## ❌ Problema no Código Ruim

- **Dependência fixa:** `database` importado diretamente — testes precisariam de banco real
- **Acoplamento forte:** Impossível testar `processarPagamento` sem executar SQL
- **Testes lentos e frágeis:** Dependência de infraestrutura externa
- **Sem mock:** Não há como simular cenários (ex: usuário sem saldo) de forma controlada

## ✅ Por que o Código Bom é Melhor

- **Injeção de dependência:** O repositório é passado como parâmetro
- **Interface por contrato:** Qualquer objeto com `buscarPorId` e `atualizarSaldo` serve
- **Testes isolados:** Mock simula o banco em memória, sem I/O
- **Rápido e determinístico:** Testes não dependem de rede ou banco

## 🔧 O que Foi Aplicado

1. **Dependency Injection** — `userRepository` injetado na criação do serviço
2. **Factory function** — `createPaymentService(repo)` permite trocar implementação
3. **Contrato explícito** — o mock implementa a mesma interface do repositório real
4. **Testabilidade total** — cenários de sucesso e falha podem ser testados com mocks
