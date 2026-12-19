# FLOP blog design packet

Version: 1 · 18 December 2026 · State: Design delivered.

Repository: `/home/petr/work/code/websites/ruby-nodes-web`, starting revision `ee53cadec872647f50f88c62054dfcc548fa735f`; initially clean. Surface: news article, home/news card, and social preview. Mode: Read / Persuade. Audience: FLOP node operators, developers, and ecosystem participants. Primary task: understand Ruby Nodes' contribution and reach the snapshot portal or public RPC.

## Brief and evidence

| Evidence                                                            | State                                            | Application                                                                                   |
| ------------------------------------------------------------------- | ------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| Existing Ruby dark theme and Tailwind palette                       | Observed by parent; supplied to Graphic Designer | Reuse background `#060815`, container `#10121F`, accent `#F06B78`, white and muted `#A3A6BE`  |
| `src/assets/logo.svg`                                               | Observed                                         | Embed actual Ruby artwork in raster cover                                                     |
| Existing 700px ArticleLayout, news cards and Zero artwork generator | Observed                                         | Follow MDX/Next Image and reproducible Sharp asset conventions                                |
| Snapshot process and recovery order                                 | Brief-supplied                                   | Source checks → capture/compression → RPC recovery → R2 → operator restore                    |
| FLOP official logo permission or supplied logo                      | Missing                                          | Typeset “FLOP”; no invented trademark or partnership lockup                                   |
| Operational illustration                                            | Designed                                         | Layered database plates distribute to operator nodes; conceptual rather than a topology claim |

This is a refinement of the existing site, not a shared-layout redesign. Graphic Designer supplied the executable source and visual direction in response; the parent wrote and rendered it because the specialist session had no filesystem tools. The parent inspected the resulting assets and corrected a connector that crossed the diagram's annotation.

## Authorized artifacts and decisions

All targets were absent at the start; no pre-existing artwork or article was overwritten.

- `scripts/assets/build-flop-artwork.mjs`: reproducible source using existing Sharp dependency and actual Ruby logo. Run `node scripts/assets/build-flop-artwork.mjs`.
- `public/Flop_Ruby.png`: 1600 × 900 cover. Large FLOP label and short “Community infrastructure” subline; quiet operational geometry. Essential copy sits inside the article crop. Reused for news and social metadata.
- `public/flop-snapshot-pipeline.svg`: editable 640 × 1640 process illustration, descriptive title/description, no scripts, external resources or foreignObject.
- `public/flop-snapshot-pipeline.png`: raster version used through the existing MdxImage wrapper for image optimization. Explicit dimensions reserve layout space. Alt text supplies the process in words; neighboring prose explains each stage.
- `src/app/news/article/[index]/flop-testnet-infrastructure/`: existing article layout and prose styles, one inherited H1, article-specific metadata and figure caption.

The flow is vertical to preserve mobile readability. Its branch represents retaining the captured archive while restarting the source RPC; publication follows source recovery. It does not imply uninterrupted RPC service. No motion or custom interactive controls were introduced.

## Verification

Computed text contrast on flat artwork backgrounds: white/background 19.94:1; accent/background 6.72:1; white/card 18.61:1; muted/card 7.76:1. The generator rejects ratios under 4.5:1 for these pairs. The hero text area is outside the colored glow and geometry. Decorative grid and network connections are not the sole means of conveying any claim.

Parent inspected full-size cover and process PNGs. Browser verification covers the production build at desktop and mobile widths, diagram rendering, card crop, image loading, canonical metadata, news/home discovery and sitemap. Evidence and screenshots are stored locally under `output/flop-blog/`. No general accessibility conformance or independent design review is claimed.

No new dependency, font download, global stylesheet change, deployment, commit, or publication. Remaining gap: final owner preference for copy and imagery. Next recommendation: review the article and cover together before the normal publishing workflow.
