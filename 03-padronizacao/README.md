# 3️⃣ Padronização

## ❌ Problema no Código Ruim

- **Formatação inconsistente:** Espaços ausentes após `=`, `{` na mesma linha sem padrão
- **Aspas misturadas:** Uso de `"` e `'` sem critério
- **Falta de ponto e vírgula:** Alguns lugares com, outros sem (em JS pode causar problemas)
- **Concatenação com +:** Em vez de template literals (backticks)
- **Comparação frouxa (==):** Pode causar bugs; preferir `===` para comparação estrita

## ✅ Por que o Código Bom é Melhor

- **ESLint/Prettier friendly:** Segue convenções da comunidade JavaScript
- **Legibilidade:** Espaçamento consistente facilita leitura
- **Previsibilidade:** Comportamento mais previsível com `===`
- **Template literals:** Código mais limpo e menos propenso a erros

## 🔧 O que Foi Aplicado

1. **Espaçamento consistente** — espaços ao redor de `=`, `{`, `}` seguindo estilo comum
2. **Ponto e vírgula** — uso consistente ao final de cada statement
3. **Template literals** — `` `${var}` `` em vez de concatenação com `+`
4. **Comparação estrita** — `===` em vez de `==` quando apropriado
5. **Aspas consistentes** — preferência por aspas simples em strings simples
