# 5️⃣ Manutenibilidade

## ❌ Problema no Código Ruim

- **Monólito:** Uma função faz tudo — validação, cálculo, geração de nota, email e persistência
- **Alto acoplamento:** Difícil mudar regra de desconto sem tocar em email/banco
- **Difícil testar:** Não dá para testar só o cálculo de desconto isoladamente
- **Responsabilidades misturadas:** Violação do princípio da responsabilidade única (SRP)

## ✅ Por que o Código Bom é Melhor

- **Separação de responsabilidades (SRP):** Cada função faz uma coisa e faz bem
- **Baixo acoplamento:** Alterar `calcularDescontoPorFidelidade` não afeta `enviarEmailConfirmacao`
- **Manutenção localizada:** Bug no desconto? Ajuste só em uma função
- **Reutilizável:** `calcularSubtotal` pode ser usada em outros fluxos

## 🔧 O que Foi Aplicado

1. **Extração de funções** — validação, cálculo, nota, email e persistência em funções dedicadas
2. **Single Responsibility Principle** — uma responsabilidade por função
3. **Orquestração clara** — `processarPedido` apenas coordena, não implementa
4. **Facilidade para evoluir** — trocar email por SMS: muda só `enviarEmailConfirmacao`
