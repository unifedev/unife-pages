# Changelog

Derived from the private monorepo's CHANGELOG (`unifedev/unife` 026669f): the parts that
concern the Claude Code plugin and the server inlined into it. References to `reviews/`, `NOTES.md`, `DESIGN.md`
and branch names are to that monorepo. It begins at 0.6.39; each earlier release's notes are in its own tag
(`unife-pages--v<version>`).

## 0.6.41 — 2026-12-01

The home shows an agent's chat, its page, or both side by side, and opens the agent's page in a new tab. A group in
the home's list has no Open, and the home calls a workspace a project. The kernel's embed flushes a page's drafts
before it stops.

`@unifedev/claude-pages` 0.6.41; `@unifedev/pages-core` 0.6.21. The bb plugin `@unifedev/thread-pages` 1.14.16 from
the branch `bb-1.14` carries only a README fix; its home is unchanged. No agent text changed.

### `@unifedev/pages-core`

- **Chat, Page or Both.** While an agent is open, the home's top bar ends in Chat · Page, and Both (the chat and the
  page side by side) on a window 1280 px wide or wider, as icons alone under 900 px; the home keeps the choice for
  the next agent and after a reload, never in its address. Page and Both are unavailable ("No page yet") while the
  agent has no page, and are offered once it has one, without moving the view. While the agent waits on the reader, a
  line above its page says so. An id no host issues is not listed. Tests: `test/agent/home.test.ts` (05 R-S12; 08
  A224, A230).
- **Open the page in a new tab.** Beside the switch, a button opens the agent's page in a new tab
  (`pages.open { sessionId, newTab: true }`, sent in the press).
- **The home's calls while a page is shown.** While a page is shown and for 60 s after, the home keeps its own calls
  within 40 in any 60 s, and the open chat reads ahead of the list. Test: `test/agent/home.test.ts` (08 A203).
- **A group has no Open.** A group in the home's list offers its fold and its + and nothing else, and what the home
  shows names a workspace a project. The protocol is unchanged. Test: `test/agent/home.test.ts` (05 R-S12; 08 A224).
- **The embed's stop flushes drafts.** Stopping an embed of a `{ sessionId }` frame first has the frame flush its
  drafts, then closes its channel and empties it, after at most `draftFlushMs`. Test:
  `test/runtime/kernel/embed.test.ts` (02 R-K4, R4.54).

### `@unifedev/claude-pages`

- `plugin.json` 0.6.41: the daemon bundle carries the pages-core change.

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
