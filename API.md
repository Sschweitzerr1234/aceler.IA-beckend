# Documentação do Backend — Aceler.IA Dev

Documentação completa dos endpoints, formatos de requisição/resposta e observações de integração para a equipe de **Frontend**.

---

## 1. Informações Gerais

- **Base URL (Produção / Render):** `https://<seu-servico>.onrender.com`
- **Base URL (Local):** `http://localhost:3000`
- **Formato de dados:** `JSON` (`Content-Type: application/json`)
- **Status atual da integração com IA:** Simulado (`simulated: true`). A API já valida todos os campos e retorna uma resposta de teste, mas ainda não realiza chamadas reais para Gemini ou OpenAI.

---

## 2. Endpoints

### `GET /`
Verifica se o servidor está no ar e lista os endpoints disponíveis.

**Resposta (`200 OK`):**
```json
{
  "status": "ok",
  "endpoints": [
    "GET /api/health",
    "POST /api/prompts"
  ]
}
```

---

### `GET /api/health`
Endpoint de *health check* para monitorar a disponibilidade da API.

**Resposta (`200 OK`):**
```json
{
  "status": "ok"
}
```

---

### `POST /api/prompts`
Recebe os 5 campos estruturados do prompt (Grupo Experimental) e o provedor de IA selecionado, valida os dados e retorna a resposta.

#### Cabeçalhos obrigatórios
```http
Content-Type: application/json
```

#### Corpo da requisição (Request Body)
Todos os campos são obrigatórios e não podem ser vazios (ou conter apenas espaços):

| Campo | Tipo | Obrigatório | Valores permitidos / Descrição |
|---|---|---|---|
| `context` | `string` | Sim | Contexto do problema ou sistema |
| `objective` | `string` | Sim | Objetivo esperado da alteração/correção |
| `code` | `string` | Sim | Código-fonte a ser analisado |
| `error` | `string` | Sim | Descrição ou log do erro ocorrido |
| `directive` | `string` | Sim | Diretiva e restrições da correção |
| `provider` | `string` | Sim | `"gemini"` ou `"openai"` |

**Exemplo de envio:**
```json
{
  "context": "Uma API estima o custo em microdólares a partir dos tokens de entrada e saída.",
  "objective": "Somar os custos das duas parcelas e arredondar o total para cima uma única vez.",
  "code": "export function estimarCusto(tokensEntrada, tokensSaida, precoEntrada, precoSaida) { ... }",
  "error": "Para 1 token de entrada e 1 de saída a 0,25, retorna 2 em vez de 1.",
  "directive": "Corrija mantendo a assinatura da função, custo zero para zero tokens e totais inteiros.",
  "provider": "gemini"
}
```

#### Respostas possíveis

**`200 OK` — Sucesso:**
```json
{
  "provider": "gemini",
  "content": "Resposta de teste. Os cinco campos chegaram ao backend.",
  "simulated": true
}
```

| Campo | Tipo | Descrição |
|---|---|---|
| `provider` | `string` | Provedor recebido (`"gemini"` ou `"openai"`) |
| `content` | `string` | Texto da resposta gerada |
| `simulated` | `boolean` | Indica se a resposta é simulada (`true`) ou real (`false`) |

---

**`400 Bad Request` — Campos obrigatórios faltando ou vazios:**
```json
{
  "error": "Preencha os cinco campos do prompt.",
  "fields": ["context", "error"]
}
```
> **Dica para o Front:** use o array `fields` para destacar exatamente quais campos do formulário ficaram em branco (`"context"`, `"objective"`, `"code"`, `"error"`, `"directive"`).

---

**`400 Bad Request` — Provedor inválido:**
```json
{
  "error": "Selecione Gemini ou OpenAI."
}
```
> Ocorre quando `provider` não é exatamente `"gemini"` nem `"openai"` (diferencia maiúsculas/minúsculas).

---

## 3. Exemplo de consumo no Frontend (`fetch`)

```javascript
async function enviarPrompt(dados) {
  const response = await fetch("https://<seu-servico>.onrender.com/api/prompts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      context: dados.context,
      objective: dados.objective,
      code: dados.code,
      error: dados.error,
      directive: dados.directive,
      provider: dados.provider // "gemini" | "openai"
    })
  });

  const result = await response.json();

  if (!response.ok) {
    // result.error contém a mensagem de erro
    // result.fields (se existir) lista os campos inválidos
    throw result;
  }

  return result;
}
```

---

## 4. Pontos de atenção importantes para a integração

1. **CORS ainda não configurado no backend (`server.cjs`):**
   - Se o frontend rodar em um domínio/porta diferente do backend (ex.: `localhost:5173`, Vercel ou Netlify chamando o Render diretamente pelo navegador), o navegador vai bloquear as chamadas por política de CORS.
   - **Soluções:** habilitar `cors` no `server.cjs` ou configurar um proxy no frontend (em dev no Vite, por exemplo, redirecionando `/api` para a URL do backend).
2. **Nomes exatos dos campos e valores:**
   - Os nomes das chaves devem estar em inglês (`context`, `objective`, `code`, `error`, `directive`, `provider`).
   - `provider` deve ser enviado sempre em minúsculas: `"gemini"` ou `"openai"`.
3. **Cold start no plano gratuito do Render:**
   - Se o backend ficar inativo no plano gratuito do Render, a primeira requisição pode levar ~30 a 50 segundos até o servidor acordar. Recomenda-se exibir um estado de carregamento (*loading*) ou chamar `GET /api/health` ao abrir a página.
4. **Sem autenticação/banco de dados por enquanto:**
   - Os endpoints são públicos e não persistem histórico ainda (cada requisição retorna apenas a resposta imediata).
