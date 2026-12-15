// Implementação inicial do cenário sintético. A falha faz parte do caso.
export function estimarCusto(tokensEntrada, tokensSaida, precoEntrada, precoSaida) {
  const entrada = tokensEntrada * precoEntrada;
  const saida = tokensSaida * precoSaida;
  return Math.ceil(entrada) + Math.ceil(saida);
}
