// src/funcoes.js

// 1. Gera a tag de identificação em letras maiúsculas
export function geradorDeTagsDeIdentificacao(nome) {
  return nome.toUpperCase();
}

// 2. Verifica se o pet pode ser adotado (idade = 1 e porte = 'M')
export function verificarSePodeSerAdotado(idade, porte) {
  return idade === 1 && porte === 'M';
}

// 3. Calcula o consumo de ração
// Regras: 300 gramas por quilo → 14.5 kg = 4350 gramas
export function calcularConsumoDeRacao(nome, idade, peso) {
  return peso * 300;
}

// 4. Decide tipo de atividade com base no porte
export function decidirTipoDeAtividadePorPorte(porte) {
  if (porte === 'pequeno') return 'brincar dentro de casa';
  if (porte === 'médio') return 'passeios curtos';
  if (porte === 'grande') return 'exercícios ao ar livre';
  return 'porte não identificado';
}

// 5. Busca assíncrona de dado que retorna "Pipoca"
export async function buscarDadoAsync() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve('Pipoca');
    }, 100);
  });
}