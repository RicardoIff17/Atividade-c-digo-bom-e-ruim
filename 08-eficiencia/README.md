# 8️⃣ Eficiência

## ❌ Problema no Código Ruim

- **Algoritmo quadrático:** `contemDuplicatas` usa dois loops aninhados — O(n²)
- **Concatenação custosa:** `resultado += strings[i]` cria nova string a cada iteração — O(n²)
- **Múltiplas passagens:** `obterNomesAtivos` percorre o array duas vezes desnecessariamente
- **Uso desnecessário de memória:** Arrays intermediários quando um reduce bastaria

## ✅ Por que o Código Bom é Melhor

- **Set para duplicatas:** Lookup O(1), uma única passagem — O(n)
- **join() ou reduce:** Concatenação em uma operação — O(n)
- **Encadeamento filter+map:** Mais idiomático; engines otimizam bem
- **Complexidade adequada:** Escala melhor com dados maiores

## 🔧 O que Foi Aplicado

1. **Estrutura de dados adequada** — `Set` para verificação de duplicatas
2. **Evitar concatenação em loop** — `join()` ou acumulador com array + join
3. **Reduzir passagens** — filter+map é legível; reduce pode fazer em uma passagem se necessário
4. **Complexidade de tempo** — preferir O(n) sobre O(n²) quando possível
