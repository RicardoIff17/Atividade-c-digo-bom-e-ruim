// Busca linear em array - O(n) para cada busca
function contemDuplicatas(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) return true;
    }
  }
  return false;
}

// Concatenação em loop - cria nova string a cada iteração O(n²)
function juntarStrings(strings) {
  let resultado = '';
  for (let i = 0; i < strings.length; i++) {
    resultado += strings[i];
  }
  return resultado;
}

// Filtra e mapeia em loops separados - percorre o array 2x
function obterNomesAtivos(usuarios) {
  const ativos = [];
  for (let i = 0; i < usuarios.length; i++) {
    if (usuarios[i].ativo) ativos.push(usuarios[i]);
  }
  const nomes = [];
  for (let i = 0; i < ativos.length; i++) {
    nomes.push(ativos[i].nome);
  }
  return nomes;
}
