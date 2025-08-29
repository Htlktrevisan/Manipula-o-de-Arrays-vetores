function rotacionarVetor(vetor, n) {
  let tamanho = vetor.length;
  let resultado = new Array(tamanho);

  n = n % tamanho;

  for (let i = 0; i < tamanho; i++) {
    let novaPosicao = (i + n) % tamanho;
    resultado[novaPosicao] = vetor[i];
  }

  return resultado;
}

let frutas = ["manga", "batata", "quiabo", "inhame", "cenoura"];
let deslocamento = 2;

console.log(rotacionarVetor(frutas, deslocamento));
