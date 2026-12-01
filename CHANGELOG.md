# Changelog

Derived from the private monorepo's CHANGELOG (`unifedev/unife` a09fc15): the parts that
concern the Claude Code plugin and the server inlined into it. References to `reviews/`, `NOTES.md`, `DESIGN.md`
and branch names are to that monorepo. It begins at 0.6.39; each earlier release's notes are in its own tag
(`unife-pages--v<version>`).

## 0.6.40 — 2026-12-01

The home carries no product name and no mark, and no page's shortcut carries one: the home and its shortcut are
named "Home", a page's shortcut by its title ("Page" when it has none), and no icon is linked.

`@unifedev/claude-pages` 0.6.40; `@unifedev/pages-core` 0.6.20. The bb plugin `@unifedev/thread-pages` 1.14.15 gets
the same change from the branch `bb-1.14`. No agent text changed (unife-is-its-own-project, amended).

### `@unifedev/pages-core`

- **No name and no mark.** The home's bar holds no name and no mark; the shell's head links no icon and no
  apple-touch icon, and no manifest lists an icon; the home's head and manifest are named "Home", a session page's by
  its title, else "Page", and describe it by its project, else by that name. The mark's files and their generated
  module are gone. Tests: `test/serving/web-app.test.ts`, `test/agent/home.test.ts` (05 R2.14, R2.14a, R-S12; 08
  A210, A224).

### `@unifedev/claude-pages`

- `plugin.json` 0.6.40: the daemon bundle carries the pages-core change.

## 0.6.39 — 2026-12-01

The home and every page's shortcut are named "Unife Pages" and carry Unife's own mark. The home has no brand
link and reads nothing from its address. Claude Code: the plugin installs from its own marketplace,
`claude plugin install unife-pages --marketplace unifedev/unife-pages`. A daemon running from a plugin folder
that is no longer installed hands over to the installed one.

`@unifedev/claude-pages` 0.6.39; `@unifedev/pages-core` 0.6.19. The bb plugin `@unifedev/thread-pages` 1.14.14 is built
from the branch `bb-1.14` and gets nothing else from this release. No agent text changed
(unife-is-its-own-project).

### `@unifedev/pages-core`

- **The name and the mark.** Every shell's head and the home's manifest name the home "Unife Pages", the same on every
  host, and carry Unife's own mark (the tab icon, the 180 px apple-touch icon, 192, 512 and maskable 512); a session
  page's shortcut still takes its title. Tests: `test/serving/web-app.test.ts` (05 R2.14, R2.14a; 08 A210).
- **The built-in home has no brand link and reads nothing from its address:** the mark and the name are plain text,
  and there is no machine name and no "All machines" at any address. Its look is otherwise unchanged. Test:
  `test/agent/home.test.ts` (05 R-S12; 08 A224).

### `@unifedev/claude-pages`

- **Install route.** The public `unifedev/unife-pages` is its own marketplace, `unife`: the id is `unife-pages@unife`
  and the folder `~/.claude/plugins/cache/unife/unife-pages/<version>/`. Updates: `claude plugin marketplace update
  unife`, then `claude plugin update unife-pages@unife`.
- **A daemon whose plugin folder is no longer installed is handed over,** at an equal version too, by the first
  session from the installed folder of the same Claude Code config; never its own folder, another config's or a
  `--plugin-dir` build. `hello` carries the daemon's plugin root. A session or the CLI from a folder no longer
  installed starts a stopped daemon from the installed folder. Tests: `test/bridge/handover-installed.test.ts` (DESIGN
  §E Upgrade by install; hosts/claude).
