const express = require('express');
const { Pool } = require('pg');
const os = require('os');
const { render } = require('./render');

const app = express();
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// La DB puede tardar unos segundos en aceptar conexiones al arrancar el stack:
// reintentamos el init en vez de crashear en el primer intento.
async function initDb(retries = 10) {
  for (let i = 1; i <= retries; i++) {
    try {
      await pool.query(`CREATE TABLE IF NOT EXISTS visits (
        id int PRIMARY KEY DEFAULT 1,
        count int NOT NULL DEFAULT 0
      );`);
      await pool.query(`INSERT INTO visits (id, count) VALUES (1, 0)
        ON CONFLICT (id) DO NOTHING;`);
      console.log('DB lista');
      return;
    } catch (err) {
      console.warn(`DB no lista (intento ${i}/${retries}): ${err.message}`);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
  throw new Error('No se pudo conectar a la DB tras varios intentos');
}

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.get('/', async (_req, res) => {
  try {
    const { rows } = await pool.query(
      'UPDATE visits SET count = count + 1 WHERE id = 1 RETURNING count;'
    );
    res.send(render({ count: rows[0].count, host: os.hostname(), now: new Date().toISOString() }));
  } catch (err) {
    res.status(500).send(`Error de DB: ${err.message}`);
  }
});

const port = process.env.PORT || 3000;
initDb()
  .then(() => app.listen(port, () => console.log(`Escuchando en :${port}`)))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
