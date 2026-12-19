# FLOP blog editorial packet

Version: 2 · Original evidence: 18 December 2026 · Owner update: 19 December 2026 (Europe/Prague)

State: Draft written for owner review.

## Scope and authorization

The controlling input is the user-supplied “Ruby Nodes × FLOP Network — Blog Post Brief”. Deliverable: a polished English article and graphics integrated into the existing Ruby Nodes news system. Audience: FLOP node operators, developers, and ecosystem participants. No solicitation, amendments, deadline, pricing, commercial commitment, or legal undertaking applies. No submission, deployment, commit, or publication is authorized by this packet.

Repository: `/home/petr/work/code/websites/ruby-nodes-web`, starting revision `ee53cadec872647f50f88c62054dfcc548fa735f`. Working tree was clean. Authorized new targets: the `flop-testnet-infrastructure` article directory, `scripts/assets/build-flop-artwork.mjs`, `public/Flop_Ruby.png`, `public/flop-snapshot-pipeline.svg` and its PNG rendition, and this packet/design packet. These targets did not exist when work began. Existing article discovery, layout, SEO, and sitemap are reused.

The Proposal Writer supplied draft copy and claim treatment in response; the parent inspected the sources, integrated the resulting draft, and performed local verification. The specialist session had no filesystem or browsing tools. Do not interpret that handoff as independent source verification.

## Requirement matrix

| Requirement                                  | Treatment                                                                                                                                          |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Turn operational work into an engaging story | Lead with slow synchronization, successful recovery, and a shared service                                                                          |
| Cover validator and RPC contribution         | Historical onboarding, separate keyless pruned RPC, links to services                                                                              |
| Highlight community snapshots                | Pipeline, safeguards, observed metrics, portal and download helper                                                                                 |
| Include graphic content                      | Ruby-branded social/news cover and process diagram                                                                                                 |
| Fit the Ruby website                         | Existing MDX metadata, ArticleLayout, news discovery, canonical URL and Article JSON-LD                                                            |
| Avoid unsupported claims                     | Owner-confirmed active-set status; no inferred activation date, official partnership, uptime guarantee, download count or measured restore speedup |

## Approved organizational evidence

User brief: `/home/petr/.codex/attachments/2ab9fd7e-16f8-4d78-9bca-ddeaa2956341/Pasted text.txt`.

SHA-256: `086f6969aeb3844ca52327371af8068f321628328bfa1424e2b89ccdeafc0bef`.

This is owner-supplied operational evidence, not an independent audit of server configuration or logs.

## Inspected public sources and claim ledger

| Claim                                                                                                                                                | Source and state                                                                                                                                               | Editorial decision                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Participation since November, qualification and December onboarding                                                                                  | [Public application #859](https://github.com/flop-labs/network/issues/859), inspected 18 December; corroborates owner brief                                    | Historical description only                                                                                                                 |
| `ready_for_promotion` on 9 December                                                                                                                  | Operator comment in #859                                                                                                                                       | Do not equate onboarding with active consensus participation                                                                                |
| Recovery with a snapshot on 18 December, preserved keys and peer identity                                                                            | Operator comment in #859 and owner brief                                                                                                                       | Describe recovery; no quantified speedup                                                                                                    |
| Active validator set membership                                                                                                                      | Owner explicitly confirmed on 19 December that Ruby Nodes is already active on-chain                                                                           | State active membership. This supersedes the earlier pending-promotion wording; no activation date or independent on-chain check is claimed |
| Public pruned RPC                                                                                                                                    | Owner brief; [portal](https://flop-testnet.snapshots.rubynodes.io/) links to it; read-only `system_health` request responded with 16 peers, `isSyncing: false` | Call it pruned. One HTTPS health check does not prove availability or WSS operation over time                                               |
| RPC archive approximately 743 GiB; pruned approximately 26–29 GiB; approximately 96% reduction                                                       | Owner brief; reduction consistent with arithmetic                                                                                                              | Historical observations, not guaranteed sizing                                                                                              |
| Approximately 17 GiB compressed; generation and publication typically around 12 minutes                                                              | Original brief and inspected 18 December index; owner clarified on 19 December that around 12 minutes is a usual result                                        | Describe typical generation/publication time in plain blog language; this is not restore time, RPC downtime, or an SLA                      |
| Two-hour schedule, two retained                                                                                                                      | Portal describes schedule conditional on source health; public index contained two snapshots named for 15:00:03Z and 17:00:02Z on 18 December                  | Configured policy with one observed pair; no long-term cadence guarantee                                                                    |
| Per-part SHA-256 verification and extraction to a new directory                                                                                      | [Download helper](https://flop-testnet.snapshots.rubynodes.io/download-snapshot.sh), inspected but not executed                                                | Explain precisely; helper does not install the database, stop/start a node, or replace keys                                                 |
| Full archive integrity checks during generation                                                                                                      | Owner brief only                                                                                                                                               | Do not imply the inspected helper verifies an additional full-archive SHA-256                                                               |
| Source health/genesis/finality checks, systemd recovery marker, forced termination test, resumable uploads, R2 distribution, validator keys excluded | Owner brief                                                                                                                                                    | Describe the implemented process; no reliability or security guarantee                                                                      |
| Checksums authenticate canonical chain state                                                                                                         | Unsupported; portal explicitly distinguishes these                                                                                                             | Say checksums detect corruption; independently verify finalized chain state                                                                 |

Public source capture fingerprints (temporary copies used for inspection, not permanent evidence archives): portal `a51dcc76358c1e50a1a2eb26d0577dcb1f8713f6d803ec340e4c8e7877fc2d7e`; index `7b53c3107b03fa9bbf80aba3a809cac1f250ecbc56209c3b8137aba26be55313`; helper `39f2736d5ab689448168e2eb8e3eea7973b1ecafa2954a85af5202b53df2c225`; RPC response `3073450f4abdaca2fc37d70a041433caa0b2504658866e4c9c4b73c7c6a4e83a`.

## Remaining gaps and recommendation

The owner confirmed active-set membership on 19 December; the prior pending-promotion assessment is superseded. The local join phase can still read `ready_for_promotion` and must not be used to contradict the owner-confirmed on-chain status. Refresh live service metadata if the release date changes. Long-running scheduler/retention evidence, WSS connectivity, download counts, actual snapshot contents and restoration performance were not independently tested. Current software versions are deliberately omitted because they change rapidly. No official partnership or production availability promise appears in the draft.

Customer-facing artifact: `src/app/news/article/[index]/flop-testnet-infrastructure/page.mdx`. Keep this review packet outside the article body. Next action: owner review of wording and graphics, followed by the repository's normal publication workflow when separately authorized.

## Local validation and final fingerprints

- `pnpm build`: passed, including MDX compilation and framework TypeScript validation.
- `pnpm typecheck`: passed.
- `pnpm lint`: passed with one existing `@next/next/no-img-element` warning in `src/components/menu/socials.tsx`; no lint errors.
- Prettier checks on the new article, layout and artwork generator: passed.
- Production browser checks at 1440, 390 and 320 CSS pixels: article HTTP 200; content images loaded; no page errors; one H1; ordinary content fit the viewport; correct canonical, social image and Article JSON-LD. Code blocks scroll horizontally within their own bounds on mobile.
- News and homepage include the new article; canonical index redirect and sitemap entry verified.
- Cover/news-card and mobile diagram screenshots inspected. Local review artifacts: `output/flop-blog/`.

19 December revision: updated only the two requested article passages, using owner-confirmed active-set membership and typical generation/publication timing. No organization memory was changed by this revision. Earlier build/browser results above apply to the prior article wording; this text-only revision receives a focused formatting check.

Written artifact SHA-256 values for safe resume:

| Artifact                                | SHA-256                                                            |
| --------------------------------------- | ------------------------------------------------------------------ |
| `page.mdx`                              | `afa33dc1a4c9a9e9ad60bc75b18c144bb4e3ef1322ab692b8b916fbc5be32fae` |
| `layout.tsx`                            | `93b74965c1d9a9b14e6934500eb29a2f9b1a85c5c5a2247d114dc63df691a9f0` |
| `scripts/assets/build-flop-artwork.mjs` | `a9d808b603ef532795a696fedc50e663a8c1cf3477cc2dcd421eaa267debf551` |
| `public/Flop_Ruby.png`                  | `fee8c14bd84d661d64069906c5ce7df2ed16d6cd78164af20bf0f384d4cb3e79` |
| `public/flop-snapshot-pipeline.png`     | `5d0df430bae34deb00f381569b077a67d9380416e6070a646842536b9572effc` |
| `public/flop-snapshot-pipeline.svg`     | `7e2b6e009a9ba004a95564308a609844cd03577cf4a73e984a5a3281709f1d6e` |
