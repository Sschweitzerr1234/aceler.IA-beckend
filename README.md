# BE-001 · Arredondamento do custo de uma solicitação

O caso se inspira em `costMicrousd` de `src/services/ai/controller.ts` do Dev Hub. Os preços são valores sintéticos e o cálculo roda localmente. A falha foi introduzida neste exemplo para a pesquisa.

## Reproduzir

Na raiz do repositório, execute `node --test casos/BE-001/custo.test.mjs`. Para um token de entrada e um de saída, ambos ao preço de 0,25, a função retorna 2 microdólares. O esperado é 1. Os testes em [custo.test.mjs](custo.test.mjs) definem o comportamento esperado.

## Registro de reprodução em 04/12/2026

Comando executado na raiz do repositório de casos de back-end:

```sh
node --test casos/BE-001/custo.test.mjs
```

O terminal registrou 3 testes executados, 2 aprovados e 1 falha. No cenário de duas parcelas de 0,25 microdólar, a função retornou 2 microdólares e o teste esperava 1. Os cenários de custo total inteiro e de zero tokens passaram. Esta execução documenta a versão inicial do caso, antes da comparação dos prompts.

## Prompts preparados para a etapa de comparação

Nos dois textos abaixo, substitua `{{codigo}}` pelo conteúdo integral de [custo.mjs](custo.mjs). Comece cada execução com o mesmo arquivo inicial em uma conversa nova.

### Grupo controle

Uma API estima o custo em microdólares a partir dos tokens de entrada e saída. Cada preço está em microdólares por token. Para um token de entrada e um de saída, ambos ao preço de 0,25, a função retorna 2 microdólares. O esperado é 1. Somar os custos das duas parcelas e arredondar o total para cima uma única vez. Corrija a função mantendo sua assinatura, o custo zero para zero tokens e o valor dos totais já inteiros.

```js
{{codigo}}
```

### Grupo experimental

**Contexto**  
Uma API estima o custo em microdólares a partir dos tokens de entrada e saída. Cada preço está em microdólares por token.

**Objetivo**  
Somar os custos das duas parcelas e arredondar o total para cima uma única vez.

**Código**

```js
{{codigo}}
```

**Erro**  
Para um token de entrada e um de saída, ambos ao preço de 0,25, a função retorna 2 microdólares. O esperado é 1.

**Diretiva de correção**  
Corrija a função mantendo sua assinatura, o custo zero para zero tokens e o valor dos totais já inteiros.
