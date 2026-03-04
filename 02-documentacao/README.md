# 2️⃣ Documentação

## ❌ Problema no Código Ruim

- **Sem comentários:** Nenhuma explicação sobre propósito ou uso das funções
- **Abreviações obscuras:** `calc`, `n`, `i`, `s`, `u` — exigem decifração
- **Sem JSDoc:** IDE não pode ajudar com autocomplete ou dicas de tipo
- **Difícil onboarding:** Novo desenvolvedor terá que ler todo o código para entender

## ✅ Por que o Código Bom é Melhor

- **JSDoc completo:** Parâmetros, retornos e exemplos documentados
- **Propósito claro:** Cada função explica o que faz e quando usar
- **Exemplos de uso:** `@example` mostra como chamar a função corretamente
- **Facilita manutenção:** Documentação reduz dúvidas e erros de uso

## 🔧 O que Foi Aplicado

1. **JSDoc com @param e @returns** — documentação dos parâmetros e retorno
2. **@example** — exemplos práticos de uso da função
3. **Comentários de propósito** — explicação do contexto (ex: "Útil para dashboards")
4. **Nomes de propriedades descritivos** — `nome`, `idade`, `status` em vez de `n`, `i`, `s`
