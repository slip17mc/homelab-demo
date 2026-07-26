// Renderizado de la página — función pura, separada para poder testearla sin DB ni server.
function render({ count, host, now }) {
  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>homelab-demo · amadorh.dev</title>
  <style>
    :root { color-scheme: light dark; }
    body { font-family: system-ui, sans-serif; display: grid; place-items: center;
           min-height: 100vh; margin: 0; background: #0b0e14; color: #e6e6e6; }
    .card { text-align: center; padding: 2.5rem 3rem; border: 1px solid #232a36;
            border-radius: 16px; background: #111624; }
    .count { font-size: 4rem; font-weight: 800; margin: .25rem 0;
             background: linear-gradient(90deg,#7c5cff,#22d3ee);
             -webkit-background-clip: text; background-clip: text; color: transparent; }
    .meta { color: #8b94a7; font-size: .85rem; margin-top: 1rem; line-height: 1.6; }
    code { color: #22d3ee; }
  </style>
</head>
<body>
  <div class="card">
    <div>Visitas persistidas en Postgres</div>
    <div class="count">${count}</div>
    <div class="meta">
      🚀 Actualizado con <code>git push</code> → GitHub Actions → Coolify<br>
      Servido por <code>${host}</code><br>
      Desplegado en el homelab vía Coolify + GitHub Actions<br>
      ${now}
    </div>
  </div>
</body>
</html>`;
}

module.exports = { render };
