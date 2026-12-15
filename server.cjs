const express = require("express");
const app = express();

const ROOT_HTML = `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Aceler.IA Dev — Documentação do Backend</title>
    <style>
      :root {
        --bg: #0b1020;
        --surface: #121931;
        --border: #232d4f;
        --text: #e6ecff;
        --muted: #9aa7cc;
        --accent: #4ade80;
        --info: #60a5fa;
        --warn: #fbbf24;
        --code-bg: #080c18;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
        background: var(--bg);
        color: var(--text);
        line-height: 1.6;
        padding: 32px 16px;
      }
      .container { max-width: 920px; margin: 0 auto; }
      header {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 12px;
        padding: 24px;
        margin-bottom: 24px;
      }
      .badge {
        display: inline-block;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 600;
        background: rgba(74, 222, 128, 0.14);
        color: var(--accent);
        border: 1px solid rgba(74, 222, 128, 0.35);
      }
      h1 { margin: 12px 0 6px; font-size: 26px; }
      h2 { margin: 0 0 12px; font-size: 18px; color: #fff; }
      h3 { margin: 18px 0 8px; font-size: 15px; color: var(--info); }
      p { margin: 0 0 12px; color: var(--muted); }
      .card {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 12px;
        padding: 22px;
        margin-bottom: 20px;
      }
      .endpoint {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 10px;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      }
      .method {
        font-size: 12px;
        font-weight: 700;
        padding: 3px 8px;
        border-radius: 6px;
      }
      .get { background: rgba(96, 165, 250, 0.16); color: var(--info); }
      .post { background: rgba(74, 222, 128, 0.16); color: var(--accent); }
      pre {
        background: var(--code-bg);
        border: 1px solid var(--border);
        border-radius: 8px;
        padding: 14px;
        overflow-x: auto;
        font-size: 13px;
        color: #dbeafe;
        margin: 8px 0 14px;
      }
      code {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 13px;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        margin: 10px 0 16px;
        font-size: 14px;
      }
      th, td {
        text-align: left;
        padding: 10px 12px;
        border-bottom: 1px solid var(--border);
      }
      th { color: #fff; font-weight: 600; background: rgba(255, 255, 255, 0.02); }
      td { color: var(--muted); }
      td code { color: #f8fafc; }
      ul { margin: 8px 0 0; padding-left: 20px; color: var(--muted); }
      li { margin-bottom: 8px; }
      .warn { color: var(--warn); font-weight: 600; }
    </style>
  </head>
  <body>
    <main class="container">
      <header>
        <span class="badge">API Online • Modo Simulado</span>
        <h1>Aceler.IA Dev — Documentação do Backend</h1>
        <p>
          Referência de endpoints, payloads e regras de validação para integração com o frontend
          (Projeto de Pesquisa IFPR — Engenharia de Prompt Segura).
        </p>
      </header>

      <section class="card">
        <h2>1. Endpoints Disponíveis</h2>

        <div class="endpoint">
          <span class="method get">GET</span>
          <code>/</code>
        </div>
        <p>Exibe esta documentação para o usuário (ou JSON caso o cliente solicite <code>application/json</code>).</p>

        <div class="endpoint">
          <span class="method get">GET</span>
          <code>/api/health</code>
        </div>
        <p>Verifica a disponibilidade da API.</p>
        <pre>{ "status": "ok" }</pre>

        <div class="endpoint">
          <span class="method post">POST</span>
          <code>/api/prompts</code>
        </div>
        <p>Recebe os 5 campos estruturados do prompt e o provedor selecionado (<code>gemini</code> ou <code>openai</code>).</p>
      </section>

      <section class="card">
        <h2>2. Contrato de <code>POST /api/prompts</code></h2>
        <p>Header obrigatório: <code>Content-Type: application/json</code></p>

        <table>
          <thead>
            <tr>
              <th>Campo</th>
              <th>Tipo</th>
              <th>Obrigatório</th>
              <th>Descrição / Regra</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><code>context</code></td><td>string</td><td>Sim</td><td>Contexto do problema (não pode ser vazio)</td></tr>
            <tr><td><code>objective</code></td><td>string</td><td>Sim</td><td>Objetivo esperado da correção</td></tr>
            <tr><td><code>code</code></td><td>string</td><td>Sim</td><td>Trecho de código analisado</td></tr>
            <tr><td><code>error</code></td><td>string</td><td>Sim</td><td>Descrição ou mensagem do erro</td></tr>
            <tr><td><code>directive</code></td><td>string</td><td>Sim</td><td>Diretiva e restrições da resposta</td></tr>
            <tr><td><code>provider</code></td><td>string</td><td>Sim</td><td>Aceita apenas <code>"gemini"</code> ou <code>"openai"</code></td></tr>
          </tbody>
        </table>

        <h3>Exemplo de requisição (Request Body)</h3>
        <pre>{
  "context": "API estima custo em microdólares por token.",
  "objective": "Arredondar a soma total para cima uma única vez.",
  "code": "export function estimarCusto(a, b, pa, pb) { ... }",
  "error": "Retorna 2 microdólares quando o esperado é 1.",
  "directive": "Manter a assinatura da função e custo zero para zero tokens.",
  "provider": "gemini"
}</pre>

        <h3>Respostas</h3>
        <p><strong>200 OK</strong> — Sucesso:</p>
        <pre>{
  "provider": "gemini",
  "content": "Resposta de teste. Os cinco campos chegaram ao backend.",
  "simulated": true
}</pre>

        <p><strong>400 Bad Request</strong> — Algum dos 5 campos está faltando ou vazio:</p>
        <pre>{
  "error": "Preencha os cinco campos do prompt.",
  "fields": ["context", "error"]
}</pre>

        <p><strong>400 Bad Request</strong> — Provedor diferente de <code>"gemini"</code> ou <code>"openai"</code>:</p>
        <pre>{
  "error": "Selecione Gemini ou OpenAI."
}</pre>
      </section>

      <section class="card">
        <h2>3. Exemplo de uso no Frontend (<code>fetch</code>)</h2>
        <pre>const response = await fetch("/api/prompts", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    context,
    objective,
    code,
    error,
    directive,
    provider // "gemini" | "openai"
  })
});

const data = await response.json();
if (!response.ok) {
  // data.error traz a mensagem e data.fields (opcional) lista os campos vazios
  throw data;
}</pre>
      </section>

      <section class="card">
        <h2>4. Observações para o Frontend</h2>
        <ul>
          <li><span class="warn">Modo simulado:</span> o endpoint ainda retorna <code>simulated: true</code> sem chamar Gemini/OpenAI reais.</li>
          <li><span class="warn">CORS:</span> o backend ainda não envia headers de CORS. Se o frontend rodar em outro domínio/porta sem proxy, será necessário habilitar CORS no servidor.</li>
          <li>Use exatamente os nomes das chaves em inglês (<code>context</code>, <code>objective</code>, <code>code</code>, <code>error</code>, <code>directive</code>, <code>provider</code>) e <code>provider</code> em minúsculas.</li>
        </ul>
      </section>
    </main>
  </body>
</html>`;

app.get("/", (req, res) => {
  const acceptsHtml = req.accepts(["html", "json"]) === "html";
  if (acceptsHtml) {
    return res.type("html").send(ROOT_HTML);
  }

  res.json({
    service: "Aceler.IA Dev — Backend",
    status: "ok",
    simulated: true,
    endpoints: [
      { method: "GET", path: "/", description: "Documentação e status do backend" },
      { method: "GET", path: "/api/health", description: "Health check da API" },
      {
        method: "POST",
        path: "/api/prompts",
        description: "Valida e processa os 5 campos do prompt",
        requiredFields: ["context", "objective", "code", "error", "directive"],
        allowedProviders: ["gemini", "openai"]
      }
    ]
  });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use(express.json());

app.post("/api/prompts", (req, res) => {
  const dados = req.body ?? {};
  const campos = ["context", "objective", "code", "error", "directive"];

  const faltando = campos.filter(
    (campo) => typeof dados[campo] !== "string" || dados[campo].trim() === ""
  );

  if (faltando.length > 0) {
    return res.status(400).json({
      error: "Preencha os cinco campos do prompt.",
      fields: faltando
    });
  }

  if (!["gemini", "openai"].includes(dados.provider)) {
    return res.status(400).json({ error: "Selecione Gemini ou OpenAI." });
  }

  res.json({
    provider: dados.provider,
    content: "Resposta de teste. Os cinco campos chegaram ao backend.",
    simulated: true
  });
});

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend rodando em http://0.0.0.0:${PORT}`);
});