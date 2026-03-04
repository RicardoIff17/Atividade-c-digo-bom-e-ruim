/**
 * Usa Set para detecção de duplicatas - O(n) em vez de O(n²)
 * Set.has() é O(1) em média
 */
function contemDuplicatas(arr) {
  const visto = new Set();
  for (const item of arr) {
    if (visto.has(item)) return true;
    visto.add(item);
  }
  return false;
}

/**
 * Array.join ou spread - O(n) em vez de O(n²)
 * Evita recriação de string a cada concatenação
 */
function juntarStrings(strings) {
  return strings.join('');
}

/**
 * Um único reduce - percorre o array apenas 1 vez
 * Filtra e mapeia em uma única passada
 */
function obterNomesAtivos(usuarios) {
  return usuarios
    .filter(u => u.ativo)
    .map(u => u.nome);
  // Alternativa com reduce para uma única passagem:
  // return usuarios.reduce((nomes, u) => u.ativo ? [...nomes, u.nome] : nomes, []);
}
