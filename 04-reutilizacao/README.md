# 4️⃣ Reutilização

## ❌ Problema no Código Ruim

- **Código duplicado:** A mesma lógica repetida em 3 funções (DRY violado)
- **Manutenção triplicada:** Qualquer alteração (ex: mudar formato da data) exige editar 3 lugares
- **Risco de inconsistência:** Fácil esquecer de atualizar uma das cópias
- **Aumento desnecessário de linhas:** Mais código = mais bugs potenciais

## ✅ Por que o Código Bom é Melhor

- **DRY (Don't Repeat Yourself):** Lógica comum extraída para `criarCadastro` e `registrar`
- **Single source of truth:** Mudanças em um único lugar se propagam para todos os usos
- **Funções de conveniência:** `cadastrarCliente`, `cadastrarFornecedor` mantêm API amigável
- **Evolução facilitada:** Adicionar novo tipo (ex: Parceiro) requer apenas uma função pequena

## 🔧 O que Foi Aplicado

1. **Extração de função comum** — `criarCadastro` centraliza a criação do objeto
2. **Função genérica `registrar`** — recebe `tipo` como parâmetro, eliminando duplicação
3. **Property shorthand** — `{ nome, email, telefone }` em vez de `{ nome: nome, ... }`
4. **Composição** — funções específicas delegam para a genérica
