# homelab-demo

App de prueba (Node + Express + Postgres) para validar el flujo de despliegue del homelab:
**`git push` → GitHub Actions → deploy en Coolify → URL pública (`demo.amadorh.dev`)**.

Un contador de visitas que persiste en Postgres — mínimo, pero ejercita app + base de datos
+ CI/CD de verdad.

## Flujo de deploy

1. `git push` a `main`.
2. GitHub Actions (runner self-hosted en el devnode) corre los tests.
3. Si pasan, dispara el deploy webhook de Coolify.
4. Coolify buildea la imagen (Dockerfile) y la despliega.
5. Live en `https://demo.amadorh.dev`.

## Correr local

```bash
npm install
DATABASE_URL=postgres://user:pass@localhost:5432/demo npm start
# http://localhost:3000
```

## Variables de entorno

| Var | Descripción |
|-----|-------------|
| `DATABASE_URL` | Cadena de conexión a Postgres (la inyecta Coolify desde la DB interna) |
| `PORT` | Puerto de escucha (default `3000`) |

> Live en **https://demo.amadorh.dev**. Parte del homelab de
> [@slip17mc](https://github.com/slip17mc). Receta completa del nodo en el repo `homelab`.
