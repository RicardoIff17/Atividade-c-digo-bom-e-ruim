# 6️⃣ Robustez

## ❌ Problema no Código Ruim

- **Sem validação de entrada:** `dividir(10, 0)` retorna `Infinity` em vez de tratar o erro
- **Sem tratamento de tipos:** `processarLista(null)` causa crash com erro críptico
- **Retorno silencioso:** `buscarUsuario(999)` retorna `undefined` — quem chama pode não tratar
- **Comportamento imprevisível:** Código "funciona" com dados inválidos, gerando bugs escondidos

## ✅ Por que o Código Bom é Melhor

- **Validação explícita:** Tipos e valores inválidos são detectados e reportados
- **Erros descritivos:** Mensagens claras (`Divisão por zero`, `Usuário não encontrado`)
- **Fail-fast:** Problemas são identificados cedo, na origem
- **Contrato claro:** A função documenta o que aceita e o que pode lançar

## 🔧 O que Foi Aplicado

1. **Validação de parâmetros** — checagem de tipo e valores antes do processamento
2. **Tratamento de casos extremos** — divisão por zero, ID inexistente
3. **`Array.isArray`** — validação correta para arrays (null não é array)
4. **throw com mensagens descritivas** — facilita debug e tratamento pelo chamador
