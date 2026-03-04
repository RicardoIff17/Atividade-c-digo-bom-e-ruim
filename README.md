# Exercício – Código de Má Qualidade vs Código de Qualidade

**Nome do aluno:** [Seu nome aqui]  
**Linguagem:** JavaScript

## 📖 Sobre Qualidade de Código

Qualidade de código é o conjunto de características que tornam um software **legível**, **manutenível**, **testável** e **escalável**. Código de qualidade facilita a colaboração entre desenvolvedores, reduz bugs e diminui o custo de manutenção ao longo do tempo.

Principais benefícios:
- **Legibilidade:** Código fácil de entender
- **Manutenibilidade:** Facilidade para modificar e corrigir
- **Testabilidade:** Código preparado para testes automatizados
- **Reutilização:** Evita duplicação e promove modularidade

## 📂 Estrutura do Repositório

```
exercicio-qualidade-codigo/
├── 01-legibilidade/
├── 02-documentacao/
├── 03-padronizacao/
├── 04-reutilizacao/
├── 05-manutenibilidade/
├── 06-robustez/
├── 07-testabilidade/
├── 08-eficiencia/
├── 09-escalabilidade/
└── 10-seguranca/
```

Cada pasta contém:
- `ruim.js` — exemplo de código com problemas
- `bom.js` — exemplo refatorado com boas práticas
- `README.md` — explicação detalhada das diferenças

## 🚀 Como Executar os Exemplos

1. **Pré-requisito:** Node.js instalado (versão 14 ou superior)

2. **Executar um exemplo específico:**
   ```bash
   node 01-legibilidade/ruim.js
   node 01-legibilidade/bom.js
   ```

3. **Ou navegue até a pasta desejada:**
   ```bash
   cd 01-legibilidade
   node ruim.js
   node bom.js
   ```

4. **Para exemplos com testes (07-testabilidade):**
   ```bash
   npm install
   npm test
   ```

## 📚 Critérios Abordados

| # | Critério | Descrição |
|---|----------|-----------|
| 1 | Legibilidade | Código claro, nomes significativos e boa organização |
| 2 | Documentação | Comentários úteis explicando propósito e uso |
| 3 | Padronização | Segue convenções e boas práticas da linguagem |
| 4 | Reutilização | Código modular, sem duplicação |
| 5 | Manutenibilidade | Separação de responsabilidades, baixo acoplamento |
| 6 | Robustez | Validação de entradas e tratamento de exceções |
| 7 | Testabilidade | Injeção de dependência, facilidade para testes |
| 8 | Eficiência | Algoritmos adequados, uso otimizado de recursos |
| 9 | Escalabilidade | Estrutura preparada para crescimento |
| 10 | Segurança | Validação, proteção contra vulnerabilidades |
