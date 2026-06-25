---
name: keep-removed-code-as-comment
description: User preference — when removing/disabling code for IoB, comment it out instead of deleting
metadata:
  type: feedback
---

When hiding or removing code as an IoB modification, keep the removed code as a comment rather than deleting it outright. Mark with an `// IoB` / `<!-- IoB -->` note explaining what was removed and why.

**Why:** Eases the manual merge of upstream Home Assistant frontend into the `iob` fork — the original code stays visible next to the IoB change, so the intent and the upstream baseline are both clear at merge time.

**How to apply:** Replace deletions with a commented-out block. In TS/JS use `//` or `/* */`.

**lit `html` templates — important:** do NOT use `<!-- ... -->` HTML comments that contain `${...}` bindings. The build's `minify-literals` loader (HA frontend 20260624.0+, PR #52818) fails with *"minified template did not preserve template expression placeholders"* because it strips HTML comments and loses the binding positions. Instead, to disable+keep markup inline, wrap it in `${false ? html`...` : nothing}` (matches the existing IoB `${false && ...}` idiom) — the `${}` stays a live binding so the minifier is happy and referenced symbols stay "used". Plain `<!-- ... -->` comments with **no** `${}` are fine. For markup you want fully out of the template, put it in a `/* */` JS comment outside the `html\`\`` literal (but watch for now-unused imports/consts). Examples: `ha-config-info.ts` PAGES.map wrapped in `${false ? ... : nothing}`; `DEVELOPER_TOOLS_TABS` entries in `ha-panel-developer-tools.ts` kept as `//` line comments.
