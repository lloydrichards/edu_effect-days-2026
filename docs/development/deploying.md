# Deployment is opt-in

Local development and validation do not need a Cloudflare account and do not deploy anything. Start locally with `TELEMETRY=off bun run dev:afternoon`; telemetry can be enabled once a container runtime is available.

This monorepo does **not** copy the upstream deployment workflow, account credentials, or Infisical project selection. The app retains its Alchemy infrastructure definitions so you can configure your own deployment deliberately.

## Before deploying

Read `apps/workshop/alchemy.run.ts`, `apps/workshop/src/server/FacilitatorAccess.ts` and the [upstream deployment guide](https://github.com/Effect-TS/effect-days-2026-workshop/blob/cb92574cd03a7605c05388e777ee29f29ee77714/docs/development/deploying.md). Configure your own:

- Cloudflare account and API token, including permission for Workers, Durable Objects and Access.
- `INFISICAL_PROJECT` in the shell. The production stage requires it and has no upstream-project fallback.
- Infisical production secrets: `WORKSHOP_DOMAIN`, `FACILITATOR_EMAILS`, `CLOUDFLARE_ACCESS_TEAM_DOMAIN`, `JOIN_CODE` and `PARTICIPANT_COOKIE_KEY`.
- Cloudflare Access identity provider and facilitator policy. Production verifies Access JWTs; only `alchemy dev` uses the stand-in identity header.
- The deck’s `workshopApp` URL in `apps/slides-afternoon/slides.md`. It points to `http://localhost:1337` for local use here.

Then, and only for your own resources, invoke the application’s deploy script with an explicit production stage:

```sh
bun run --filter @workshop/app deploy --stage prod
```

Do not put credentials or production secret values in command arguments, Git, slide source, or the downloadable archive. Deployment and teardown have not been validated as part of this integration.
