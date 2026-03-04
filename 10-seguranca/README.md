# 🔟 Segurança

## ❌ Problema no Código Ruim

- **SQL Injection:** Concatenar input na query permite que atacante execute SQL arbitrário
- **Senha em texto plano:** Armazenar senha sem hash — vazamento expõe todas as contas
- **Sem sanitização:** `atualizarPerfil` aceita qualquer campo — pode sobrescrever `isAdmin`, etc.
- **Exposição de dados sensíveis:** Nada impede vazamento de dados privilegiados

## ✅ Por que o Código Bom é Melhor

- **Prepared statements:** Parâmetros passados separadamente — o driver escapa automaticamente
- **Hash de senha:** Senha nunca armazenada em texto; apenas hash é persistido
- **Whitelist de campos:** Apenas `nome`, `bio`, `avatar` podem ser atualizados
- **Validação de tipo e tamanho:** Evita overflow e injeção via campos longos

## 🔧 O que Foi Aplicado

1. **Parâmetros preparados** — `?` e array de valores em vez de concatenação
2. **Hash de senha** — `hashSenha()` (em produção: bcrypt ou scrypt)
3. **Whitelist** — `CAMPOS_PERMITIDOS` restringe o que pode ser atualizado
4. **Sanitização** — checagem de tipo e limite de tamanho
