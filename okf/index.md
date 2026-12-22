---
okf_version: "0.3"
title: "oriz-tools knowledge"
description: "Repository scope, commands, and navigation for oriz-tools within the ORIZ site family."
license: AGPL-3.0-or-later
---

# oriz-tools knowledge

ORIZ tools hub: lists the tool areas.

## Scope and ownership

- Checkout: `subs/oriz-tools` inside `oriz-site`.
- This repository owns its local source, commands, architecture, decisions, and review lessons. Family policy and routing belong to the [ORIZ umbrella](../../../okf/index.md).
- Catalog path: `/tools/`; declared category: `tools`. Manifest status is catalog metadata, not a fresh deployment check.
- This sub-umbrella records child Git pointers; commit and push a changed child first, then update the pointer here and in the next parent.

## Commands

Commands below are taken from the checked-out package manifests. Run them in the listed directory; deploy and publishing commands are not implied by a build.

### `site`

Source: [site/package.json](../site/package.json).

`pnpm install` installs this package.

| Command | Script |
| --- | --- |
| `pnpm run dev` | `astro dev` |
| `pnpm run build` | `astro build` |
| `pnpm run preview` | `astro preview` |
| `pnpm run test` | `node --test tests/` |

## Child repositories

- [oriz-tools-files-pdf](../subs/oriz-tools-files-pdf/okf/index.md) - repository-owned bundle.
- [oriz-tools-converters-convert](../subs/oriz-tools-converters-convert/okf/index.md) - repository-owned bundle.
- [oriz-tools-web-dev-json](../subs/oriz-tools-web-dev-json/okf/index.md) - repository-owned bundle.
- [oriz-tools-web-dev-dev](../subs/oriz-tools-web-dev-dev/okf/index.md) - repository-owned bundle.
- [oriz-tools-text-md](../subs/oriz-tools-text-md/okf/index.md) - repository-owned bundle.
- [oriz-tools-security-hash](../subs/oriz-tools-security-hash/okf/index.md) - repository-owned bundle.
- [oriz-tools-generators-qr](../subs/oriz-tools-generators-qr/okf/index.md) - repository-owned bundle.
- [oriz-tools-design-color](../subs/oriz-tools-design-color/okf/index.md) - repository-owned bundle.
- [oriz-tools-design-diagram](../subs/oriz-tools-design-diagram/okf/index.md) - repository-owned bundle.
- [oriz-tools-media-img](../subs/oriz-tools-media-img/okf/index.md) - repository-owned bundle.
- [oriz-tools-productivity-invoice](../subs/oriz-tools-productivity-invoice/okf/index.md) - repository-owned bundle.
- [oriz-tools-productivity-resume](../subs/oriz-tools-productivity-resume/okf/index.md) - repository-owned bundle.
- [oriz-tools-media-tts](../subs/oriz-tools-media-tts/okf/index.md) - repository-owned bundle.
- [oriz-tools-files](../subs/oriz-tools-files/okf/index.md) - repository-owned bundle.
- [oriz-tools-web](../subs/oriz-tools-web/okf/index.md) - repository-owned bundle.
- [oriz-tools-convert](../subs/oriz-tools-convert/okf/index.md) - repository-owned bundle.
- [oriz-tools-audio](../subs/oriz-tools-audio/okf/index.md) - repository-owned bundle.
- [oriz-tools-video](../subs/oriz-tools-video/okf/index.md) - repository-owned bundle.
- [oriz-tools-security](../subs/oriz-tools-security/okf/index.md) - repository-owned bundle.
- [oriz-tools-calc](../subs/oriz-tools-calc/okf/index.md) - repository-owned bundle.
- [oriz-tools-images](../subs/oriz-tools-images/okf/index.md) - repository-owned bundle.
- [oriz-tools-ai](../subs/oriz-tools-ai/okf/index.md) - repository-owned bundle.
- [oriz-tools-design](../subs/oriz-tools-design/okf/index.md) - repository-owned bundle.
- [oriz-tools-dev](../subs/oriz-tools-dev/okf/index.md) - repository-owned bundle.
- [oriz-tools-text](../subs/oriz-tools-text/okf/index.md) - repository-owned bundle.

## Local sources

- [README.md](../README.md)
- [oriz.json](../oriz.json)
- [.gitmodules](../.gitmodules)

Package scripts and `.gitmodules` describe this checkout. Older README names and URLs may describe a retired deployment; use the umbrella route table before deploying.
