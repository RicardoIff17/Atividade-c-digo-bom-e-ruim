# 9️⃣ Escalabilidade

## ❌ Problema no Código Ruim

- **Tudo em memória:** Com crescimento, RAM explode
- **Sem paginação:** `listarPedidos()` retorna tudo — inviável com milhares de registros
- **Acoplamento à estrutura:** Trocar para banco exige reescrever todo o código
- **Busca linear:** `find` em array grande é O(n) — lento em escala

## ✅ Por que o Código Bom é Melhor

- **Abstração de persistência:** Serviço depende de interface, não de implementação
- **Paginação nativa:** `listarComPaginacao` retorna só a página pedida
- **Troca de implementação:** Substituir por `DatabaseRepository` sem mudar regras de negócio
- **Map para lookup:** `buscarPorId` com Map é O(1)

## 🔧 O que Foi Aplicado

1. **Repository pattern** — abstração que esconde onde os dados estão
2. **Paginação** — `pagina`, `limite`, `totalPaginas` para listagens grandes
3. **Injeção de dependência** — `createPedidoService(repository)` permite trocar storage
4. **Map em vez de array** — lookup por ID em O(1)
