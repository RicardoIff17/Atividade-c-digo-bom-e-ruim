# 1️⃣ Legibilidade

## ❌ Problema no Código Ruim

- **Nomes sem significado:** `f`, `d`, `r`, `i`, `p`, `u`, `q`, `t`, `x`, `y` — impossível entender o que cada variável representa
- **Magic numbers:** `1.1` e `0.05` sem contexto — não sabemos o que significam
- **Funções genéricas:** `f` e `p` não comunicam sua função
- **Difícil manutenção:** Qualquer alteração exigirá adivinhação do que cada parte faz

## ✅ Por que o Código Bom é Melhor

- **Nomes descritivos:** `calcularTotalComAcrescimo`, `precosProdutos`, `TAXA_ACRESCIMO` — autodocumentado
- **Constantes nomeadas:** `TAXA_ACRESCIMO` e `DESCONTO` explicam os valores
- **Clareza:** Qualquer desenvolvedor entende o código rapidamente
- **Leitura fluida:** O código "conta uma história"

## 🔧 O que Foi Aplicado

1. **Nomenclatura significativa** — variáveis e funções com nomes que descrevem seu propósito
2. **Constantes extraídas** — números mágicos substituídos por constantes nomeadas
3. **JSDoc** — documentação inline para facilitar ainda mais o entendimento
4. **For-of** — loop mais legível que o for tradicional com índice
