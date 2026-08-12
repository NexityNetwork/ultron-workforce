# Azure deployment

Deploys Sim to [Azure Container Apps](https://learn.microsoft.com/azure/container-apps/)
backed by [Azure Database for PostgreSQL Flexible Server](https://learn.microsoft.com/azure/postgresql/flexible-server/).

```bash
az login
PREFIX=optivend ./scripts/azure/deploy.sh
```

The script is self-contained and needs no local Docker daemon — images are
built remotely by ACR Tasks.

## What it creates

| Resource | Purpose | Notes |
| --- | --- | --- |
| Resource group `<prefix>-rg` | Container for everything | |
| Container registry `<prefix><suffix>` | Hosts the three images | Basic SKU, admin user enabled |
| Postgres flexible server `<prefix>-pg-<suffix>` | Application database | B1ms Burstable, 32 GB, PG 17, pgvector |
| Container Apps environment `<prefix>-env` | Runtime for the apps | |
| Job `<prefix>-migrations` | Runs `drizzle-kit migrate` | Manual trigger, run once per deploy |
| App `<prefix>-app` | Next.js app on port 3000 | External ingress, 2 vCPU / 4 GiB |
| App `<prefix>-realtime` | Socket.IO server on port 3002 | External ingress, WebSockets via `--transport auto` |

Generated secrets are written to `.azure-deploy.env` in the repo root
(gitignored). That is the only copy — keep it.

## Constraints this works around

**ACR Tasks has no BuildKit.** The `docker/*.Dockerfile` files use
`RUN --mount=type=cache`, which the classic builder rejects with
`the --mount option requires BuildKit`. The `docker/*.acr.Dockerfile`
variants are identical apart from those stripped cache mounts, which only
affect build speed. The script builds from the `.acr` variants.

**pgvector must be allowlisted before migrating.** Migration `0039`
runs `CREATE EXTENSION IF NOT EXISTS vector` and then creates `vector(1536)`
columns and HNSW indexes. On Azure that requires the extension be added to
the server's `azure.extensions` parameter first, which the script does
before running migrations.

**SSL is mandatory.** Flexible Server sets `require_secure_transport=on`,
so `DATABASE_URL` must carry `?sslmode=require`. The `postgres` client
reads that from the URL.

**Sponsored and free subscriptions are region-restricted.** Creating a
flexible server can fail with `The location is restricted from performing
this operation` in regions that are otherwise listed as available. The
script tries the regions in `PG_REGIONS` in order and uses the first that
accepts the request, so the database may land in a different region from
the container apps. Override with `PG_REGIONS="..."`.

**`az containerapp job --args` is not tokenized.** The CLI stores the whole
`--args` value as a single argv element, so `-c,<command>` reaches the
container as one token and `/bin/sh` fails with `illegal option`. The
script creates the job with a placeholder argument, then patches a proper
two-element `args` array in via `az containerapp job update --yaml`.

## Runtime configuration

`NEXT_PUBLIC_*` variables are injected at runtime by `next-runtime-env`
(`PublicEnvScript` in `apps/sim/app/layout.tsx`), not inlined at build time.
Changing `NEXT_PUBLIC_APP_URL` or `NEXT_PUBLIC_SOCKET_URL` only needs a
container app update, not a rebuild.

## Not deployed by default

- **Redis** — optional. Without `REDIS_URL`, `lib/core/storage` falls back
  to database-backed storage.
- **`sim-worker`** — the BullMQ worker only picks up jobs when both
  `REDIS_URL` and `CONCURRENCY_CONTROL_ENABLED` are set, so it is a no-op
  without Redis. Add an Azure Cache for Redis instance, set `REDIS_URL` on
  both apps, then deploy the worker from the `sim-app` image with
  `--command bun --args apps/sim/worker/index.ts` and no ingress.
- **Blob storage** — file uploads and knowledge-base documents need an
  Azure Storage account and the `AZURE_*` variables listed in
  `helm/sim/examples/values-azure.yaml`.
- **Custom domain and TLS** — the apps are reachable on their generated
  `*.azurecontainerapps.io` names. Bind a custom domain with
  `az containerapp hostname add` and update `NEXT_PUBLIC_APP_URL`,
  `BETTER_AUTH_URL`, and `NEXT_PUBLIC_SOCKET_URL` to match.

## Redeploying an image

```bash
source .azure-deploy.env
az acr build -r "$ACR_NAME" -t sim-app:v2 -f docker/app.acr.Dockerfile .
az containerapp update -n <prefix>-app -g "$RESOURCE_GROUP" \
  --image "$ACR_SERVER/sim-app:v2"
```

## Teardown

```bash
az group delete -n <prefix>-rg --yes
```
