# Opulent Native Workspace

Opulent Native Workspace is a desktop workspace for tasks, calendar, inbox, documents, and AI agents, backed by a Convex deployment you control.

This repository is an OpulentiaAI native-app continuation of the open-source [yoji](https://github.com/firecrawl/yoji) codebase. It is not affiliated with or endorsed by Firecrawl. The initial import corresponds to [Git-Godssoldier/yoji@`fe64777`](https://github.com/Git-Godssoldier/yoji/commit/fe64777). The upstream README is preserved at [docs/upstream-yoji.md](docs/upstream-yoji.md); upstream design and integration documentation remains in [docs/](docs/).

## Status

Initial source import. Opulent runs on macOS today. Windows and Linux builds are in preview. The phone app isn't part of the open-source release. The application runs on Linux, Windows, and macOS preview targets through Electron. The app metadata, package identity, protocol, and bundled icons have been moved to Opulent; some internal identifiers, environment variables, documentation references, and localized copy still use upstream `yoji`/`YOJI_*` names to keep the first import close to upstream.

## Develop

Requirements: Node 24 or newer and pnpm 11 (`corepack enable`).

```sh
pnpm install
pnpm run setup
pnpm dev
```

For a local anonymous Convex backend without signing in to Convex:

```sh
CONVEX_AGENT_MODE=anonymous pnpm exec convex dev --once --typecheck disable --tail-logs disable
pnpm convex --tail-logs disable --typecheck disable
```

In another terminal:

```sh
pnpm dev
```

Useful checks:

```sh
pnpm typecheck
pnpm test
pnpm build
```

## License and provenance

The upstream code is licensed under the [Apache License 2.0](LICENSE). See [NOTICE](NOTICE), [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md), and [TRADEMARKS.md](TRADEMARKS.md). The yoji name, logo, blossom mark, and original app icons remain Firecrawl trademarks and are not licensed for use in a published fork.
