# Changelog

Derived from the private monorepo's CHANGELOG (`unifedev/unife` d99a905): the parts that
concern the Claude Code plugin and the server inlined into it. References to `reviews/`, `NOTES.md`, `DESIGN.md`
and branch names are to that monorepo.

## 0.6.38 — 2026-11-14

A thought is a step in the chat: the transcript carries a row of kind `thinking`, and the built-in home draws it as
a step (unife-thinking-is-a-step-in-the-chat).

`@unifedev/claude-pages` 0.6.38; `@unifedev/pages-core` 0.6.18. No agent text changed: the agents' guide does not name
the `thinking` row yet. The bb plugin `@unifedev/thread-pages` stays 1.14.13 and gets nothing from this release. The
home's phone layout and Safari's handling of the new tab are still not tried on a phone.

### Added

- **Claude Code hands its thoughts to the page.** The plugin keeps one row per thought, from its first piece to its
  block or its turn's end, timed from its model call's start; it sends a block's pieces before its row, and every row
  on one ordered chain. Its background starts ask for `showThinkingSummaries`, so a thought's summary reaches the row.
  Tests: `test/mod/mod.test.ts`, `test/daemon/control.test.ts`, `test/daemon/start-argv.test.ts`
  (unife-thinking-is-a-step-in-the-chat; 06 R-P5, R-P8).

### Fixed

- **On Claude Code, a session's `turnEndedAtMs` moves only when a turn ends,** no longer at a bridge's hello
  (unife-thinking-is-a-step-in-the-chat; 03 R5.11b).

## 0.6.37 — 2026-11-14

The built-in home is a list of agents by workspace and, beside it, New agent or one agent's chat, and a page can open
another page in a new tab with `pages.open { newTab: true }` (unife-home-is-a-chat-list-and-a-chat).

`@unifedev/claude-pages` 0.6.37; `@unifedev/pages-core` 0.6.17. No agent text changed: the agents' guide does not name
`newTab` yet. The bb plugin `@unifedev/thread-pages` stays 1.14.13 and gets nothing from this release, until a page
learns which workspaces have a page to open. The home's phone layout and Safari's handling of the new tab are not yet
tried on a phone.

## 0.6.36 — 2026-11-14

On Claude Code, a question answered from a page closes its wait
(unife-claude-a-questions-wait-stays-open-after-the-page-answers), a request to run something can be answered from a
page again (unife-claude-a-request-to-run-never-reaches-the-page), and a folder that comes back after the daemon
started is listed again (saved-workspace-link-is-not-found-after-a-stop-and-wake).

`@unifedev/claude-pages` 0.6.36; `@unifedev/pages-core` stays 0.6.16. No agent text changed. The bb plugin
`@unifedev/thread-pages` stays 1.14.13 and gets nothing from this release.

### Fixed

- **Claude Code: a question or a request answered while the Unife program was down no longer stays on the page.**
  If the program crashed, was restarted (every update restarts it) or froze past 30 s while an agent waited, the
  answer given in the terminal never reached it: after it came back, the page still offered the answered question or
  request ("Decided.", and nothing happened) and hid that session's later cards. A program that starts now closes the
  waits the last one left open, whether the session comes back or not, and a hold whose program stopped answering
  deletes its wait at once, leaving the terminal to answer. No command, flag or file changes. Tests:
  `packages/claude-pages/test/daemon/control.test.ts` and `test/mod/mod.test.ts`, "holds"
  (unife-claude-a-request-to-run-never-reaches-the-page, unife-claude-a-questions-wait-stays-open-after-the-page-answers).
- **Claude Code: a request to run something can be answered from a page again.** The mod raced the page against
  `classic.PermissionRequest`'s `next(e)` as if that were the terminal's dialog. It is the settings hooks beneath,
  which settle at once (no decision with none configured) while the dialog draws beside the hook, so the wait closed
  5 to 16 ms after it opened and Allow once, Allow for this agent and Deny never reached the session; only the
  terminal asked (measured on Claude Code 2.1.321 and 2.1.325). A hook beneath that decides is still returned at once;
  otherwise the request now waits for the page's answer, which closes the terminal's dialog, until the terminal
  answers it (the call ends) or the turn is stopped. A question's or a plan's own PermissionRequest opens no approval
  (a hook's allow does not dismiss those dialogs); a request whose input keys come in another order is still
  matched to its call, and one matched to no call (a settings hook beneath rewrote it) is left to the terminal. No command, flag or file changes. Test: `packages/claude-pages/test/mod/mod.test.ts`, "holds"
  (unife-claude-a-request-to-run-never-reaches-the-page).
- **Claude Code: a question answered from a page, or cancelled in the terminal, is no longer left waiting.** The
  mod closed a question's wait only when the terminal answered it. Answered from a page, the wait stayed open: the
  page's card stayed on "Answered." and the agent's reply did not show until a reload, a reload offered the question
  again (pressing it: "The request conflicts with the current state."), the session was still "waiting for you", and
  a later question stood hidden behind the stale one. Escape in the terminal left one open the same way. The wait now
  closes however the hold ends: the page's answer, the terminal's, or the abort (Claude Code 2.1.325). No command, flag
  or file changes. Test: `packages/claude-pages/test/mod/mod.test.ts`, "holds"
  (unife-claude-a-questions-wait-stays-open-after-the-page-answers).
- **Claude Code: a folder that comes back after the daemon started is listed again, so its saved address opens.**
  Which known folders are listed was settled once, when the daemon started. A folder that was away at that moment (a
  disk mounted later; a host that restores the daemon's state and puts the folders back afterwards, as a cloud
  computer does when it wakes) stayed unlisted until the next restart or until it was opened again: its saved
  `/page?workspace=<id>` answered "Not found", `workspaces.list` left it out, and a start there was `not_found`,
  although `opened-folders.json` still held it. A known folder that is away, a session's or one opened with
  `unife-pages open --workspace`, is now looked for again each time the folders are listed or an unlisted one is asked
  for: back at its path it is listed under the same id. An opened folder back as a symlink still is not; and one
  that is a file at a start is no longer listed (it had a row in `workspaces.list` and no page). No command, flag or
  file changes. Test: `packages/claude-pages/test/daemon/folder-back.test.ts`
  (saved-workspace-link-is-not-found-after-a-stop-and-wake).

## 0.6.35 — 2026-11-11

The built-in home is the machine's home, in the Syns brand and look (unife-home-in-the-syns-look), with its New agent
status line fixed (unife-home-start-status-never-shown), and on Claude Code a start that `claude --bg` refuses tells
the page why (unife-refused-start-reason-reaches-the-page, unife-claude-bypass-start-without-disclaimer-generic-error).

`@unifedev/pages-core` 0.6.16, `@unifedev/claude-pages` 0.6.35. No agent text changed. The bb plugin
`@unifedev/thread-pages` stays 1.14.13 and does not carry pages-core 0.6.16 yet.

### Changed

- **The built-in home is the machine's home, with the Syns mark, name and look.** `/home` opens on one overview in
  the look of the Syns workspace, light and dark: a top bar with the Syns mark and name (a link to
  `https://syns.dev/`, opened as any external link from a page, through the host's confirmation) and Search agents
  (⌘K / Ctrl K); then **Waiting on you**, **Agents, by workspace**, **New agent**, **Unsent drafts** and **Page
  permissions**. It replaces the sidebar, the New-session view, the phone's Recent list and drawer, and the separate
  Unsent drafts and Page permissions views. Agents stand in one group per workspace, with Open
  (`pages.open { workspaceId, newSession: true }`; where the host offers no page for that workspace, a snackbar says
  so and that group stops offering Open until the next load). A waiting agent is answered from its card where the
  home can answer it (`sessions.respond`: options, free text, or the decisions the host offers, each through the
  host's confirmation as before); every other card, a sub-agent's included, says where to answer it, with Open in host
  where the host has it and Open. An agent opens in the home's agent view, on its page or its chat. Page permissions
  show, per pair, when it was granted, when it last answered and how many answers. Under 720 px the home is one
  column. The list is drawn again only when what it shows changes, keeping the reader's place and focus (in WebKit a
  redraw no longer throws the reader to the top). Nothing the home did is dropped: no capability, route, command,
  storage key or agent-facing text changed, and the stored state of the previous home loads (its `new`, `drafts` and
  `permissions` views open the overview). The words read agent where they read session. The brand is the same for
  every reader, whether or not they use Syns. On Claude Code, Open on a folder with no page of its own opens the
  host's "not written yet" document. Tests: `packages/pages-core/test/agent/home.test.ts` (unife-home-in-the-syns-look).

### Fixed

- **The built-in home's New agent shows its status line on every start.** Each redraw made a new status line while
  the composer kept writing into the first, detached one, so a start the home held or refused showed nothing, not even
  "Confirm in the dialog to start it…", and the text just stayed in the field. The composer and its status line are now
  made together, so the line shows on the first start and on every later one, also after a return from an agent view.
  Test: `packages/pages-core/test/agent/home.test.ts` (unife-home-start-status-never-shown).
- **Claude Code: a start that `claude --bg` refuses tells the page why.** A background start that ended without a
  session id answered every page `handler_error`, "Could not execute the page action.", and what the process printed
  went to the daemon's log only: a bypass mode whose disclaimer was never accepted, or a `claude` wrapper's own
  sentence (no sign-in, a limit on agents). A start whose process fails by itself (an exit code other than 0) with
  no session id now answers `unavailable` with the new reason `start_refused`, and its message is what the process
  printed, as one line, cut at 512 characters: the terminal sequences Node's `stripVTControlCharacters` knows
  (colour, cursor, hyperlink) are removed and every other control character becomes a space, so the body of a
  device-control, application or privacy string (ESC P, ESC _, ESC ^) stays as text with only its ESC gone; where it
  printed nothing the message is "The agent did not start and gave no reason." Nothing is started and a new-session
  page stays new, as before; the log keeps a line with the exit code and the text. No refusal's wording is recognised, so
  whatever the process says reaches the page as said. An untrusted folder still answers `untrusted_workspace`; a
  start the daemon had to stop after 20 s, and one that exited 0 naming no session, still answer `handler_error`.
  Tests: `packages/claude-pages/test/daemon/start-refused.test.ts`,
  `packages/pages-core/test/domain/provider-reasons.test.ts`
  (unife-refused-start-reason-reaches-the-page, unife-claude-bypass-start-without-disclaimer-generic-error).

## 0.6.34 — 2026-11-10

Two fixes for `@unifedev/claude-pages` (unife-claude-default-permission-mode-from-settings, unife-B-0085), with the
`@unifedev/pages-core` change that names the default mode in a page's start confirmation, and parse5 8.1.1
(entities 9.0.0) in pages-core and the Claude Code daemon bundle, with no change in behaviour (unife-parse5-8-1).

`@unifedev/pages-core` 0.6.15, `@unifedev/claude-pages` 0.6.34. No agent text changed. The bb plugin
`@unifedev/thread-pages` stays 1.14.13 and does not carry pages-core 0.6.15 yet.

### Fixed

- **Claude Code: a start that names no permission mode runs the person's own `permissions.defaultMode`.** 0.6.33 made
  such a start pass the provider row's listed default, which was always `default`, so a page or home start overrode
  the `permissions.defaultMode` in `~/.claude/settings.json` (a computer set to `bypassPermissions` got `default`).
  The row's default mode is now that setting, read from the same user settings file as the `model` (`$CLAUDE_CONFIG_DIR/settings.json`,
  else `~/.claude/settings.json`, on every call) where it is one of the listed modes, else `default`. `bypassPermissions`
  counts only where that file has also accepted it (`skipDangerousModePermissionPrompt: true`) and
  `permissions.disableBypassPermissionsMode` is not `"disable"`; otherwise the start would fail or run another mode
  than the dialog names, so it runs `default`. The start passes it as `--permission-mode=<id>`, and the home's picker
  preselects it. Project and managed settings are not read.
  Test: `packages/claude-pages/test/daemon/default-permission-mode.test.ts`.
- **A page's `sessions.start` confirmation names the permission mode the session runs in when the call names none.**
  It named a mode only when the call passed one, so a reader approving a modeless start never saw the posture it would
  run in. It now names the provider's listed default the same way (`…, permission mode “Bypass permissions”
  (bypassPermissions), environment …`); a provider that lists no modes, or a host without `providers.list`, reads
  as before. The bb plugin does not carry it yet. Test: `packages/pages-core/test/serving/start-settings.test.ts`.
- **Claude Code: a session whose folder was deleted no longer fails every page's session list.** Such a session (a
  background session `claude agents` still lists, or one in the registry) was reported with an empty `workspaceId`,
  and the page server refused the whole `sessions.snapshot` (`invalid_result`), so the home and every page's agent
  switcher listed nothing. It now has the id of its folder as recorded (a folder still there keeps the id it had); a
  registry an earlier release left with an empty id heals at the daemon's start. The gone folder is not listed by
  `workspaces.list` and nothing starts there, as before. A session with no folder at all is left out of the list.
  Test: `packages/claude-pages/test/daemon/gone-folder.test.ts`.

## 1.14.13 (bb plugin) — 2026-11-10

The bb plugin's release of the 0.6.33 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.14.13`): it carries pages-core 0.6.14 (a page's
`sessions.start` checks and names the reasoning level and names the permission mode; Back and Forward between a
document's fragment steps move it in place), and a contributor that starts after Thread Pages mounts reaches fresh
threads' instruction at once (unife-bb-contributor-cold-start).

## 0.6.33 — 2026-11-10

Four fixes for `@unifedev/claude-pages` (unife-claude-home-start-folder-realpath,
unife-claude-start-without-mode-runs-unlisted-default, unife-claude-default-model-from-settings,
unife-daemon-stop-returns-before-exit), one for
the bb plugin `@unifedev/thread-pages` (unife-bb-contributor-cold-start), three for `@unifedev/pages-core`
(unife-sessions-start-reasoning-level-unchecked, unife-sessions-start-dialog-omits-permission-mode,
unife-shell-back-after-reload), and one to the test and release tooling (unife-instruction-check-spec-source).

`@unifedev/pages-core` 0.6.14, `@unifedev/claude-pages` 0.6.33, the bb plugin `@unifedev/thread-pages` 1.14.13. No
agent text changed.

### Fixed

- **A page's `sessions.start` confirmation names the permission mode it starts the session with.** A page could pass
  `permissionMode` (for example `bypassPermissions`) and the reader approved the start without being told the posture
  it grants. The confirmation now names it as a running session's permission-mode challenge does: its display name
  with the id where they differ (`…, reasoning high, permission mode “Bypass permissions” (bypassPermissions),
  environment …`), else the quoted id, also on a host without `providers.list`. A start that names no mode reads as
  before. Test: `packages/pages-core/test/serving/start-settings.test.ts`.
- **A page's `sessions.start` with a reasoning level the provider does not list is refused.** `sessions.start`
  checked `model` and `permissionMode` against `providers.list` but passed `reasoningLevel` to the host unchecked, and
  its confirmation did not name it; on Claude Code an unlisted value reached `claude --bg` as `--effort`. The level
  must now be one the chosen model lists (the default model's when the call names none), else one of the provider's;
  anything else, or any level from a provider that lists none, is `invalid_params` before any dialog, as an unlisted
  `model` is. The confirmation names the level (`…, model X, reasoning high, environment …`). A host without
  `providers.list` passes it on as before. Test: `packages/pages-core/test/serving/start-settings.test.ts`.
- **Back and Forward between a document's fragment steps move it in place, and a link's step survives a reload.**
  A step made by a `#…` link (a script's click on such a link too) now survives a reload, a new version and another
  document, and Back or Forward between the steps the shown document made since it loaded moves it in place instead of
  loading it again. The shell adds the step's history entry first and the kernel moves on the shell's
  `thread-page:move-fragment` answer (by itself after 500 ms with an older shell), so `location.hash` read right after
  a link's `click()` is still the old one. A document's own `location` fragment change is a step only while that
  document stays loaded: after a reload, a new version or another document, Back does not return to it (spec 01
  R1.12f, 08 A144c). Tests: `packages/pages-core/test/browser/history.mjs`,
  `packages/pages-core/test/runtime/shell/install.test.ts`, `packages/pages-core/test/runtime/kernel/anchors.test.ts`.
- **Claude Code: a Start on a listed folder replaced by a symlink starts nothing.** `sessions.start` (the home's
  Start, any page's start) ran `claude --bg` in the folder stored for the workspace without checking it was still that
  folder, so one replaced by a symlink while the daemon ran started an agent in the link's target. It now applies the
  check the new-session page applies (its realpath is still the stored path and it is a directory), through one
  helper, before anything spawns: a folder replaced by a symlink, removed or made a file answers `not_found`, reason
  `workspace`. Test: `packages/claude-pages/test/daemon/start-folder.test.ts`.
- **Claude Code: a start that names no permission mode runs the mode `providers.list` calls the default.** A
  `sessions.start` without `permissionMode` (a page's start, the new-session page's first message without
  `settings.permissionMode`) passed no `--permission-mode`, and Claude Code ran the `--bg` session in the person's own
  default mode (`auto` on a fresh config), not the listed `default`. The start now passes the provider row's default
  mode, `--permission-mode=default`; a start that names a mode is unchanged. Test:
  `packages/claude-pages/test/daemon/start-argv.test.ts`.
- **Claude Code: a start that names no model runs the person's own default model, and the list and the confirmation
  name it.** `providers.list` named a fixed `sonnet` as the default model while a `sessions.start` without `model` (a
  page's start, the new-session page's first message without `settings.model`) passed no `--model`, so Claude Code ran
  the person's own model and the confirmation named another. The default model is now the `model` in Claude Code's
  user settings (`$CLAUDE_CONFIG_DIR/settings.json`, else `~/.claude/settings.json`), read on every call: that row
  where the list has it, else one more row as written (`opus[1m]`, a full id). A start that names no model passes it
  as `--model=<id>`, and the confirmation and the home's picker name it. With no usable setting the list's default is
  one more row, `default` (Claude Code's own default): the start passes `--model=default` and the confirmation says
  "model default" (a `model: "default"` setting with no flag would fail the session). A start that names a model is unchanged. Tests:
  `packages/claude-pages/test/daemon/default-model.test.ts`, `packages/claude-pages/test/daemon/start-argv.test.ts`.
- **Claude Code: `unife-pages daemon stop` returns once the daemon has exited.** It returned as soon as the daemon
  accepted the stop, and the daemon exited later (5 s or more while a contributor was slow to end). So `daemon stop`
  then `daemon start`, as the README says to run after a `settings.json` change, could reach the old daemon (`start`
  reported it, exit 0, and the old settings stayed in force) or find its lock still held and fail `no daemon running`.
  `daemon stop` now waits for the daemon's process to exit and prints `daemon stopped` (before: `daemon stopping`);
  one still there after 30 s prints `daemon pid N is still stopping`, exit 1, and a refused stop
  `daemon stop refused (<status>)`, exit 1. No daemon running: `no daemon running`, exit 0, as before. It works against
  a daemon already running. Tests: `packages/claude-pages/test/daemon/stop.test.ts`,
  `packages/claude-pages/test/cli/daemon-stop.test.ts`.

### Tests

- **The instruction check and the fixtures read the protocol from where it lives now.**
  `packages/pages-core/scripts/check-instruction-spec.mjs` with no argument read spec 04 from a retired repository
  and failed `repository not found` whatever the code held; it now reads it from the protocol's current tree, and with
  no folder named and `PAGES_FIXTURES` unset the fixtures are read from that tree's placed copy, so `pnpm check` passes
  with the tree placed and no variable; with none placed, the error names the folder and the command that places it.
  Nothing a page or a reader sees changes. Tests: `packages/pages-core/test/agent/instruction-spec.test.ts`,
  `packages/pages-core/test/fixtures-dir.test.ts`.

## 0.6.32 — 2026-11-09

Fixes for `@unifedev/claude-pages` 0.6.32 (unife-claude-session-titles, unife-claude-slash-first-message-lost,
unife-claude-bg-env-from-service-starter, unife-open-empty-origin, unife-claude-resume-stopped-agent-on-send). No agent
text changed. pages-core stays 0.6.13 and the bb plugin `@unifedev/thread-pages` 1.14.12.

### Fixed

- **Claude Code: a session's title is the name Claude Code gives it, followed.** The daemon took a session's title
  from `claude agents` only while its entry had none, so the first name it read stayed: a session started from a page
  with no title, which Claude Code lists by its short id until it has a conversation, kept that id as its title, and a
  `/rename` never reached the pages. Now the title follows the `name` `claude agents` lists at each read; a session it
  does not list, or lists with no name, keeps its last title, and a rename does not move the session up the list. A
  registry already holding an id as a title is corrected at the next read. Test:
  `packages/claude-pages/test/daemon/session-title.test.ts`.
- **Claude Code: a first message beginning with `/` is refused before anything starts.** From a new-session page (or
  `sessions.start`), a first message whose text begins with `/` after leading whitespace answered `started`; one agent
  started, then Claude Code refused the text (its submit check takes no slash command as the user's words), and the
  reader was left with an empty agent and their text gone. Now such a start answers `unavailable` with reason
  `not_submitted`, as a reply to a running session does: nothing starts and the page stays a new-session page. Test: `packages/claude-pages/test/daemon/new-session.test.ts`.
- **Claude Code: a session started from a page is not taken for a bb thread's.** A `claude --bg` session gets the
  environment of whoever started Claude Code's background service, not of its own call. With the service started from
  a bb thread, a session started from a page carried that thread's `BB_THREAD_ID`: it was marked as running inside bb,
  got no page instruction, and `unife-pages init` named a thread it was not in. Each start's own settings now set
  `BB_THREAD_ID` empty, which the session reads as unset. Test: `packages/claude-pages/test/daemon/start-argv.test.ts`.
- **Claude Code: `unife-pages open --origin ''` is refused as an undeclared origin.** The CLI dropped an empty
  `--origin`, so `open --print --session <id> --origin ''` and `open --workspace <folder> --address --print --origin ''`
  (a launcher whose origin variable is unset) exited 0 and printed a loopback link a remote reader cannot open. Now a
  given `--origin` always reaches the daemon, which refuses `''` as any origin `settings.json` does not declare: exit 1,
  nothing on stdout, `origin not declared` on stderr. No `--origin` still gives the loopback link; `--origin` with no
  value is still the usage text, exit 1. Test: `packages/claude-pages/test/cli/cli.test.ts`.
- **Claude Code: a reply to a stopped background agent makes it run.** A reply to a background session that was
  stopped (by `claude stop`, by Claude Code after an hour idle, or by a machine's sleep or restart) answered `queued`
  and waited for someone to `claude attach` it, so it was never answered. Now the daemon also resumes such a session,
  under the same id, and the reply is delivered as its next message. One resume at a time per session, and only of a
  session `claude agents` lists with no process, so a running session is never copied; a resume that fails is said on
  the session's activity and in the log, and the reply stays queued. Test:
  `packages/claude-pages/test/daemon/resume.test.ts`.

## 1.14.12 (bb plugin) — 2026-11-09

The bb plugin's release of the 0.6.31 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.14.12`): it carries pages-core 0.6.13, whose
`reinject()` reads the contributors again first, so the instruction placed after a settings change holds the
contributors bb lists now rather than those of the 10 s cache. Its pages work as in 1.14.11.

## 0.6.31 — 2026-11-09

On Claude Code, `unife-pages open --address` gives a machine's operator a page's own address with no sign-in minted
(unife-workspace-address-without-signin), and a contributor's instruction fragment reaches the next session at once
after a page-server start (B-0094).

`@unifedev/pages-core` 0.6.13, `@unifedev/claude-pages` 0.6.31, the bb plugin `@unifedev/thread-pages` 1.14.12. No
agent text changed.

### Added

- **Claude Code: `unife-pages open … --address`** (unife-workspace-address-without-signin). With any form of `open`
  (`--workspace [<folder>]`, `--session <id>`, the home, `--origin`), it opens or prints the page's plain address,
  `<origin>/page?workspace=<id>`, `/page?session=<id>` or `/home`, instead of a sign-in link. The folder is added and
  the origin checked as without it, with the same refusals and the same person-only guard, but nothing is minted: a
  link printed earlier stays valid and no reader session is added. A reader without a cookie meets the sign-in page.
  Without `--print` the browser is opened at the address and the CLI says `opened in your browser`. The daemon answers
  it on a control route of its own, `POST /v1/address`, so a daemon of an earlier release still running answers
  `open refused (404)` instead of minting; `unife-pages daemon stop` lets the new one start.
- **`unife-pages open --workspace <folder> --address --print --origin <declared origin>` is a stable interface,**
  beside the sign-in form: its arguments and its one line, the folder's page address (`<id>` an opaque workspace id).
  Changing either is a breaking change, named here. Tests: `packages/claude-pages/test/cli/open-address.test.ts`,
  `test/cli/cli.test.ts`.

### Fixed

- **Claude Code: a contributor's instruction fragment reaches the next session at once** (B-0094). After a daemon
  start the instruction was placed before the declared contributors registered, and the core read its contributors
  again only when a page call or `unife-pages status` asked, so the first sessions after every start or upgrade got the
  standing instruction without any fragment. Now every change of the daemon's contributor registry (a registration, an
  unregistration, a mod's session gone, a declared process stopped for good, an endpoint cleared) calls
  `PagesServer.reinject()`, which reads the contributors again whatever the 10 s cache's age; a registration is
  answered once the new instruction is placed, and running sessions hear `instruction.changed` as before. On bb,
  `reinject()` after a settings change now reads the contributors again too. Tests:
  `packages/claude-pages/test/daemon/contributor-instruction.test.ts`, `packages/pages-core/test/serving/mount.test.ts`,
  `test/serving/contributed.test.ts`.

### Changed

- **Claude Code: `unife-pages open --session` and `--origin` need a value.** One missing, or followed by another flag
  (`open --session --print`), is now the usage text, exit 1, and nothing is minted; before, it minted a link to `/home`
  or to `/page?session=--print`. `--address=<x>` is the usage text too, as `--workspace=<x>` is.

## 0.6.30 — 2026-11-09

A patch for `@unifedev/claude-pages` 0.6.30 (B-0262): no behaviour changed, no agent text changed. pages-core stays
0.6.12 and the bb plugin `@unifedev/thread-pages` 1.14.11.

### Added

- **Claude Code: `unife-pages open [--print] --session <id> --origin <declared origin>` is a stable interface.** A
  launcher may run it and read the one line it prints, the sign-in link; changing its arguments or that output is a
  breaking change, named here. A test runs the built CLI that way and pins the line, the link's redirect to the
  session's page under the declared origin's `Host`, `421 misdirected` with no cookie under a rewritten `Host`, and an
  undeclared origin's exit 1 with the reason on stderr. Test: `packages/claude-pages/test/cli/cli.test.ts`.
- **The claude-pages README says how to run the daemon behind a gateway or tunnel:** declare the origin in
  `remoteOrigins` (and `publicOrigin` for `init`'s URL), and forward the browser's `Host` unchanged
  (nginx: `proxy_set_header Host $http_host;`), or the daemon answers `421 misdirected`. TESTING.md says the same.

## 1.14.11 (bb plugin) — 2026-11-08

The bb plugin's release of the 0.6.29 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.14.11`): it carries pages-core 0.6.12, whose only
change is the wording of two reasons bb never gives, so its pages work as in 1.14.10.

## 0.6.29 — 2026-11-08

Claude Code now offers the new-session page: every folder the page server lists has a page before its agent starts,
and the reader's first message from it starts that agent (unife-claude-new-session-page). `unife-pages open
--workspace [<folder>]` lands on the new-session page of a folder no agent has run in yet. A session the page server
starts no longer takes its first prompt from `claude`'s command line, so a prompt that looks like an option stays
text, and a page reply that begins with `/` is answered as not sent instead of being pushed again at every idle.

`@unifedev/pages-core` 0.6.12, `@unifedev/claude-pages` 0.6.29, the bb plugin `@unifedev/thread-pages` 1.14.11. No
agent text changed.

### Added

- **Claude Code: the new-session page.** `workspaces.newSession` offers `page?workspace=<id>` for every listed folder
  whose on-disk path is still the one stored. The reader's first message from it starts `claude --bg` there, and the
  page becomes that session's. Tests: `packages/claude-pages/test/daemon/new-session.test.ts`,
  `test/daemon/first-delivery.test.ts`.
- **Claude Code: `unife-pages open --workspace [<folder>]`,** for the person's own terminal. It opens or prints the
  sign-in link to the new-session page of `<folder>` (default: the current one), which the page server lists from
  then on, kept in `opened-folders.json`. A folder that is missing, not a folder or unreadable is refused, naming it,
  and no link is minted. `--workspace` with `--session` is the usage text. A folder's identity is its form on disk, so
  one name typed in another letter case or Unicode form is one workspace. Tests:
  `packages/claude-pages/test/cli/open-workspace.test.ts`, `test/cli/open-workspace-forms.test.ts`.
- **pages-core words two provider reasons for the page:** `untrusted_workspace` ("This folder is not trusted yet:
  open it once in the agent's own app and accept, then send again.") and `not_submitted` ("The agent did not take
  this message, so it was not sent."). Test: `packages/pages-core/test/domain/provider-reasons.test.ts`.

### Fixed

- **Claude Code: a start prompt is no longer read as `claude` options**
  (unife-claude-start-prompt-read-as-flags). `sessions.start` (the new-session page, the home's Start, any page's
  `sessions.start`) passed the prompt to `claude --bg` as its last argument, so a prompt such as
  `--permission-mode=bypassPermissions` changed how the session ran. The start now runs `claude --bg` with no prompt
  argument and delivers the text as the session's first queued message, the way every page reply arrives. Settings go
  as one `--flag=value` token each, only those the provider lists, and the page server's own values in one inline
  `--settings` token with a one-time value it accepts once, from the session the start matched. Tests:
  `packages/claude-pages/test/daemon/start-argv.test.ts`, `test/bridge/start-value.test.ts`,
  `test/mod/start-value.test.ts`.
- **Claude Code: a page reply that begins with `/` is no longer pushed again at every idle**
  (unife-claude-slash-reply-redelivered). Claude Code refuses such a text as a user prompt; the plugin took the
  refusal as "not taken yet", so the answer was offered again at every idle and the page stayed at `queued`. It now
  acks the refusal as a failed delivery, never pushed again, and a page call still waiting answers `unavailable` with
  reason `not_submitted`.

## 1.14.10 (bb plugin) — 2026-11-08

The bb plugin's release of the 0.6.28 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.14.10`): it carries pages-core 0.6.11. bb offers no
new-session page, so its pages work as in 1.14.9, and `context.get` also answers `newSession: false`.

## 0.6.28 — 2026-11-08

A page can now exist before its agent: on the reference server, `/page?workspace=<id>` opens the page of the agent
that workspace would start next, and the reader's first message from it starts that agent and makes the page its own,
with no reload (B-0259). Only pages-core's reference server offers it in this release; bb and Claude Code carry the
new pages-core with no new-session page, so their pages work as before. There is no 0.6.27.

`@unifedev/pages-core` 0.6.11, `@unifedev/claude-pages` 0.6.28, the bb plugin `@unifedev/thread-pages` 1.14.10. No
agent text changed.

### Added

- **The new-session page, in pages-core.** `GET page?workspace=<id>`, for a workspace the provider lists and offers,
  serves the shell around the operator's seed (`{title}` set to the workspace's name), or the host's "Not written
  yet" document, with the kernel and the plugins' page scripts. Opening it creates nothing: no session, file, `kv`
  key or grant. Until the first message, `context.get` answers `session: null`, `newSession: true` and
  `workspace: { id, name }`, `session.activity` answers state `new` with no history, `storage.*` works and is held in
  the open page (a reload before the first message drops it), and drafts belong to that tab. The first reply or form
  answer the reader sends from the page with their own click or keypress starts one agent in the workspace, with no
  dialog: the served seed and the held storage are written into its page, the reply answers
  `{ delivery: "started", sessionId }`, the address becomes `page?session=<id>` without a reload, and the kernel
  fires `thread-page:session`. A send with no reader gesture, a file upload or Attach, and the calls that need a
  session answer `unavailable` with reason `not_started` and start nothing. Tests:
  `packages/pages-core/test/serving/new-session.test.ts`, `test/runtime/shell/new-session.test.ts`,
  `test/runtime/kernel/new-session.test.ts`; fixture 16.
- **`pages.open { workspaceId, newSession: true }`, in pages-core,** and a link to `page?workspace=<id>` open a fresh
  new-session page in place. A workspace the reader cannot see is `not_found`; one that offers no new-session page,
  as on every bb and Claude Code workspace, `unavailable`.
- **`newSession` on `context.get`, in pages-core:** `false` on every agent's page.
- **`workspaces.newSession?(id)`, an optional pages-core provider member:** the folder and machine a new session in
  that workspace would work in, or null where it offers no new-session page. The start itself is `sessions.start`.

## 1.14.9 (bb plugin) — 2026-10-30

The bb plugin's release of the 0.6.26 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.14.9`): the page server stops waiting on a host call
after 30 seconds (90 for a file upload), and the home recovers on its own from a call that never answers, both from
pages-core.

## 0.6.26 — 2026-10-30

When the host never answers a call, the page server now stops waiting after 30 seconds, tells the page the host did
not answer, and frees the call's place, so a page or the home keeps working instead of being refused everything after
eight such calls (B-0232); file uploads get the same after 90 seconds (B-0238). The home also recovers on its own when
one of its reads never comes back (B-0228). All three are in pages-core, so both hosts carry them.

`@unifedev/pages-core` 0.6.9, `@unifedev/claude-pages` 0.6.26, the bb plugin `@unifedev/thread-pages` 1.14.9.

### Fixed

- **A host call that never answers no longer uses up a page's calls.** The page server waited for the host as long as
  it took, and each call still waiting held one of the eight a page may have in flight. After eight that never came
  back, every call from that page was refused as rate limited, sends included, until the host gave up on those calls
  (bb does after 75 seconds) or the server restarted; for the home those eight are shared by every home tab on every
  device, so a reload did not help. Now the server stops waiting after 30 seconds, answers `unavailable` with reason
  `timeout` ("The host did not answer within 30 seconds"), and the call's place is free again at once. A send or
  another write may still go through later: a form answer or a confirmed action tried again is not done a second
  time, and once the host answers, the retry gets that answer. A call that was still waiting for an earlier step when
  it was answered does nothing more. The folder picker and voice transcription are not cut off, and calls to other
  plugins keep their own 30-second limit. Test: `packages/pages-core/test/serving/bridge-timeout.test.ts`.
- **A file upload the host never takes no longer uses up a page's calls.** A form's file upload and a file attached to
  a prompt waited for the host as long as it took, in one of the page's eight places. Now the server stops waiting 90
  seconds after the upload took its place, and the form shows "The host did not answer within 90 seconds". 90 seconds
  is above the 75 seconds after which bb itself gives up on a host call, and a 24 MiB file took under a second on bb
  on the same machine, so no host call that would succeed is cut on its own. An attachment the host takes after that
  is not added to the prompt; an upload that lands late stays in the page's `uploads/` folder, named by no answer.
  Test: `packages/pages-core/test/serving/file-timeout.test.ts`.
- **A host call that never answers no longer freezes the home.** The home waited for every read as long as the host
  took. A read that never came back kept an older session reopened after a reload from ever refreshing, stopped the
  session list or the open chat from updating, and four of them stopped every call the home makes, sends included,
  until the tab was reloaded. Now a read that has no answer after 60 seconds fails in the home itself (the server's
  30-second answer above usually comes first; this covers an answer lost on the way back), and the home tries again
  as it would after any failed read. Sending, answering, stopping and the other actions still wait for the server.
  If the home cannot read your saved view settings when it starts, it no longer saves its defaults over them.
  Test: `packages/pages-core/test/agent/home.test.ts`.

## 0.6.25 — 2026-10-30

On Claude Code under LXCFS (LXD, Incus, some Kubernetes nodes), the page server now says in its log why it drops its
notes of the processes it pushed answers to, where 0.6.24 dropped them without a word (B-0257).
`@unifedev/claude-pages` 0.6.25; `@unifedev/pages-core` stays 0.6.8 and the bb plugin `@unifedev/thread-pages`
1.14.8: neither changes.

### Fixed

- **Claude Code: the page server says why it drops its notes where a container fakes the uptime.** When it
  restarts, the page server checks that each Claude Code an answer went to is still the process it was. Where a
  container reports its own age as the uptime instead of the machine's (LXCFS), 0.6.24 read the processes as
  starting after now and dropped their notes without a word. It still drops them, since it cannot tell there which
  process is which, and now says so in its log, naming the uptime. A start time on Linux that is not a plain number
  now falls back to `ps` instead of reading as "started at boot". The log line for a check that cannot run now begins
  `could not tell when`, not `ps could not check`; on macOS only that wording changes (B-0257). Tests:
  `packages/claude-pages/test/daemon/control.test.ts`.

## 0.6.24 — 2026-10-30

On Claude Code, a page answer you stopped with Esc in one terminal now runs in the other terminal you opened the
conversation in, at once, instead of waiting until the first terminal closes (B-0250, a regression in 0.6.22). Two
narrower cases of one conversation open in two terminals are fixed with it (B-0252, B-0253). On Linux, the page
server's check of the processes it pushed answers to now also works in Alpine and Debian slim containers, and its
log says when it cannot check (B-0254, B-0256).
`@unifedev/claude-pages` 0.6.24; `@unifedev/pages-core` stays 0.6.8 and the bb plugin `@unifedev/thread-pages`
1.14.8: neither changes.

### Fixed

- **Claude Code: an answer stopped in one terminal runs in the other at once.** You answered on the page while
  Claude Code was busy in one terminal, pressed Esc there (so the answer did not run), typed `/clear`, and opened
  the conversation in a second terminal. Since 0.6.22 the page server kept the answer from the second terminal for
  as long as the first stayed open, and the page read queued. A terminal now tells the page server which answers it
  still has for a conversation it left (`/clear`, `/resume`, `/branch`) or lost to another terminal: when it leaves,
  and again each time Claude Code drops one. The rest go to the terminal that has the page. A terminal can only let
  go of answers sent to its own Claude Code. Tests: `packages/claude-pages/test/mod/mod.test.ts`,
  `test/daemon/control.test.ts`.
- **Claude Code: an answer with a model or effort change goes where the page is.** When another terminal took the
  page while such an answer was still waiting its turn in the first terminal, the first terminal ran it there, model
  change included, not where your page was. It now goes to the terminal with the page. One whose `/model` had
  already started still finishes in the first terminal, once (B-0252). Tests: `packages/claude-pages/test/mod/mod.test.ts`.
- **Claude Code: a terminal that lost its page confirms its answers across a page-server restart.** A terminal
  that lost its page ran an answer it already had. If its "this answer ran" message failed once, for example because the page server
  restarted (each plugin upgrade restarts it), nothing sent the message again. When that terminal then closed, the
  answer ran a second time in the other terminal. The first terminal now sends it again every 10 s, the 10 s it
  already uses to try to get its page back. The page server answers each refused try with a key good only for these
  messages, so they also get through after a restart (B-0253). If that terminal closes before its next try, within
  those 10 s, the answer can still run in the other terminal too. Tests: `packages/claude-pages/test/mod/mod.test.ts`,
  `test/daemon/control.test.ts`, `test/bridge/superseded.test.ts`.
- **Claude Code: the page server checks the processes it pushed answers to in more Linux containers.** When it
  restarts, it checks that each Claude Code an answer went to is still the process it was. If it cannot check
  (the system's `ps` is missing or fails), it drops those notes as before and now says so in its log (B-0254).
  On Linux it now reads those start times from `/proc` instead of `ps`. So the check also works in containers
  whose `ps` cannot do it (Alpine) or that have none (Debian slim), and the warning no longer shows at each start
  there (B-0256). Tests: `packages/claude-pages/test/daemon/control.test.ts`.

## 0.6.23 — 2026-10-30

On Claude Code, an answer taken across a `/clear` now runs once and reads delivered even when the page server
restarted in between (B-0244), and a terminal that lost its page to another terminal no longer reports the
conversation ended when it leaves it (B-0249). `@unifedev/claude-pages` 0.6.23; `@unifedev/pages-core` stays 0.6.8
and the bb plugin `@unifedev/thread-pages` 1.14.8: neither changes.

### Fixed

- **Claude Code: an answer runs once across a page-server restart.** If you answered on the page while Claude Code
  was busy, typed `/clear`, and the page server restarted before Claude Code ran the answer in the new conversation,
  the page server no longer knew which Claude Code had it. When the old conversation's end had not reached it either,
  it refused Claude Code's confirmation: the old page kept the answer as queued, and resuming that conversation later
  ran it a second time. The page server now writes down, beside each waiting answer, which Claude Code process it
  went to, so a restart keeps that: the confirmation counts, the page reads delivered, and the answer runs once. The
  same note keeps an answer one terminal already holds from going to a second terminal after a restart. A note from
  before the computer last started is ignored, since that process number may belong to another program by then. An
  older Unife Pages plugin still gets the earlier behaviour. Tests: `packages/claude-pages/test/daemon/control.test.ts`.
- **Claude Code: a terminal that lost its page no longer reports the conversation ended.** When you open one
  conversation in two terminals, the second takes the page. If you then typed `/clear`, `/resume` or `/branch` in the
  first terminal, 0.6.21 and 0.6.22 told the page server that the conversation had ended, though the second terminal
  was still in it. Most of the time the server ignored this; if the second terminal was reconnecting at that moment,
  the conversation's activity showed a false "session ended: clear". The first terminal now reports nothing about a
  conversation another terminal holds when it leaves it (B-0249). Tests:
  `packages/claude-pages/test/mod/mod.test.ts`, `test/daemon/control.test.ts`.

## 0.6.22 — 2026-10-30

On Claude Code, with one conversation open in two terminals, an answer from the page now runs once, in one terminal
(B-0239), and typing in a terminal while its own turn runs takes the page back to it (B-0241). A background session
you remove with `claude rm` leaves the home, and the "Untitled session" rows the agent view left before 0.6.20 are
cleared (B-0240). `@unifedev/claude-pages` 0.6.22; `@unifedev/pages-core` stays 0.6.8 and the bb plugin
`@unifedev/thread-pages` 1.14.8: neither changes.

### Fixed

- **Claude Code: a page answer runs once when the conversation moves to another terminal.** If you sent an answer
  from the page while one terminal was busy, Claude Code queued it there to run after the current turn. When you then
  opened the same conversation in a second terminal, the page moved there and sent the answer again: it ran in both
  terminals, and the page kept showing it as queued. Now an answer the first terminal has already queued stays with
  it: it runs there once when its turn ends, and the page reads it as delivered. It moves to the other terminal only
  if the first one closes without running it, or you stop that terminal's turn with Esc. An answer the first terminal
  had not yet passed to Claude Code moves to the other terminal at once, unless it was waiting there behind another
  answer's model or effort change: then it runs in the first terminal, once. The same holds after a `/clear` or
  `/resume` typed in the second terminal while the first one takes the page back. Until the first terminal runs a
  queued answer, the page shows it as queued. If the first terminal runs an older Unife Pages plugin, its answers not
  yet passed to Claude Code move only when it closes, and one it already ran there before closing can then run again
  in the other terminal.
- **Claude Code: typing in a terminal during its own turn takes the page back.** A message you type while that
  terminal is still working now brings the conversation's page back to it, as a message typed between turns already
  did. Before, the page stayed with the other terminal until your next message there between turns.
- **Claude Code: a terminal that switched conversations no longer reconnects the new one with the old one's links.**
  Within 10 seconds of leaving a conversation that another terminal had taken, if the new conversation was also opened
  elsewhere, a leftover retry could connect it with the old conversation's links, and an answer's confirmation could
  then be lost. Tests: `packages/claude-pages/test/daemon/control.test.ts`, `test/mod/mod.test.ts`.
- **Claude Code: background sessions started from a terminal are treated as background sessions.** A session you
  started with `claude --bg` was shown in the home as a terminal session. After `claude rm` its row stayed in the home
  for good; **Open in terminal** on it said "already open in your terminal" instead of attaching to it; and **Stop**,
  once it was no longer attached, answered "not running". Now a session that `claude agents` lists as a background
  session is one: `claude rm` takes its row out of the home within two refreshes, Open attaches with `claude attach`,
  and Stop runs `claude stop`. Rows of background sessions you already removed leave within two refreshes after the
  update. Sessions started from the home were not affected.
- **Claude Code: old "Untitled session" rows are cleared.** When the page server starts, for example after this
  update, it forgets each row with nothing behind it: no title, no messages, no page files and no answer waiting. That
  clears the rows the agent view left before 0.6.20, and a terminal you opened and quit without typing anything. A
  session with a conversation or a page is never removed. A terminal still open with nothing typed yet is listed again
  as soon as it reconnects.
  Tests: `packages/claude-pages/test/daemon/forget.test.ts`, `test/bridge/handover.test.ts`.

## 0.6.21 — 2026-10-30

On Claude Code, a page answer that runs after a `/clear` now reads "delivered" and runs only once, also when the page
server was away at that moment, or when you typed `/clear` and then `/branch` or `/resume` quickly (B-0234, B-0236).
`@unifedev/claude-pages` 0.6.21; `@unifedev/pages-core` stays 0.6.8 and the bb plugin `@unifedev/thread-pages` 1.14.8:
neither changes.

### Fixed

- **Claude Code: an answer sent before a `/clear` runs once, even if the page server was restarting.** If a page
  answer was waiting in Claude Code's queue when you typed `/clear`, and the page server was away at that moment (a
  restart or an update), its page kept the answer as "queued". The next time you opened the old session
  (`claude --resume`), the answer ran a second time. The same happened when you typed `/clear` and then `/branch` or
  `/resume` before the first switch had settled. The plugin now remembers what the page server missed and tells it
  when the new session connects. The page server accepts this only for a session the new one came from, and only while
  that session is not connected. Tests: `packages/claude-pages/test/daemon/control.test.ts`, `test/mod/mod.test.ts`,
  `test/bridge/ended.test.ts`.

## 0.6.20 — 2026-10-30

On Claude Code, opening the agent view no longer adds an "Untitled session" to the home (B-0233).
`@unifedev/claude-pages` 0.6.20; `@unifedev/pages-core` stays 0.6.8 and the bb plugin `@unifedev/thread-pages`
1.14.8: neither changes.

### Fixed

- **Claude Code: the agent view no longer leaves an "Untitled session" in the home.** When you open Claude Code's agent
  view (`claude agents`, or leaving a background session you had attached to), Claude Code gets an empty session ready
  for its "new session" line. Unife Pages listed that session in the home as "Untitled session", and the row stayed
  after you closed the view. It is now listed only once you send it a prompt. Background sessions you start, a
  conversation you send to the background, and a terminal session you have just opened are still listed at once.
  Tests: `packages/claude-pages/test/mod/mod.test.ts`.

## 0.6.19 — 2026-10-29

On Claude Code, a conversation open in two terminals at once no longer makes its page flicker: the page follows the
terminal you last typed in (B-0230). `@unifedev/claude-pages` 0.6.19; `@unifedev/pages-core` stays 0.6.8 and the bb
plugin `@unifedev/thread-pages` 1.14.8: neither changes.

### Fixed

- **Claude Code: one conversation open in two terminals keeps a steady page.** Claude Code lets you open a
  conversation that is still open in another terminal, with `/resume <id>` typed in a session or `claude --resume <id>`
  from a shell. Until now the page's connection then flipped between the two terminals about three times a second for
  as long as both stayed open: a question or approval waiting on the page closed each time, and a page answer reached
  whichever terminal held the connection at that moment. Now the page goes to the terminal that opened the conversation
  last, and moves back to the other one when you type a message there, or within about 10 seconds once the terminal
  that has it closes or leaves the conversation; it moves at most once per turn, and an answer from the page goes to
  the terminal that has it. The terminal without the page keeps working as before; only its turns stop showing on the
  page until it has the page again. One case remains: an answer the terminal that lost the page had already passed to
  Claude Code, waiting for its running turn to end, can still run there as well. If the other terminal still runs an older Unife Pages
  plugin, the page stays with that terminal until it is updated. Resuming a background session
  (`claude --bg`) was not affected and is unchanged. Tests: `packages/claude-pages/test/daemon/control.test.ts`,
  `test/bridge/superseded.test.ts`, `test/mod/mod.test.ts`.

## 0.6.18 — 2026-10-29

On Claude Code, a page answer that runs after two quick `/clear`s now reads "delivered" on the page it came from, and
runs only once (B-0231). `@unifedev/claude-pages` 0.6.18; `@unifedev/pages-core` stays 0.6.8 and the bb plugin
`@unifedev/thread-pages` 1.14.8: neither changes.

### Fixed

- **Claude Code: an answer sent before two quick `/clear`s runs once and reads "delivered".** If a page answer was
  waiting in Claude Code's queue and you typed `/clear` twice before it ran, Claude Code ran it in the newest session,
  but its page kept it as "queued", and the next time you opened the first session (`claude --resume`) the answer ran a
  second time. The same could happen when the session in between was still running an older version of this plugin.
  Unife Pages now reports it done for the session it came from, still only when it saw that session end by `/clear`. Tests: `packages/claude-pages/test/daemon/control.test.ts`,
  `test/mod/mod.test.ts`.

## 0.6.17 — 2026-10-29

On Claude Code, a page answer that runs after you type `/resume` or `/branch` now reads "delivered" on the page it came
from, and runs only once (B-0229). `@unifedev/claude-pages` 0.6.17; `@unifedev/pages-core` stays 0.6.8 and the bb
plugin `@unifedev/thread-pages` 1.14.8: neither changes.

### Fixed

- **Claude Code: an answer sent just before a `/resume` or `/branch` runs once and reads "delivered".** If a page
  answer was waiting in Claude Code's queue when you typed `/resume <another session>` or `/branch`, Claude Code ran it
  in the conversation you switched to, but its page kept it as "queued". The next time you opened the session you had
  left, the answer ran a second time. Unife Pages now reports it done for the session it came from, as it already did
  after a `/clear`, and only when it saw that session end at the switch. Where the answer runs does not change. Tests:
  `packages/claude-pages/test/daemon/control.test.ts`, `test/mod/mod.test.ts`, `test/bridge/ended.test.ts`.

## 0.6.16 — 2026-10-29

On Claude Code, a conversation you resume or branch inside a session gets its own page (B-0222), the page of a session
you left stays ended (B-0224), and an answer run after a `/clear` is reported delivered even when the new session
reaches the page server late, without running a second time when you go back to the old conversation (B-0225).
`@unifedev/claude-pages` 0.6.16; `@unifedev/pages-core` stays 0.6.8 and the bb plugin `@unifedev/thread-pages`
1.14.8: neither changes.

### Fixed

- **Claude Code: a conversation you resume with `/resume` inside a session shows on its own page again.** You typed
  `/resume <an older session>` in a running Claude Code session (also after a `/clear`), saw the older conversation
  and kept talking in it, but your new turns showed up on the page of the session you had just left, and the older
  session's page stayed offline. The plugin asked Claude Code which session it was in at a moment when the answer was
  still the old one. It now takes the session from the resume event itself, so the resumed session's page comes back
  live and the session you left reads ended. `claude --resume <id>` from a shell already worked and is unchanged; so
  is opening an ended session from its page, which now also lands right when it falls back to `/resume`.
- **Claude Code: `/branch` gives the branched conversation its own page.** Before, the branch's turns showed up on
  the page of the conversation you branched from, and the branch had no page. Now the branch's page comes live,
  linked to the one it came from, and the original page reads ended. Tests: `packages/claude-pages/test/mod/mod.test.ts`.
- **Claude Code: the page of a session you left stays ended.** After `/clear` or `/resume`, the page of the session
  you left showed "session ended", then "bridge attached" and "bridge dropped" again, and for a moment read live. The
  plugin's helper for that session took the end for a dropped connection and reconnected about 300 ms later, which
  made Unife Pages forget the session had ended. The daemon now tells the helper the session ended, and the helper
  stops instead of reconnecting; the plugin starts no new helper for that session unless you resume it. Tests:
  `packages/claude-pages/test/bridge/ended.test.ts`, `test/daemon/control.test.ts`, `test/mod/mod.test.ts`.
- **An answer sent just before a `/clear` is reported back to its page only through a real `/clear`.** A page answer
  Claude Code runs after a `/clear` still reads "delivered" on the page it came from (0.6.14). The link from the new
  session to the old one is now trusted only when Unife Pages saw the old session end by `/clear`, not merely because
  the new session names it. A session still on an older plugin keeps reconnecting after its end until it updates, and
  an answer through it then reads "queued", as before 0.6.14.
- **Claude Code: an answer's "delivered" is no longer lost when the page server answers late.** After a `/clear`, the
  new session has no connection to the page server for a moment. If an answer from the page ran in that moment and
  the connection took more than 4 seconds to come (a slow server, or one that restarts after the `/clear`), the plugin reported it without
  credentials, the server refused it, and the plugin never tried again: the page never read "delivered", and the
  server kept the answer as waiting, so reopening the old conversation (`claude --resume`) ran it again. Now the
  report waits for the connection, however late, and one the server refuses or cannot receive is sent again when the
  connection comes back. While it waits, a repeat of that answer is not run again. Waiting no longer delays a
  `/model` or `/effort` change from the page behind it, or leaves your next prompt without the page's instruction.
  If Claude Code exits before the connection comes, the report is lost as before. Test:
  `packages/claude-pages/test/mod/mod.test.ts`.

## 1.14.8 (bb plugin) — 2026-10-29

The bb plugin's release of the 0.6.15 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.14.8`): an older session the home reopens after a
reload comes back with its state and its questions, from pages-core.

## 0.6.15 — 2026-10-29

An older session the home reopens after a reload comes back with its state and its questions, however deep it is in
its workspace. In pages-core's built-in home, so both hosts carry it (B-0221): spec 08 A201.

`@unifedev/pages-core` 0.6.8, `@unifedev/claude-pages` 0.6.15, the bb plugin `@unifedev/thread-pages` 1.14.8.

### Fixed

- **An older session reopened after a reload shows its real state.** When the home could not find the session where
  it saved it (it had moved, or the host no longer took that place), it looked only at the newest 150 sessions of its
  workspace, from the top each time. A session deeper than that stayed open under its title but never refreshed: it
  showed as working, its menu offered Stop the turn, and a question or approval it asked never showed. Now each look
  carries on where the last one stopped, to the end of the workspace; once found, the session joins the list with its
  state, its questions and its page, and later looks read only the page it was found on. A session the host still
  keeps but lists nowhere shows no state and no Stop, and is looked for every 5 minutes instead of every 30 seconds.
  Test: `packages/pages-core/test/agent/home.test.ts`.

## 0.6.14 — 2026-10-29

On Claude Code, a page that sent answers just before you typed `/clear` now reads them as delivered (B-0217).
`@unifedev/claude-pages` 0.6.14; `@unifedev/pages-core` stays 0.6.7 and the bb plugin `@unifedev/thread-pages`
1.14.7: neither changes.

### Fixed

- **Claude Code: answers sent from a page just before a `/clear` no longer stay "waiting" on that page.** When you
  type `/clear` while Claude Code works, it runs the clear as soon as the turn ends, before the page answers that were
  already waiting, and then runs those answers once in the new, cleared session. That is Claude Code's own queue, and
  it stays so: the answers still run there, in the order you sent them. But the old page never heard that they went
  through: its activity showed no "delivered", and the answers stayed in its queue. Now each one is reported to the
  page it came from. Tests: `packages/claude-pages/test/daemon/control.test.ts`, `packages/claude-pages/test/mod/mod.test.ts`.

## 1.14.7 (bb plugin) — 2026-10-29

The bb plugin's release of the 0.6.13 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.14.7`): a reload comes back to an older session opened
from the home's search, from pages-core.

## 0.6.13 — 2026-10-29

A reload comes back to an older session opened from the home's search. In pages-core's built-in home, so both hosts
carry it (B-0214): spec 08 A201.

`@unifedev/pages-core` 0.6.7, `@unifedev/claude-pages` 0.6.13, the bb plugin `@unifedev/thread-pages` 1.14.7.

### Fixed

- **A reload comes back to an older session opened from search.** The home reopens the session you had open when it
  reloads within 10 minutes, but it looked the session up only in the sidebar's rows, so one found with search past
  them dropped to New session, with no word why. A phone tab reloads often. Now the home also keeps that session's
  title, workspace and the page search found it on. After a reload it shows the session under its title, reads that
  page again, and the session joins the list as the open one, as when you picked it. If the session has moved off
  that page, its workspace is read. It says "This session is not listed" only once the host says the session is
  gone; a read that fails keeps the session open and is tried again. If the host refuses the saved page itself (on
  Claude Code, once the session it was read past is removed), the workspace is read instead, so a session opened from
  search and later deleted also says "not listed" without a reload. Test: `packages/pages-core/test/agent/home.test.ts`.

## 0.6.12 — 2026-10-29

On Claude Code, page answers run in the order you sent them also when one of them asks for a model or effort (B-0212).
`@unifedev/claude-pages` 0.6.12; `@unifedev/pages-core` stays 0.6.6 and the bb plugin `@unifedev/thread-pages`
1.14.6: neither changes.

### Fixed

- **Claude Code: a page answer with a model or effort no longer runs after a plain answer you sent later.** While
  Claude Code worked, an answer sent with a model or effort waited for the turn's end so the setting never changed the
  running turn, but a plain answer sent after it went to Claude Code at once and ran first. Now an answer sent while
  one with a setting still waits goes behind it: the setting is applied, that answer runs, then the later ones, in the
  order you sent them. Plain answers sent together behind it still run as one turn. When no answer with a setting
  waits, nothing changes. Test: `packages/claude-pages/test/mod/mod.test.ts`.

## 1.14.6 (bb plugin) — 2026-10-29

The bb plugin's release of the 0.6.11 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.14.6`): an older session picked from the home's search
opens, from pages-core.

## 0.6.11 — 2026-10-29

An older session found with the home's search opens and stays open. In pages-core's built-in home, so both hosts
carry it (B-0205): spec 08 A201.

`@unifedev/pages-core` 0.6.6, `@unifedev/claude-pages` 0.6.11, the bb plugin `@unifedev/thread-pages` 1.14.6.

### Fixed

- **An older session picked from the home's search opens.** The home's sidebar shows the newest sessions (of each
  workspace, where there are several) and says that search finds the rest. Search did find them, but picking one
  past the sidebar's rows showed "This session is not listed" for a session that was live. The picked session now
  joins the list as the open session and stays there while the host still finds it. Every 30 s the home reads again
  the one page search found it on, so its state, a question or decision it waits on, and a page written later all
  show, also where the host lists by start and the session never comes back among the newest rows. The home says
  "not listed" only once the host says the session is gone, as it already did for a session started from the home,
  and at once for one it already knew to be gone. Leaving it returns the sidebar to the newest rows. Test: `packages/pages-core/test/agent/home.test.ts`.

## 0.6.10 — 2026-10-29

On Claude Code, a page answer that Claude Code throws away after a stop in the terminal is no longer lost (B-0208),
and answers after a stop run in the order you sent them (B-0210).
`@unifedev/claude-pages` 0.6.10; `@unifedev/pages-core` stays 0.6.5 and the bb plugin `@unifedev/thread-pages`
1.14.5: neither changes.

### Fixed

- **Claude Code: a page answer is no longer lost when you stop Claude Code in the terminal.** Pressing Esc or Ctrl+C
  while a turn runs makes Claude Code throw away the page answers waiting behind that turn, and every new page answer
  after it until you type in the terminal. The page still said Started for each, and none of them ran. Now such an
  answer stays queued: the page says Queued, and it runs once, in the turn after the next prompt you send in the
  terminal. One line in the terminal tells you that answers from your page wait until you send a message there. The
  page's own Stop and `/clear` throw nothing away and work as before. Test: `packages/claude-pages/test/mod/mod.test.ts`.
- **Claude Code: after a stop, your page answers run in the order you sent them.** An answer you sent before the stop
  used to run after one you sent later, while your next prompt ran. Now the older one goes to Claude Code first
  (B-0210). Test: `packages/claude-pages/test/daemon/control.test.ts`.
- **Claude Code: the line about a refused model or effort shows the plugin's name once.** It read
  "unife-pages: unife-pages: a reply from your page was not delivered"; Claude Code already puts the name in front
  (B-0211). Test: `packages/claude-pages/test/mod/mod.test.ts`.

## 1.14.5 (bb plugin) — 2026-10-29

The bb plugin's release of the 0.6.9 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.14.5`): an `html` frame given no folder starts fresh
again on each `embed`, and a restored scroll survives a frame's late viewport, from pages-core.

## 0.6.9 — 2026-10-29

Only an `html` frame its page gave a folder is a new version of one document; one without starts fresh on each
`embed`, as in 0.5.2. A restored scroll is applied again only once a frame has a height. In pages-core, so both hosts
carry it (B-0159, B-0158): spec 02 R4.42a, R4.48a; 08 A207; fixture 15.

`@unifedev/pages-core` 0.6.5, `@unifedev/claude-pages` 0.6.9, the bb plugin `@unifedev/thread-pages` 1.14.5.

### Changed

- **An `html` frame given no folder starts fresh on each `embed`, as in 0.5.2.** `threadPage.embed(iframe, { html })`
  without `scope` (or with `null`) on an `<iframe>` that shows an `html` frame now shows a fresh frame: no drafts and
  no scroll carried from the earlier document, and the frame's `setDirty(true)`, typing or answer in flight does not
  hold the switch. 0.5.3 counted two calls without a `scope` as versions of one document, so a page switching one
  frame between different snippets carried a form's text from one into the other and waited while the reader typed.
  This holds also where the frame is bound to the page's own folder only because it was given none (0.5.4), and where
  one of the two calls gives a `scope` and the other does not. A frame given the same `scope` in both calls keeps
  0.5.3's behaviour: a new version that keeps the reader's typing and scroll and waits while they type. Tests:
  `packages/pages-core/test/runtime/kernel/embed.test.ts`.

### Fixed

- **A restored scroll survives a resize that leaves the frame without a height.** A frame that gets its viewport late
  (Firefox) has its scroll applied again on the first resize; a resize that changed only the width, with the height
  still 0, used that up and the frame stayed at the top. Now the scroll is applied again on the first resize that
  gives the frame a height. Test: `packages/pages-core/test/runtime/kernel/restore.test.ts`.

## 0.6.8 — 2026-10-29

On Claude Code, page answers that reach a session together are each delivered once (B-0185). `@unifedev/claude-pages`
0.6.8; `@unifedev/pages-core` stays 0.6.4 and the bb plugin `@unifedev/thread-pages` 1.14.4: neither changes.

### Fixed

- **Claude Code: page answers that reach a session together are each delivered once.** When two or more answers
  reached a Claude Code session at once (sent while a turn ran, or while the session was idle or away), Claude Code
  ran them in one turn but confirmed only the last of them, so the others stayed queued: a session started fresh for
  each turn (`claude -p`, or a resumed one) was handed the same answers again at every later turn, and the page kept
  showing Queued where it should say Started. Every answer in such a turn is now marked started, and an answer that
  changes the model or effort no longer holds up the answers after it. Answers already waiting in a queue from an
  earlier version are delivered once more after the update, then marked started. Test:
  `packages/claude-pages/test/mod/mod.test.ts`.

## 1.14.4 (bb plugin) — 2026-10-29

The bb plugin's release of the 0.6.7 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.14.4`): a page opened in the home shows its own
frames as on its own address, from pages-core.

## 0.6.7 — 2026-10-29

A page opened in the home shows its own frames, as on its own address (B-0189). `@unifedev/pages-core` 0.6.4,
`@unifedev/claude-pages` 0.6.7 and the bb plugin `@unifedev/thread-pages` 1.14.4: the same change on both hosts.
Spec 02 R4.48b, R4.52; 03 R5.59a, R5.61a; 05 R3.9; 07 R5.93; 08 A213. No agent text changed.

### Fixed

- **A page opened in the home shows its own frames.** The home's view of a session's page had no `threadPage.embed`,
  so a page that shows itself through frames of its own showed blank there: a Syns workspace opened from the home
  without the agent's page inside it (or, with Syns 0.12, did not open at all). Now `embed` works in the home's view
  as on the page's own address: `{ html }` frames and the session's own documents, their storage and plugin calls as
  that page's, an app frame held to its folder with its plugin told the call came from it, their forms delivered as
  from that frame, and inside them another session's page as it shows inside that page, answered under that page's
  grant and framing line. Uploads, files in forms and large media stay out of the home's view and its frames.
  Tests: `packages/pages-core/test/serving/home-view.test.ts`, `test/runtime/kernel/embed.test.ts`.

## 1.14.3 (bb plugin) — 2026-10-29

The bb plugin's release of the 0.6.6 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.14.3`): a form's *Sent* stands until the agent's turn
ends, on the page and inside another page's embed of it.

## 0.6.6 — 2026-10-29

A form's delivery word (*Sent*, *Queued*, *Steered*) stands until the session is next idle (B-0186).
`@unifedev/pages-core` 0.6.3, `@unifedev/claude-pages` 0.6.6 and the bb plugin `@unifedev/thread-pages` 1.14.3: the
same change on both hosts. Spec 05 R2.24; 08 A212.

### Fixed

- **A form's *Sent* stays until the agent's turn ends.** Any change of the session's working state cleared a form's
  delivery word, so the turn the answer started replaced *Sent* with the working text at once: inside another page's
  `embed` of the page within one round trip, so the reader never saw *Sent*, and on the page itself after about 2 s.
  When the turn ended the line went blank and nothing said the answer had arrived. Now *Sent*, *Queued* or *Steered*
  stands through the turn it started or waits behind and goes when the session is next idle, or when the reader
  types in that form again; the page's other forms show the working text as before, and an error still stands until
  the reader types in its form. Test: `packages/pages-core/test/runtime/kernel/session-state.test.ts`.

## 1.14.2 (bb plugin) — 2026-10-29

The bb plugin's release of the 0.6.5 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.14.2`): an app's answer from a frame of the page no
longer says it was given on an earlier version when only the page around it changed.

## 0.6.5 — 2026-10-29

An answer sent from an app shown in a frame of the agent's page no longer says it was given on an earlier version
when only the page around it changed (B-0181). `@unifedev/pages-core` 0.6.2, `@unifedev/claude-pages` 0.6.5 and the
bb plugin `@unifedev/thread-pages` 1.14.2: the same change on both hosts.

### Fixed

- **An app's answer no longer reads "Answered on an earlier version of the page" when the app did not change.** A
  page can show an app in a frame (a Syns workspace app, or any frame the page gives its own HTML). When the agent
  rewrote only its own page while the app stayed open, the app's next answer reached the agent with that line, as
  if the reader had typed into an outdated form. The page holds that app's document and the answer is always sent
  from what is on screen, so the line is now never added to it. Answers from the page's own forms and from a frame
  showing another file of the page keep the line as before. Test: `packages/pages-core/test/serving/submit.test.ts`.

## 0.6.4 — 2026-10-29

On Claude Code, the page server uses the Claude Code config folder its sessions use, and keeps its own internal
settings to itself (B-0179, B-0182). `@unifedev/claude-pages` 0.6.4; `@unifedev/pages-core` stays 0.6.1 and the bb
plugin `@unifedev/thread-pages` 1.14.1: neither changes.

### Fixed

- **Claude Code: with `CLAUDE_CONFIG_DIR` set, the page server starts the extensions installed in that folder.**
  Claude Code can keep its config somewhere other than `~/.claude` (a second account, for example). The page server
  still looked for installed extensions in `~/.claude`, while the sessions a page starts used the other folder, so
  extensions and sessions came from two configs. Now the page server and the session hooks find the config folder
  the same way: `CLAUDE_CONFIG_DIR` when it is set to a full path, else `~/.claude` (Claude Code reads a relative
  or `~` path from whatever folder it runs in, so the page server leaves such a value out and its sessions use
  `~/.claude` as well). Nothing changes if you do not set it. Tests:
  `packages/claude-pages/test/daemon/supervisor.test.ts`, `packages/claude-pages/test/daemon/env.test.ts`.
- **Claude Code: sessions and extensions the page server starts no longer get its internal settings.** One of them
  said which copy of the plugin the page server runs from, and the `unife-pages` command in a page-started session
  believed it: if the page server had stopped, that session restarted it from the page server's older plugin copy
  instead of its own. Now only the state-folder setting (`UNIFE_PAGES_HOME`) passes from the page server to what it
  starts, and from whoever starts the page server to it. A page server already running keeps the old behaviour until
  the first new session after the update replaces it. The same holds for what opens a session from a page on
  Linux. And the `unife-pages` command now finds its own plugin folder when that folder's path has a space in it.
  Tests: `packages/claude-pages/test/daemon/env.test.ts`, `packages/claude-pages/test/daemon/open.test.ts`,
  `packages/claude-pages/test/cli/root.test.ts`.

## 0.6.3 — 2026-10-29

On Claude Code, the page server no longer takes on the settings of the session that started it, and a second stop
request no longer cuts its stop short (B-0175, B-0176). `@unifedev/claude-pages` 0.6.3; `@unifedev/pages-core` stays
0.6.1 and the bb plugin `@unifedev/thread-pages` 1.14.1: neither changes.

### Fixed

- **Claude Code: sessions started from a page use your own login and settings.** The page server runs as one
  background daemon per machine, and it kept a copy of the environment of whichever session started it, then passed
  that on to every session a page starts and to every extension it runs. A daemon first started from an agent
  session could make every page-started session use that agent's API endpoint and token, its effort and its session
  markers; since 0.6.2 that happens again at every update, from whichever new session comes first. Now the daemon
  starts with a short fixed list of machine-level variables (who you are and where your home and tools are, language
  and time zone, network proxies and certificates, the ssh agent), so a page-started session behaves like one opened
  in a new terminal. One change to know: a Claude Code login kept only in a shell-exported variable (an exported API
  key) no longer reaches page-started sessions; Claude Code's own `env` setting in `~/.claude/settings.json` still
  does. Tests: `packages/claude-pages/test/daemon/env.test.ts`, `packages/claude-pages/test/bridge/handover.test.ts`.
- **Claude Code: two sessions starting at once after an update no longer leave an extension running twice.** Each new
  session asks the old daemon to stop; when two asked together, the second request ended the daemon at once, and an
  extension slow to quit kept running beside the new daemon's copy. The same happened when `unife-pages daemon stop`
  met another stop request. Now the daemon's stop runs once and still waits for every extension, ending a slow one
  after 5 s. Daemons from earlier releases keep the old behaviour until they
  are replaced. Test: `packages/claude-pages/test/daemon/stop.test.ts`.

## 0.6.2 — 2026-10-29

On Claude Code, an update reaches the running daemon (B-0171). `@unifedev/claude-pages` 0.6.2; `@unifedev/pages-core`
stays 0.6.1 and the bb plugin `@unifedev/thread-pages` 1.14.1: neither changes.

### Fixed

- **Claude Code: the first session after an update moves the daemon onto the new version.** The page server runs as
  one background daemon per machine, and it kept the version that started it: after a plugin update, new sessions
  attached to the old daemon, so what a release changes in serving (0.6.0's shortcuts, for example) stayed off until
  the machine restarted or someone ran `unife-pages daemon stop`. Now a session from a newer installed plugin stops
  the running daemon with the same clean stop as `daemon stop` (sessions, queued messages and reader sign-ins are
  kept) and starts it again from its own plugin; open pages and the other sessions reconnect by themselves. It works
  on the daemons already running: every released Claude Code daemon (0.3.0 on) stops cleanly on it. Only an installed
  plugin does this (one in Claude Code's plugin cache): a session started with `--plugin-dir` never replaces the
  daemon, and an older plugin is served as it is: going back to an older version still needs `daemon stop`. Test:
  `packages/claude-pages/test/bridge/handover.test.ts`.

## 1.14.1 (bb plugin) — 2026-10-29

The bb plugin's release of the 0.6.1 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.14.1`): `bb pages init`, `bb pages status` and the
answer wording for uploads give absolute paths, and with Connect on `init` also prints the page's loopback address
for the agent's own check.

## 0.6.1 — 2026-10-29

On bb, `init` gives paths every file tool takes, and an address the agent can open itself (B-0165, B-0166): spec 02
§The answer wording, 04 R6.7a, 05 §The serving host interface and R-S9, 06 R-P12; 08 A211.

`@unifedev/pages-core` 0.6.1, `@unifedev/claude-pages` 0.6.1, the bb plugin `@unifedev/thread-pages` 1.14.1.

### Changed

- **bb: a local address for the agent's own check.** With Connect paired, the URL `init` prints is the Connect
  address, which a browser on this machine is refused without signing in. `init` now adds one line after it,
  `Local: http://127.0.0.1:<port>/api/v1/plugins/thread-pages/http/page?session=<id> (this machine only, for your own
  check)`. That address opens the page on this machine with no sign-in and carries no credential. Without Connect the
  URL is already that address and there is no `Local:` line. In pages-core this is an optional
  `ServingHost.checkOrigin()`, used by `init` only. The Claude Code host has none, by design: its agent does not
  open the reader's page. Test: `packages/pages-core/test/agent/commands.test.ts`.

## 1.14.0 (bb plugin) — 2026-10-29

The bb plugin's release of the 0.6.0 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.14.0`): a shortcut or installed app of the home or a
page carries the Syns mark and a sensible name, from pages-core.

## 0.6.0 — 2026-10-29

Shortcuts and installed apps carry the Syns mark and a sensible name, on bb and Claude Code alike, in pages-core
(B-0130): spec 05 R2.14, R2.14a, §Routes; 08 A210. A new route and head; no agent text changed.

`@unifedev/pages-core` 0.6.0, `@unifedev/claude-pages` 0.6.0, the bb plugin `@unifedev/thread-pages` 1.14.0.

## 1.13.4 (bb plugin) — 2026-10-29

The bb plugin's release of the 0.5.4 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.13.4`): an `html` frame stays in the folder its page
gave it, and a plugin is told a call came from it, from pages-core.

## 0.5.4 — 2026-10-29

An `html` frame is bound to the folder its page gave it, and a plugin is told a call came from it, in pages-core, so
both hosts carry it (B-0154, B-0155): spec 02 R4.42a, R4.48a, R4.63; 04; 05 R3.9; 07 R5.83a, R5.84c and the call's
shape; 08 A208, A209; fixture 15.

`@unifedev/pages-core` 0.5.4, `@unifedev/claude-pages` 0.5.4, the bb plugin `@unifedev/thread-pages` 1.13.4.

### Changed

- **An app shown in a frame stays in its folder.** `threadPage.embed(iframe, { html, scope, title })`: `scope` is now
  the frame's bound, not only where it starts. Inside the frame `setScope` takes only that folder or one below it;
  `null` or any other folder throws `TypeError`. A `storage.*` or plugin call from the frame, its own or one it relays
  under a token for the page's own session, whose scope is not that folder or below it is refused `invalid_params`
  and does nothing. Without `scope` (or with `null`) the bound is the page's scope at the call; a page with no scope
  gives no bound, and the frame keeps the page's whole reach. A frame inside a frame is held by both: an `embed` there
  with a `scope` outside its bound throws. Other calls (`session.*`, `sessions.*`, forms, uploads) and another
  session's page shown inside the frame are as before. Until now `scope` was only where the frame started, so an
  app's script could widen it to the whole session. A page that has set its own scope and embeds an `html` frame
  without `scope` now starts that frame in its scope instead of in none. Tests:
  `packages/pages-core/test/serving/frame-bound.test.ts`, `packages/pages-core/test/runtime/kernel/embed.test.ts`.

## 1.13.3 (bb plugin) — 2026-10-29

The bb plugin's release of the 0.5.3 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.13.3`): an `html` frame keeps the reader's work across
a new version of its document, from pages-core.

## 0.5.3 — 2026-10-29

An `html` frame keeps the reader's drafts and scroll across a new version of its document, in pages-core, so both
hosts carry it (B-0153): spec 02 R4.42a, R4.48a, 08 A207, fixture 15.

`@unifedev/pages-core` 0.5.3, `@unifedev/claude-pages` 0.5.3, the bb plugin `@unifedev/thread-pages` 1.13.3.

### Changed

- **A new version of an `html` frame keeps what the reader typed.** `threadPage.embed(iframe, { html, scope, title })`
  on an `<iframe>` that already shows an `html` frame with the same `scope` (or none in both) is now a new version of
  that frame's document, not a fresh frame: it keeps the reader's drafts and scroll and takes the call's `title` and
  `onState`. While the reader types in it, an answer from it is in flight, or it holds `setDirty(true)`, the frame keeps
  the version it shows, is told a newer one waits (`data-thread-page-update`, the event, the forms' status line), and
  takes the latest once nothing holds it, as an embedded page does with its revisions; a recording the frame asked for
  (Dictate, a voice note) holds it too. Before it takes a version that waited, the frame waits `frameVersionGraceMs`
  (400 ms) once nothing holds it, so a tap that lifted the hold still lands where it was aimed; before any version it
  flushes its drafts and scroll, so the last keystrokes are kept and a form just sent does not come back filled in.
  Drafts of a form with neither an `id` nor a `data-title` are not carried to a different text. A call with the text the frame already shows loads
  nothing. Every call's stop function stops the frame: a page that disposes of an earlier call's stop function after
  showing a new version now stops the frame, where until 0.5.2 that earlier function did nothing. Another `scope`,
  `{ sessionId }`, or a container element still shows a fresh frame; a page that wants one on the same `<iframe>`
  stops it first. Two calls without a `scope` on one `<iframe>` count as versions of one document. The new version
  loads anew: it is not handed to `onPageUpdate`. Until now each call showed a fresh frame, so an app shown in a frame
  lost the reader's typing when the page showed its new version. Tests:
  `packages/pages-core/test/runtime/kernel/embed.test.ts`.

### Fixed

- **A frame restored before it has a viewport keeps its scroll.** In Firefox a frame of a page could reach
  DOMContentLoaded with no viewport yet (`innerHeight` 0), so the scroll restored into it was clamped to the top;
  the kernel now applies it again once the frame gets its size. Seen on the Claude Code host's page frame for a new
  version of an `html` frame; it applies to every frame the kernel restores. Tests:
  `packages/pages-core/test/runtime/kernel/restore.test.ts`.

## 1.13.2 (bb plugin) — 2026-10-28

The bb plugin's release of the 0.5.2 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.13.2`): the owner's guide batch, from pages-core.

## 0.5.2 — 2026-10-28

The owner's guide batch, in pages-core, so both hosts carry it (B-0143): spec 04 §The text, R6.17, R6.24, 08 A56.
Under Tests, the fixtures are read from the protocol's tree only (B-0149) and the instruction test reads its
committed copy only (B-0121).

`@unifedev/pages-core` 0.5.2, `@unifedev/claude-pages` 0.5.2, the bb plugin `@unifedev/thread-pages` 1.13.2.

### Changed

- **The guide keeps one composer at the bottom of the page.** *Forms* now asks for the empty text field in one
  captured form at the bottom of the page, always visible, as how the reader starts the agent, with the page's other
  controls joined to it by `form="<its id>"` so their picks arrive with what was typed; that field is a `<textarea>`,
  so it takes files, and voice where the host transcribes. Tests: `packages/pages-core/test/agent/instruction.test.ts`,
  `guide.test.ts`, `packages/bb-pages/test/provider/instruction.test.ts`.

### Tests

- **The fixtures are read from the protocol's tree only; this repository's own copy is gone** (B-0149). The
  repository kept a copy of the protocol's `verify/`, made on 8 October and never kept up: it lacked fixtures 13–15 and
  had older 06, 09 and 10, and the browser fixture runner read it whenever no folder was named, so a plain
  `pnpm test:browser` failed 09 and 10. Every reader here (the runner, the integration tests of the core and both
  hosts, the Claude Code host's end-to-end test, `pnpm dev` without a directory) now finds the fixtures one way
  (`packages/pages-core/test/fixtures-dir.mjs`): `--fixtures-dir` where the reader takes it, else `PAGES_FIXTURES`,
  else the protocol tree placed at `~/.syns/unife-pages`. A named folder without fixtures, or none found, stops the run
  naming where it looked; nothing falls back to a stale copy. Fixture 06's "Reply with settings" probe (A189), which
  only this copy had, is now in the protocol's fixture 06. Nothing a page or a reader sees changes. Tests:
  `pnpm test:runner` (four new checks).
- **The instruction test compares the standing text with its committed copy only** (B-0121). It read spec 04 from a
  shared local checkout, so the same code passed or failed with whether that checkout was pulled. A script,
  `packages/pages-core/scripts/check-instruction-spec.mjs`, compares the copy with spec 04 at the spec's head, and the
  release's check step runs it. Nothing a page or a reader sees changes.

## 1.13.1 (bb plugin) — 2026-10-28

The bb plugin's release of the 0.5.1 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.13.1`): Stop on the page's own agent works at the
first Confirm while the agent saves, a Copy button works in Chrome and other Chromium browsers, and a document
whose own query names `file` opens as that document, from pages-core.

## 0.5.1 — 2026-10-28

Three fixes in pages-core, so both hosts carry them: Stop on the page's own session works at the first Confirm while
the agent saves (B-0120): spec 03 R5.28, 05 R2.13, R3.19, 02 R-K1, 08 A15, A49, 04's guide. A page may write the
clipboard on the reader's press in every browser (B-0133): spec 05 R3.3b, 02 R4.43, 08 A94; fixture 09. And a
document whose own query names `file` opens as that document on bb (B-0140), as 01 R1.12g already said.

`@unifedev/pages-core` 0.5.1, `@unifedev/claude-pages` 0.5.1, the bb plugin `@unifedev/thread-pages` 1.13.1.

### Fixed

- **Stopping the page's own agent works at the first Confirm while the agent saves.** When the agent saved its page
  while the reader looked at the Stop dialog, or in the moment between a save and the page updating, the confirmed
  Stop was refused `stale_page` and the turn kept running; a retry from the updated page was refused too. A stop of
  the page's own session now does not depend on which version of the page is open: the reader still confirms it, in
  the host's own words, and its confirmation still holds for that one request, once and briefly. A stop of another
  session, and every other call, is still refused `stale_page` once the page changed. The guide also says that a
  page with `onPageUpdate` is handed its new version rather than reloaded. Tests:
  `packages/pages-core/test/serving/bridge.test.ts` (§11a).
- **A Copy button in a page works in Chrome, other Chromium browsers and the bb desktop app.**
  `navigator.clipboard.writeText()` on the reader's click was refused in Chromium-based browsers, in the page and in
  any page shown inside it, while Safari and Firefox copied. The page frame and every frame the kernel shows now carry
  `allow="fullscreen *; clipboard-write *"`, so a click copies there too (measured in Chromium, WebKit and Firefox on
  both hosts, and in Chrome and the bb desktop app's Browser tab on bb). A write without the reader's recent click, in that
  frame or in a frame inside it, is still refused in every browser measured, and a page still cannot read the
  clipboard. A page that shows another page inside it can write the clipboard in the seconds after the reader clicks
  inside the page it shows, as Safari and Firefox already allowed. Tests:
  `packages/pages-core/test/runtime/shell/swap.test.ts`, `test/runtime/kernel/embed.test.ts`, and fixture 09 in
  Chromium, WebKit and Firefox.
- **On bb, a document whose own query names `file` opens as that document.** A link, `pages.open` or a typed page
  address to `tool.html?file=report.pdf` showed the file `report.pdf` in the frame instead of `tool.html`, and on
  every host a `file` typed as a further parameter of the page address (`&path=tool.html&file=report.pdf`) was
  dropped. The document now opens with `?file=report.pdf` as its own query, as with any other name the host does not
  use itself (`session`, `path`, `render`), and keeps it when the page updates; the page's own files still load as
  before. Claude Code opened the document already but lost its `file` at the page's next update. Tests:
  `packages/pages-core/test/serving/routes.test.ts` (the document route, B-0140).

### Tests

- **The browser fixture runner no longer counts a fixture that stopped early as a pass** (B-0144). It read a fixture
  until its rows had not changed for 2.5 s, and fixture 03's frame check waits silently for just as long, so a timer a
  little late ended the read after R4.13 with no FAIL. A fixture that declares a complete row (01–06) is now read until
  that row comes; one that never records it gets a FAIL row of the runner's own and the run exits 1. Nothing a page or
  a reader sees changes. Tests: `packages/pages-core/test/browser/runner.mjs` (`pnpm test:runner`).
- **Fixtures 08–15 now declare their complete row, and the runner fails a fixture with rows that does not**
  (B-0146). They declared none, so their reads still ended on the 2.5 s quiet spell: fixture 10's check
  that this host's page, framed by its own URL, never answers as a page waits 3 s in silence and had never been read.
  It now is (PASS in every engine and strategy). The runner's own FAIL for a fixture cut short, or one that declares no
  complete row, has its own row id (`runner-complete`) that no `known.json` entry can waive; `--known <file>` points
  the runner at another list. This repository's own copies of fixtures 08, 11 and 12, which the Claude Code host's
  end-to-end test reads, gain the same rows. Nothing a page or a reader sees changes. Tests: `pnpm test:runner`, run whenever the
  runner changes (it needs a Playwright browser, so `pnpm check` leaves it out).

## 1.13.0 (bb plugin) — 2026-10-28

The bb plugin's release of the 0.5.0 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.13.0`): a page shows a document it holds as a frame
of its own session, which works as the page itself, and `pages.open` opens another page at a document and a place,
from pages-core.

## 0.5.0 — 2026-10-28

Two changes in pages-core, so both hosts carry them: a frame of the page's own session is the page (B-0136): spec 02
R4.42a, R4.48a (R4.44, R4.48–R4.53 now about another session's page), 03 R5.59a, 05 R2.32, 04's guide, 08 A101,
A104, A131, A205; fixture 15. And `pages.open` takes a document and a fragment (B-0135): spec 03 R5.29b, R5.32b,
01 R1.12d, 08 A206.

`@unifedev/pages-core` 0.5.0, `@unifedev/claude-pages` 0.5.0, the bb plugin `@unifedev/thread-pages` 1.13.0.

### Added

- **A page can show a document it holds, and that frame works as the page.** `threadPage.embed(target, { html,
  scope, title, onState })` shows `html` in a frame with the page's own kernel and its plugins' page scripts in front
  of it; `scope` is the folder its calls are about, `title` names it in its form answers. Inside it everything works
  as on the page: forms upload their files to `uploads/`, text areas offer Attach (and Dictate where the host has
  voice), a voice-note input records, every capability the page may call works with `files`, under the host's own
  confirmations and the page's own budget, `storage` and plugin calls carry the frame's scope, and the frame may embed
  further, up to 4 frames deep. Its form answers reach the page's own session worded `The user answered the form in
  <title> on your Thread Page — <form title>.` The page's kernel passes everything the frame sends to the host as the
  page's own, so the frame cannot name another session. Its links resolve as the page's; its relative images, styles
  and scripts load from the page's folder on Claude Code, which serves files by URL, and not on bb, which carries a
  page's files inside it: there a frame inlines them or names them absolutely. A plugin's page script runs inside each
  such frame too; the kernel's `data-config` says `embedded: true` there. Tests: `packages/pages-core/test/runtime/kernel/embed.test.ts` (the frame and
  its relay), `test/serving/submit.test.ts` (the answer), `test/runtime/protocol.test.ts`,
  `test/runtime/shell/submit.test.ts`, and fixture 15 in Chromium, WebKit and Firefox.
- **`pages.open` opens another session's page at one of its documents and at a place in it.**
  `pages.open({ sessionId, path: "notes.html", fragment: "results" })` opens that page at `notes.html`, scrolled to
  `#results`, in place, and Back returns; `path` may carry the document's query (`"tool.html?scope=a"`), as the page's
  address does. A link to another session's page address with `&path=…#…` now lands there too, where it opened the
  page's entry before; such a link whose `path` is not a document of the page (a part, a file that is not HTML) or whose
  fragment the call refuses now does nothing, where it opened the entry. A `path` that is not a document of a page (a part, `uploads/`, outside its folder, a query using
  the host's names `session`, `path` or `render`), a fragment with `#`, whitespace or control characters or over 2,048
  characters in the address, and either field beside `home` are `invalid_params`; whether the
  document exists is the opened page's to show. Tests: `packages/pages-core/test/serving/bridge.test.ts`,
  `test/domain/scope.test.ts`.

## 1.12.1 (bb plugin) — 2026-10-28

The bb plugin's release of the 0.4.1 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.12.1`): a link to another session's page or to the
home opens it in place, from pages-core.

## 0.4.1 — 2026-10-28

One change in pages-core, so both hosts carry it: a link to the host's own page address opens that page (B-0134):
spec 02 R4.15, 03 R5.32b, 04's guide, 08 A204.

`@unifedev/pages-core` 0.4.1, `@unifedev/claude-pages` 0.4.1, the bb plugin `@unifedev/thread-pages` 1.12.1.

### Fixed

- **A link to another session's page, or to the home, opens it.** An ordinary `<a href>` to the host's own page
  address — `…/page?session=<id>` or `…/home`, on any origin the reader reaches the host at — did nothing: the
  kernel sends every link outside the page to `navigation.openExternal`, which refuses the host's own origins, and
  the refusal was silent. The host now answers such a call as `pages.open` with that session (or the home): in
  place, with no dialog, the back button returning, and with `pages.open`'s own refusals (a deleted session is
  `not_found`). It works the same from a page opened on its own and from one shown inside another, on both hosts.
  Any other address of the host is still refused before a dialog, and other sites are still asked about first. A
  `path` or fragment in such a link is not carried yet: the page opens at its entry. Tests:
  `packages/pages-core/test/domain/scope.test.ts` (the address) and `test/serving/bridge.test.ts` (the dispatch).

## 1.12.0 (bb plugin) — 2026-10-25

The bb plugin's release of the 0.4.0 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.12.0`): contributed calls and page storage inside an
embed, the built-in home listing every project's sessions, and `pages.open { home: true }`, from pages-core.

## 0.4.0 — 2026-10-25

Three changes in pages-core, so both hosts carry them:
- inside an embed, contributed calls and page storage work for the embedded session (B-0124): spec 02 R4.48, 03
  R5.18a, 04's guide listing, 05 R3.25 and its threat table, 07 R5.49, 08 A99 and A200, decision U56;
- the built-in home lists every workspace's sessions (B-0123): spec 03 R5.12a, 08 A201, decision U57;
- a page can send the reader to the host's home (B-0126): spec 03 R5.29a, 05 R2.15 and R-S12, 08 A173 and A202,
  decision U58; and a page shown in the home may make 60 calls a minute (02 R4.49, 08 A203, decision U59).

`@unifedev/pages-core` 0.4.0, `@unifedev/claude-pages` 0.4.0, the bb plugin `@unifedev/thread-pages` 1.12.0.

### Changed

- **Inside an embed, a page's contributed capabilities and its `storage` work for the embedded session.** Shown in
  the built-in home's page view, or by a page of its own session, an embedded page calls its contributors'
  capabilities (e.g. `syns.*`) and `storage.get`, `storage.set` and `storage.setMany` as it would on its own address:
  the contributor is called with the embedded session, its workspace and the document's scope as caller, and storage
  is the embedded session's own. Shown inside another session's page, it gets its contributors' reads only; its
  storage and contributed writes answer `unavailable`, since that page could otherwise act as any session it reads. A
  page whose contributor's page script shows something else in place of the page (a Syns repository's workspace)
  therefore looks and works the same in the home and on its own address, and shows the same inside any page. The
  embedding page's kernel relays each such call with the embed's answer token, which the host checks was issued to
  that page; the calls count toward the embed's 30 a minute. `context.get` inside an embed lists what works there.
  Until now all of them were refused inside an embed with `unavailable`. Tests:
  `packages/pages-core/test/serving/contributed.test.ts` and `test/serving/storage.test.ts` (inside an embed),
  `test/runtime/kernel/embed.test.ts` (the relay), `test/runtime/protocol.test.ts`.
- **A session started from the home stays open.** It is no longer shown as "This session is not listed" after 30 s
  when the list has not caught up: its workspace is read at once, and the home says it is not listed only once the
  host answers that it is gone. Tests: `packages/pages-core/test/agent/home.test.ts`.

### Added

- **`pages.open({ home: true })` sends the reader to the host's home.** Beside `{ sessionId }`, it navigates the
  reader's view in place to the host's home address: the page designated as home while there is one, otherwise the
  built-in home page; Back returns. A page cannot reach the home any other way (top navigation is sandboxed, and
  `navigation.openExternal` refuses the host's own addresses), and a page that remembered the designated session's id
  broke when the home changed. Inside an embed it works right after the reader acts in it, as `pages.open` does.
  `{ sessionId }` and `{ home: true }` together, or neither, is `invalid_params`. Tests:
  `packages/pages-core/test/serving/bridge.test.ts`, `test/runtime/kernel/embed.test.ts`.
- **A page shown in the built-in home may make 60 calls a minute, not 30.** The home's main view is the page the reader
  opened there; at 30 a Syns workspace answered "Didn't open: rate_limited" when the reader flipped through files
  quickly. Elsewhere an embedded page keeps 30 a minute. Spec 02 R4.49, 08 §Limits (`homeEmbedCallsPerMinute`) and
  A203, decision U59. Tests: `packages/pages-core/test/runtime/kernel/embed.test.ts`.

## 1.11.0 (bb plugin) — 2026-10-23

The bb plugin's release of the 0.3.0 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.11.0`): contributors' page scripts, asked over the
plugin RPC `threadPagesPageScript`; `threadPage.onPageUpdate`, a page stopping its own session once the reader
confirms, and the shorter standing instruction, from pages-core.

## 0.3.0 — 2026-10-23

Four contract changes in pages-core, so both hosts carry them:
- contributors' page scripts (B-0111): spec 07 §A page script (R5.87–R5.94), 02 R4.1, 06 `contributors.pageScript`,
  08 `pageScriptBytes`, `pageScriptMs` and A192–A196;
- a page that shows its own new version (B-0112): spec 02 R4.66 and R4.33, 05 R2.18, R2.18c and R2.10's port note,
  04's guide listing, 08 A197–A199 and fixture 14;
- a page may stop its own session once the reader confirms (B-0113): spec 03 R5.28, 08 A49, decision U52;
- a shorter standing instruction (B-0114): spec 04 §The text, §It MUST convey, R6.17, R6.24 and A56, decision U54.

`@unifedev/pages-core` 0.3.0, `@unifedev/claude-pages` 0.3.0, the bb plugin `@unifedev/thread-pages` 1.11.0.

### Added

- **A contributor can give the documents a host serves a script of its own.** A contributor that declares
  `pageScript: true` is asked, each time a document is served (the page at its own address, and a page another page
  reads with `pages.read`), with the served session and its workspace (`null` on the built-in home), the document's
  path and the version the host already holds: `{ caller, documentPath, have } → null | { version, script? }`. Its
  script goes in right after the kernel, as `<script data-thread-page-contributor="<id>">`, ahead of the page's own
  scripts, in the host's contributor order. The text is held per contributor and version, so it crosses once per
  version; a script over 256 KiB, or one containing `</script` or `<!--`, is refused whole and logged; a contributor
  that does not answer within 2 s, throws or answers a wrong shape is left out of that serve and logged once. A
  contributor that does not declare the key is never asked: with none, every document is served exactly as before.
  bb: the plugin RPC `threadPagesPageScript`. Claude Code: a process gets `{ namespace, kind: "pageScript", … }` at
  its registered endpoint; a mod passes a third argument to `$.pages.contribute(declaration, handler, pageScript)`.
  The guide names a contributor that gives documents a script. Tests:
  `packages/pages-core/test/serving/page-scripts.test.ts` (who is asked, the order, home and embeds, the cache, the
  refusals, the time bound), the injection in `test/domain/document.test.ts`, each host's glue.
- **`threadPage.onPageUpdate(callback)`: a page that shows its own new version is handed it instead of being
  swapped.** While a callback is registered, a save of the shown document no longer loads a new frame: when the swap
  would have come (after the reader pauses typing, a sending form finishes, a dialog closes, or the page clears
  `setDirty`), the shell fetches the new page and the callback gets `{ html, revision, documentPath }`, `html` being
  the page as served without the host's own scripts (the kernel, the contributors' page scripts, an injected
  `<base>`). The document keeps its state, and its calls and answers are from then on written against the new
  revision, under the renewed action token. It returns a stop function; a callback that throws is logged and called
  again on the next save; a hand-over the document does not take within 4 s, or a page the shell cannot fetch, is a
  swap as before. Another document, Back and Forward and reloads load as before. An embedded page that calls it is
  kept current in its embed the same way. A page that never calls it is swapped exactly as before. The guide lists it.
  Where own files are served by URL (Claude Code), the handed page names each of its own files with the file's
  version in the address (`big.png?pages-v=…`), so an image, stylesheet or script the agent changed under the same
  name shows its new version in the page that stays; `pages.read` does the same there, for embeds.
  Tests: `packages/pages-core/test/runtime/kernel/page-update.test.ts`, `test/runtime/shell/page-update.test.ts`,
  the embed cases in `test/runtime/kernel/embed.test.ts`, `test/pages/inline.test.ts`'s versioned own files;
  fixture 14 in the browser runner; `test/browser/page-update-files.mjs` (`pnpm test:page-update-files`).

### Changed

- **Every new session gets a shorter standing instruction: "Your page", about 850 bytes, in place of "The page is the
  conversation" (2,585).** It says where the page is: a new placeholder `{root}` names the page's folder in the
  host's words (bb: `` your thread storage, `$BB_THREAD_STORAGE` ``; Claude Code: `` the folder init prints as
  `Root` ``), and it is filled in an operator's own text too. What the text no longer says is in the guide: a new
  section *What the page is for* (the first time there is no file; read before editing, saving publishes; a page
  that would suit another task is not finished; answer where they read; costly assumptions; report failures
  plainly), and *One agent, one page* in full, as before.
- **A page may stop its own session, once the reader confirms** (spec 03 R5.28, 08 A49, decision U52).
  `sessions.stop` on the page's own session used to be refused before any dialog (`invalid_params`), so a chat on a
  page could not offer Stop while its agent worked. It now shows the host's usual dialog, naming it as this page's
  session ("Stop this page's own session, “‹title›” (‹id›)?"); Confirm stops the running turn (bb `threads.stop`;
  Claude Code aborts the live turn, and the session takes the next message), Cancel rejects with `cancelled` and
  stops nothing. A page alone still cannot stop the turn that reads it: unconfirmed, forged or replayed, the call
  stops nothing. `sessions.send`, `sessions.archive` and `sessions.respond` still refuse the own session. Tests:
  `packages/pages-core/test/serving/bridge.test.ts` (11a) and `hostile-page.test.ts` ("Forge or replay a
  confirmation"), both failing on 0.2.4. Fixture 06 A49 is now a manual button, as A46 is (a confirmed call cannot
  run headless).

### Versions

- `@unifedev/pages-core` 0.3.0; `@unifedev/claude-pages` (`package.json`, `plugin.json`) 0.3.0;
  `@unifedev/thread-pages` 1.11.0.

## 1.10.3 (bb plugin) — 2026-10-14

The bb plugin's release of the 0.2.4 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.10.3`). What changes for bb is the shell's Back and
Forward fix, from pages-core; no bb host code changed.

## 0.2.4 — 2026-10-14

A shell fix in pages-core (B-0105), so both hosts carry it: `@unifedev/pages-core` 0.2.3, `@unifedev/claude-pages`
0.2.4, the bb plugin `@unifedev/thread-pages` 1.10.3. No protocol change: spec 01 R1.12f, R1.12g and 08 A149 already
say what Back and Forward do; the shell now does it.

### Fixed

- **Back and Forward show the document of the entry they land on.** Opening another document of the page by a link
  pushed a history entry that named the document being left, not the one opened: the shell wrote the entry before the
  new document became its current one. So after a → b → c, Back showed a under the address of b, and Forward showed
  each entry's predecessor (claude-pages 0.2.3 and thread-pages 1.10.2, Chromium and WebKit). Each entry now names
  its own document, query and fragment. Steps faster than the host answers land right too: Back then Forward before
  the host has answered for the middle document used to show that document under the last one's address; the shell
  now compares against the document it is heading to, the newest step wins and a late answer is dropped, and a
  fragment move from the document being left no longer rewrites the new entry. Tests: `packages/pages-core/test/runtime/shell/install.test.ts` (the entries
  a link pushes; fails on 0.2.3's shell) and `pnpm --filter @unifedev/pages-core test:history`, a browser test on the
  reference server that clicks a → b → c?scope=x and steps Back, Back, Forward, Forward and `history.back()` in
  Chromium and WebKit, then the same with a host slow to answer for one document (on 0.2.3's shell 8 of the first
  16 steps fail; all pass now).

### Versions

- `@unifedev/pages-core` 0.2.3; `@unifedev/claude-pages` (`package.json`, `plugin.json`) 0.2.4;
  `@unifedev/thread-pages` 1.10.3.

## 0.2.3 — 2026-10-13

A Claude Code host fix (B-0001). No protocol change, no pages-core change (`@unifedev/pages-core` stays 0.2.2), no
bb host change (no bb release from this tag).

### Fixed

- **claude-pages CLI: output read through a pipe is whole.** `unife-pages guide` (and every other role) exited
  right after writing its answer; on a pipe, as an agent's shell tool reads it, the write is asynchronous and the
  exit dropped all but the first 64 KiB: the guide stopped inside "Capabilities from contributors", so the
  contributors' methods, the errors, what a page cannot do and the limits never reached the agent (98,300 bytes into
  a file, 65,536 through a pipe, 3 of 3 runs on Claude Code 2.1.296). The CLI now exits once stdout and stderr have
  drained. Test: `packages/claude-pages/test/cli/pipe.test.ts` runs the built CLI's `guide`, `status` and `init`
  into a file and through a pipe and compares the byte counts (fails on 0.2.2: 65,536 against 71,332).

### `@unifedev/claude-pages`

- `package.json` and `plugin.json` version 0.2.3.

## 1.10.2 (bb plugin) — 2026-10-11

The bb plugin's release of the 0.2.2 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.10.2`; the marketplace entry's range `^1.3.1` reaches
it). What changes for bb is the built-in home (the hub) and the shell's grants refresh, both from pages-core; no bb
host code changed. Root `pnpm check` on the release commit passes.

## 0.2.2 — 2026-10-11

The built-in home becomes a hub in the host's look. No protocol change, no host code change; reviewed in two design
and three code rounds (findings fixed with tests that fail before each fix).

### Changed

- **The built-in home page is a hub in the host's look** (`packages/pages-core/src/home/builtin-home.html`, still one
  file, only `window.threadPage`). A sidebar of sessions by workspace with state glyphs, unread marks and sub-agents
  folded under their parent; a session opens as its page embedded in the main area or as a chat (transcript, question
  and approval cards, composer with files, Stop); New session is a composer with workspace (Add a folder…), model,
  effort and permission mode; search with an Archived filter; Unsent drafts and Page permissions from the footer;
  phone layout with a drawer; light and dark. Every control is feature-detected from the roster. "Open the page on
  its own" uses `pages.open` in place: a tab opened from the sandboxed home has no reader credential (measured).
  When a host's session list fails validation (`invalid_result`, seen on the Claude daemon: a row with an empty
  workspace id), the hub reads workspace by workspace, keeping each workspace's last good rows and holding its share
  of the budget near 40 calls a minute. The list loads in pages of 50 that halve on `response_too_large` (a page of
  200 real rows is over the 64 KiB bound), with "Show more sessions". In page view a strip says when the session waits
  on you or is not running in its host; a running turn can be steered (`sessions.send` `mode: "steer"`).
  Search reaches every session (it pages through the rest of the host's list while a query is typed). Every call the
  hub makes goes through one budget guard: at most 60 a minute and 4 at once, the reader's own actions first, polls
  paused while the tab is hidden; tests assert the bound over five simulated minutes of the worst cases.
  Tests: `test/agent/home.test.ts`.

### Fixed

- **pages-core shell:** after the reader grants a page the right to answer, the next poll goes without
  `If-None-Match`, so the home's Page permissions list shows the new pair without a reload
  (`src/runtime/shell/poll.ts`, `install.ts`; test in `test/runtime/shell/poll.test.ts`).

## 1.10.1 (bb plugin) — 2026-10-10

The bb plugin's release of the 0.2.1 tree below under the released identity (`@unifedev/thread-pages`, plugin id
`thread-pages`, repository `unifedev/bb-thread-pages`, tag `v1.10.1`; the marketplace entry's range `^1.3.1` reaches
it). What changes for bb is U50: `context.get`'s `session.settings` carries the thread's current model, reasoning
level and permission mode as provider ids, read from `threads.defaultExecutionOptions` on `sessions.get`; snapshot
rows carry no `settings` (one SDK call per row per poll is not paid). Review: `reviews/current-settings.md`. Root
`pnpm check` on `main` after the merge (`175a86b`): 101 files, 671 tests passed, 1 skipped.

## 0.2.1 — 2026-10-10

One decision of the owner's (U50, from owner test 4 finding 5: "always my reasoning") in the protocol
`bartsoj/unife-pages` (spec 03 R-C10 and R5.11d, 04 R6.24, 06 R-P2, 08 A191), on branch `current-settings`, reviewed
in `reviews/current-settings.md` (`fb73724`: ship-after CS-1, CS-2; after `b942da6` with CS-1…CS-4 applied: ship) and
merged as `175a86b`. `PROTOCOL_VERSION` stays 1: the new field is optional on both reads. Root `pnpm check` on the
merge: 101 files, 671 tests passed, 1 skipped.

### Added

- **A page reads the session's current settings (U50).** `context.get`'s `session` gains `settings?: { model?,
  reasoningLevel?, permissionMode? }` and `sessions.snapshot` rows the same field: the session's current values as the
  host knows them, in the ids `providers.list` uses; a field the host cannot tell is absent, never guessed. The guide's
  "Settings for the next turn" tells a composer to start from them. `SessionRecord.settings?` on the provider contract
  (06 R-P2); `knownSettings` in `@unifedev/pages-core`'s `serving/bridge/handlers/settings.ts` bounds what is
  projected. On **bb**, `sessions.get` reads
  `threads.defaultExecutionOptions` for all three (snapshot rows carry none: one SDK call per row per poll is not
  paid). On **Claude Code**, the mod reports the model (`$.config.list()`'s alias, `$.session.model()`'s id) and the
  effort from the `Set effort level to …` line any `/effort` prints — the person's in the terminal or its own — at
  hello, on every such line and at each turn's end; the daemon maps them to the roster's ids (an alias the roster
  cannot express, `opus[1m]` or `opusplan`, leaves `model` absent); `permissionMode` is never reported (the only
  config row is the person's default, not the session's mode — probe on 2.1.296, `claude-pages/NOTES.md` "Current
  settings"). The guide: a composer starts from `session.settings`; a field absent there starts with no value
  chosen and travels only when the reader picks one.

### Fixed

- **CS-1 — the person's `/effort` line reaches the record (Claude Code).** The mod took `reasoningLevel` only from its
  own `/effort` run, so a level a page had set stayed reported after the person typed `/effort low` in the terminal —
  the inversion U50 was decided against. Now `noteSettingLine` in `claude-pages/src/mod/bridge-loop.ts` reads every
  `Set effort level to <level>` command-door line, whoever ran the command, and the `session.append` hook posts the
  settings at once on a `Set effort…` or `Set model…` line (the model line only triggers the re-read of
  `$.config.list()` / `$.session.model()`; nothing is parsed from its display name). `/effort auto` leaves the level
  absent (not a roster id).
- **CS-2 — no default stands in for an absent field.** The guide (`@unifedev/pages-core` `agent/guide.ts`, pinned in
  `guide.test.ts`), spec 04 R6.24 and the Claude host statement XC15 now say: a field absent from `session.settings`
  starts with no value chosen — an "as it is now" choice or the control left blank — and the reply carries it only when
  the reader picks a value; never a list's first id, never the provider's `default` (`reasoningLevels` carry none).
- **CS-3 — an alias the roster cannot express leaves `model` absent** (`claude-pages/src/daemon/providers.ts`):
  `opus[1m]`, `opusplan`, `best` and a bare `[1m]` id no longer label the session with its 200k family; the plain full
  id's family is used only for `default` or no alias.

### `@unifedev/pages-core`

- `PAGES_CORE_VERSION` 0.2.1. `domain/capabilities/specs.ts` (the optional `settings` on `context.get`'s session and on
  snapshot rows), `host/provider.ts` and `host/index.ts` (`SessionRecord.settings`, the `SessionSettings` type),
  `serving/bridge/handlers/context.ts`, `handlers/sessions.ts`, `handlers/settings.ts` (`knownSettings`),
  `agent/guide.ts`. Tests: `test/serving/bridge.test.ts`, `test/agent/guide.test.ts`.

### `@unifedev/claude-pages`

- Plugin 0.2.1 (`plugin.json`, `PLUGIN_VERSION`). The mod's `postSettings` (`src/mod/bridge-loop.ts`, `register.ts`,
  `state.ts`; `shared/protocol.ts` `SettingsBody`) and the daemon's `/v1/sessions/:id/settings` route under the
  session's bearer (`daemon/control/api.ts`), `currentSettings` mapping to roster ids (`daemon/providers.ts`), the
  registry entry and `toRecord` (`daemon/registry.ts`, `daemon.ts`). DESIGN §C "Current settings", D-C14; NOTES
  "Current settings" with the 2.1.296 probe. Tests: `test/mod/mod.test.ts` "reports the current settings",
  `test/daemon/control.test.ts` "settings report (U50)". Bundles rebuilt.

## 1.10.0 (bb plugin) — 2026-10-10

The bb plugin's release of the 0.2.0 tree below, under the released identity: package `@unifedev/thread-pages`, plugin
id `thread-pages`, display name "Thread Pages", repository `unifedev/bb-thread-pages`, the Community marketplace entry
`thread-pages`. The owner's decision (`unife-bb-plugin/docs/DECISIONS.md` D47): the switch from the 1.9.0
implementation to this one is a **plugin update** with no backward compatibility, and the version is **1.10.0** —
a minor, so that the marketplace entry's range `^1.3.1` reaches it without a marketplace PR — although the release is
breaking for everything but the pages themselves. Root `pnpm check` on the branch: 102 files, 666 tests passed, 1 skipped. Nothing in `@unifedev/pages-core` or `@unifedev/claude-pages` changes in this release.

### Breaking

- **1.9.0 → 1.10.0 is a different implementation under the same id.** Kept: the pages (`$BB_THREAD_STORAGE/index.html`
  is a file), the five settings by name and value (an unedited 1.9 instruction text reads as the built-in one), the
  contributor RPC methods and the caller id. Gone: `bb thread-page` (the command is `bb pages`), the bar and every
  bar-era behaviour (0.2.0 Breaking below), the `homeSessionId` setting (the home designation is `bb pages home`), and
  every kv row 1.9 wrote: offline copies (`cache:*`), storage pages (`state:*`), grants (`grants:v1`) and the signing
  key (`signing-key:v3`) are **deleted once on the first start** by `src/migrate.ts`, guarded by the marker
  `pages-core:migrated-from:thread-pages-1`, with one `info` line giving the count; `pages-core:*` is never touched. A
  reader is asked for embed grants again once; a page's `storage` starts empty; a link 1.9 minted is re-minted on load.
- **The seed placeholder is `{title}`.** A `pageSeedHtml` from 1.9 carries over by value, but 1.9's `{{TITLE}}` and
  `{{DATE}}` now render literally: edit the seed to `{title}`; there is no date placeholder. A seed equal to one of
  1.0.3–1.2.0's shipped defaults reads as "no seed", like an instruction text equal to a shipped default reads as the
  built-in text (`PAST_SEED_DEFAULTS`, `PAST_INSTRUCTION_DEFAULTS` in `src/settings.ts`: all of 1.9's hashes carried).

## 0.2.0 — 2026-10-09

The round after the `v0.1.0` tag (`fc4681e`, the owner's, 9 October 2026): four decisions of the owner's (U46–U49)
and two of the lead's (U44, U45) in the protocol `bartsoj/unife-pages`, and a fix round from the owner's testing on
Claude Code. Each branch had its independent review before it merged (`reviews/README.md`: `contributor-workspace`,
`fix-round-2`, `reply-settings`, `sign-in`, `no-shell`; each closed with `ship`). The tag is the owner's:
`RELEASE-0.2.0.md` has the commands. Root `pnpm check` on the release tree: 100 files, 652 tests, 1 skipped; the
browser fixtures 01–12 re-run on it in Chromium, WebKit and Firefox under both strategies with 0 unexpected FAIL rows
(`1606d09`).

Fix round 3 (branch `fix-round-3`, merged `a998fec` before the tag): the owner's fourth Claude Code test, 10 October 2026 (`packages/claude-pages/NOTES.md`
"Owner test 4"). No protocol change; `PROTOCOL_VERSION` stays 1. Root `pnpm check` after the merge: 663 tests.

### Breaking

For hosts that mount `@unifedev/pages-core` and for pages that read the shell's envelopes; readers and page authors
see wording and layout changes only.

- **`MountOptions.hostName` removed** (U49, NS-12). The shell draws no "Open in <host>"; both plugins stop passing it.
- **`ShellConfig`** loses `actions`, `hostName`, `notice` and `isHome`; gains `builtinHome` (set by the home route
  alone, NS-1). **`KernelConfig`** gains `swapIdleMs`. **`GrantSummary`** gains `from`/`fromTitle` (the home's list
  covers every pair on the host).
- **`ChromeActionBody` is cut** to `declined` and `revokeGrant` (now with `from?`, accepted under the home's token
  alone); `pin`, `open`, `markRead`, `archive` and `revokeAllGrants` are gone from `/chrome-action` — the home page's
  rows call `sessions.openHost`, `sessions.markRead` and `sessions.archive` as capabilities. `/chrome-action` may
  answer `{ ok: true, opened: false, notice }` (U46).
- **Kernel↔shell protocol** (`@unifedev/pages-core/runtime`): `thread-page:update-available` → `thread-page:update
  { available }`; `thread-page:apply-update` gone (the swap is deferred, not offered); `thread-page:dirty` carries
  `custom`; new `thread-page:typing`, `thread-page:session-state`, `thread-page:draft-discard`,
  `thread-page:grant-revoke`, `thread-page:drafts`, `thread-page:grants`; `thread-page:restore` may carry
  `leftovers`. `UPDATE_OFFER_LABEL` is replaced by `UPDATE_DEFERRED_STATUS`; `FORM_GONE_STATUS` points at the home
  page.
- **The 19th fixed error code, `settings_unsupported`** (U47; `reason: "settings"`, `detail.unsupported: string[]`,
  HTTP 400). `ProviderError.code` gains `unsupported` with `detail`.
- **`providers.list` rows must carry `settings`** (`ProviderChoice.settings: { model?, reasoningLevel?,
  permissionMode? }`, each `"turn" | "session"`); a model may list `reasoningLevels`. `ProviderHost.send` takes a
  fifth argument `settings?: ReplySettings` and returns `settings?: AppliedSettings` (06 R-P3a);
  `SessionRecord.providerId?` names the provider a session runs on.
- **`ContributorHost.workspaceOf(sessionId)` is required** (U44); every `ContributorCall.caller` carries
  `workspace: { id, path, machine } | null`.
- **`sessions.openHost` may answer `{ opened: false, notice }`** (U46) through the provider, the capability and
  `/chrome-action`; a page that treated anything but `{ url }` / `{ opened: true }` as an error must take it.
- **Claude Code contributors declare themselves in `unife-pages.json`** (`{ "contributor": { namespace, process,
  args? } }`, U45); `contributes.namespaces` in a plugin manifest is no longer read.
- **Limits** gain `swapIdleMs` (3 s) and `environmentsPerWorkspace` (64, PC-18); `Placement.slot` is any declared
  slot name.
- **claude-pages' home layout**: `readers.json`, `bootstrap.json` and `kv/` live in the daemon's private directory
  `~/.unife-pages/daemon/` (0700); a 0.1.0 install is moved on the next daemon start (below).

### Upgrade

**Claude Code** (loaded through `CLAUDE_CODE_PLUGIN_DIRS` or `--plugin-dir`): rebuild (`pnpm build` at the root; the
bundles under `plugin/` are committed, so a pull is enough), then `node packages/claude-pages/plugin/bin/unife-pages.js
daemon stop` — the next session starts the 0.2.0 daemon, which on that first start moves the loose `readers.json`,
`bootstrap.json` and `kv/` into `~/.unife-pages/daemon/`, keeping every signed-in reader and the signing key (a loose
copy a 0.1.0 daemon recreated beside it is left and logged, FR-5). Sessions that were running under 0.1.0 keep the old
hooks module until they end; the bridge protocol is unchanged (`PROTOCOL_VERSION` 1). Readers on this machine sign in
with the **Sign in** button on the first page they open (U48); a phone still takes `open --print`. If a 0.1.0 session's
`tool.check` refused the agent its own page root, that is gone: only the socket and `daemon/` are off limits.

**Pages** need no change: the bar is gone, so a page that relied on the bar's title, status line, Update button,
Drafts panel or Reload must show its own (`data-thread-page-session`, `data-thread-page-update`, the forms' status
lines; the guide's "Around your page" says how); `threadPage.version` stays `1`.

### `@unifedev/pages-core`

- **U49 — the host draws no chrome around the page** (branch `no-shell`, the owner's decision; spec 02, 04, 05, 06,
  08; `reviews/no-shell.md`, reviewed `2221f3b`, deltas `582599e` and `35fe99c`, final verdict ship):
  - The bar goes entirely: Home link, visible title, working dot, status line, "Page changed — Update", Pin, Open in
    host, Mark read, Archive, the Grants panel, the Drafts panel, Reload. The frame fills the viewport; `<title>`
    alone carries the session's title. A `#tp-notice` strip at the bottom has no height and no content except while
    the host has a line a dead page cannot show (deleted, expired, stopped reloading, unreachable host, blocked tab,
    voice failure, still loading); the 1 s "Loading the new version…" hint is dropped.
  - Session state and read-only reach the page as attributes the kernel keeps:
    `data-thread-page-session="working|idle"` on `<html>` and on every captured form,
    `data-thread-page-readonly="offline|archived"` on `<html>` (the `<aside>` banner is gone); while the session
    works, the host's `workingLabel` is each captured form's standing status (blank = nothing);
    `Sending…`/`Queued`/`Sent`/notices win while they show and clear on the next state change; read-only text wins
    over all. The shell posts `thread-page:session-state { working, label }` on connect and on each change of the
    poll's working header.
  - The update offer becomes a **deferred swap**: a new revision is swapped at once unless the reader is typing (a
    text control focused and an `input` within `swapIdleMs`, 3 s), a submission is pending, the page holds
    `setDirty(true)` or the confirm dialog / recorder is open; while deferred the kernel sets
    `data-thread-page-update="available"`, fires a `thread-page:update` DOM event and writes "This page has a newer
    version — it appears when you pause typing; your text is kept." into every touched or focused dirty form's
    status (NS-10); the deferred revision is not kept loaded (R2.18a). A hidden tab swaps past typing and dirt, never
    past a pending submission or an open dialog. The same rule inside embeds (the in-embed Update aside is gone).
  - The built-in home page: every row keeps Open in host (a U46 `{ opened: false, notice }` is shown in the row),
    Mark read/unread, Archive; each row lists its grant pairs with Revoke; an **Unsent drafts** section lists what a
    page's shell could not restore (`localStorage` `up:leftovers:<session>`, one entry per field with a stable id,
    read-modify-write, bounded in the session's 1 MiB with a notice; Copy and Discard; NS-3, NS-7). These duties
    ride `ShellConfig.builtinHome`, set by the home route alone — a designated agent page is served as any page and
    sees no other session's drafts (NS-1); `/home?builtin=1` keeps the built-in home reachable. The stale-home notice
    is in the home document (`<p data-thread-page-notice>`); the empty-page sentence is in the empty document.
  - Review fixes: the hold is re-checked after the flush, at `restored` and at the timeout (NS-2); a withdrawn
    revision lets a newer one be announced (NS-4); a newer revision during a load restarts it (NS-5); an edited
    `contenteditable` holds the swap while focused (NS-6); an error status stands across a state change and clears
    on the reader's next input (NS-8); no strip line at a hidden-tab timeout (NS-11); stale bar wording (NS-9); a
    page's `storage`-event reconcile is prune-only, so two tabs of one page converge (NS-14).
  - Guide: a new "Around your page" section with the owner's text; every mention of the bar, the Update button, the
    Drafts panel and Reload replaced; the limits table gains "Swap while typing". `check-neutral` and the bundle
    checks pass. The browser fixtures ran in Chromium, WebKit and Firefox under both strategies with 0 unexpected
    FAIL rows (`test/browser/EXPECTATIONS.md` regenerated). Verified in headless Chromium against a plain page over
    the dev server: the frame fills the viewport with nothing drawn, the working label in the forms' status, the
    deferred swap while typing, the swap after the pause with the text and caret kept, the home page's row actions.
- **U47 — a reply may name the next turn's model, reasoning level and permission mode** (branch `reply-settings`,
  the owner's decision; spec 03 R-C9, R5.41c, 06 R-P3a, 08 A189–A190; `reviews/reply-settings.md`, reviewed
  `562e074`, delta `6dbdf56`, verdict ship): `session.reply` takes `settings: { model?, reasoningLevel?,
  permissionMode? }`, applied to the next turn, never a running one; the result echoes each field's scope. A field
  the session's provider row does not name in `settings`, or a value it does not list, fails the whole call before
  delivery with `settings_unsupported` (`reason: "settings"`, `detail.unsupported`). `permissionMode` is confirmed
  per call like a decision. `providers.list` rows carry `settings` and a model may list its own `reasoningLevels`;
  the guide's "Settings for the next turn" words the control by scope. Review fixes: an embedded refusal carries
  `reason` and `detail`, an empty `settings` is dropped before `pages.answer`, the mode is shown whole in the
  confirmation (RS-5, RS-6, RS-11).
- **U46 — `sessions.openHost` may answer `{ opened: false, notice }`** (branch `fix-round-2`; `reviews/fix-round-2.md`,
  reviewed `6d2a3fe`, delta `f17f191`, verdict ship): passed through the capability (03 R5.31b) and `/chrome-action`
  (05); the shell shows the notice (`[data-tp=action-notice]`, 8 s).
- **U44 — `caller.workspace` in every contributed call** (merge `064adf3` of `contributor-workspace`;
  `reviews/contributor-workspace.md`, reviewed `d1d7797`, delta `cc0af85`, verdict ship): `caller` gains `workspace:
  { id, path, machine } | null`, supplied by the provider through `ContributorHost.workspaceOf(sessionId)`; `null`
  from the home page.
- **PC-17 / PC-18** (from `reviews/pages-core-0.1.0.md`): the model-list cut is stated identically in the guide,
  08 §Limits and 03 ("a longer list is cut to the first N in the host's order, the default kept"); the same bound
  now applies to a workspace's environments (`environmentsPerWorkspace` 64).
- **Regression found by the live checks (`3d6db95`) and fixed on branch `home-tdz`** (`550939a`, merged before the tag
  after its delta review): the built-in home document's `thread-page:grants` / `thread-page:drafts` listeners called
  `render()` before the `let workspaces, sessions` they read, so the home logged `Cannot access 'workspaces' before
  initialization` on load and lost its first grants/drafts render until the sessions watch redrew; the two are
  declared before the listeners.
- `status` no longer says pages link to the built-in home (`c38acfd`); the fake provider reports its real
  instruction slot (`2fa5986`).
- 71 test files, 455 tests.

### `@unifedev/claude-pages`

- **U48 — the daemon signs a loopback browser in on the first click, without a terminal** (branch `sign-in`, the
  owner's decision; `reviews/sign-in.md`, reviewed `0ee5058`, delta `42b8c92`, verdict ship; NOTES "U48"): an
  unauthenticated navigation to `/page` or `/home` on a loopback Host gets the daemon's own one-button page (no
  script, `default-src 'none'`, no-store); its `POST /sign-in` sets the same 30-day cookie in the same tab and lands
  on the page asked for — only for a loopback Host, a loopback peer, no `Forwarded`/`Via`/`X-Forwarded-*`/`X-Real-IP`/
  `CF-Connecting-IP` header (SI-1, SI-10) and `Sec-Fetch-Site: same-origin`, else 403; `to` is printable ASCII only
  (SI-2); a live reader is reused and live sessions are capped at 32 (SI-3). A declared remote origin gets the `open
  --print` instruction instead; the bootstrap path (U30/U37) is unchanged; a fetch keeps the server's 401. The agent's
  `tool.check` denies Bash naming the listen origin as a URL or a `Host:` header, `/sign-in` on a loopback name or
  `unife-pages open` as an invocation (SI-4); `daemon status` lists the reader sessions (when, via, until). Host
  statement: the reader-auth row and XC13; spec 05 R-S8's bootstrap sentence. Verified in Chromium through the
  agent-browser on a second daemon, and against the running daemon on this machine after the merge
  (`test/e2e/screenshots/REPORT.md`, `3d6db95`: the button page with no script, the same tab landing on the home, no
  button on a second visit). The CLI's `open` line says what it is for — a phone or another machine (`c38acfd`).
- **U47**: `model` and `reasoningLevel` as `session` — the mod runs `/model` and `/effort` before the submit once
  idle, a `classic.PreModelSwitch` hook allows its own `requested_model` (RS-14); `permissionMode` absent. The mod
  keeps every delivery id in flight until its ack and runs settings deliveries one at a time, re-checking for a
  running turn (RS-2, RS-3); a `/model` or `/effort` that fails submits nothing — the delivery is acked as failed,
  the daemon logs it, keeps it on the session (`status`, `daemon status`), answers an open call
  `settings_unsupported`, and the person is told in the transcript (RS-4; residual in U47 and XC14); only a `Set …`
  answer counts as the setting taking (RS-17, `8be9423`). `$.command.run` and the hook were verified by a `-p` probe
  on 2.1.295; an interactive session and `--bg` were not.
- **Fix round 2** (the owner's findings; NOTES "Fix round 2"; `reviews/fix-round-2.md`):
  - The agent's `tool.check` no longer refuses the session's own page root: it denies only the control socket (as a
    path) and the daemon's private directory — every spelling of the home with a `daemon` segment or the socket,
    Bash and path tools alike (FR-2, FR-3); its wording names the page root as the agent's (FR-4). The private
    directory holds `readers.json`, `bootstrap.json` and `kv/`; a 0.1.0 install's loose copies are moved there on
    the next daemon start, a copy left beside is logged (FR-5).
  - "Open in Claude Code" on a session live in a terminal shows "This session is already open in your terminal."
    inline instead of a 503 (U46).
  - A Claude Code session inside a bb thread (`BB_THREAD_ID`) gets no page from claude-pages: no instruction section,
    `init` prints SKIP naming the bb thread and `bb pages init` (FR-6), the daemon marks it ineligible; the daemon
    and everything it starts (`claude --bg`, declared contributors) run without the starting session's `BB_*`
    variables (FR-1).
- **U45 — daemon-supervised process contributors** (`contributor-workspace`): a Claude Code plugin declares
  `{ "contributor": { "namespace", "process", "args"? } }` in a `unife-pages.json` in its folder; the daemon
  (`src/daemon/supervisor.ts`) scans installed, enabled user-scope plugins and every `--plugin-dir` a session reports,
  spawns `node <process>` with `UNIFE_PAGES_HOME`, `UNIFE_PAGES_CONTROL_SOCKET` and a per-process token that alone
  may hold the declared namespace, restarts with backoff (1 s → 60 s), and stops it when the plugin goes, is
  disabled, or the daemon stops; `daemon status` lists each.
- **U44**: `workspaceOf` answers with the session's cwd.
- **U49**: `hostName` no longer passed at mount; the home page shows Open in Claude Code alone for a row (no
  archive, read state or pin on this host, XC5).
- The daemon reads its version from `plugin.json` (`daemon 0.2.0 pid …`); the hooks module reports `0.2.0` at attach.

### `@unifedev/claude-pages` — fix round 3, 2026-10-10

- **A reply's model or reasoning level from the page is delivered again in an interactive session.** 2.1.296 answers
  `$.command.run` with `{ text: undefined }` and prints the command's line into the transcript; the 0.2.0 mod read that
  as a refusal ("the command answered no text") and submitted nothing — after `/model` had already switched. The mod
  now takes the line from the transcript (`session.append`, `door: "command"`, up to 0.5 s — two waits fit inside the
  daemon's 1.5 s ack wait, so a refusal still reaches the page's open call), and with no line judges `/model` by the
  session's own model (`$.config.list()`'s `model` row or `$.session.model()`, equality only); `/effort` without a
  line stays a refusal. `Model '<name>' not found` (2.1.296) is a refusal like `Unknown model`. Note: an interactive
  Claude Code saves a `/model` or `/effort` as the person's default for new sessions; a model picked on the page does
  the same.
- **"Open in host" for an ended session opens a terminal again.** The daemon answered a `claude://` Desktop deep link
  when `/Applications/Claude.app` existed; the shell navigates to http(s) and `/`-relative addresses only, so nothing
  happened and nothing was logged. The daemon now opens the window itself (`claude --resume <id>` in the session's
  folder; `claude attach` for a background one), awaits the `osascript`, and when macOS refuses the automation opens
  Claude Code's `claude-cli://open?cwd=…&q=/resume <id>` link (no permission needed; the handler registers on the
  first interactive prompt) and answers `{ opened: false, notice: "… press Enter there." }`; when neither is possible
  the reader gets the command to run and the permission to grant (System Settings › Privacy & Security › Automation).
  An osascript waiting on the permission dialog is one per session and killed after 60 s. Failures are `warn` lines in
  the daemon log. `DaemonOptions.opener` injects the opener in tests.
- **`tool.check` no longer denies a Bash command for a `daemon` directory that is not the home's** (`src/daemon/open.ts`
  beside `~/.unife-pages/daemon.log` was refused as the private directory; the owner's agent could not finish its look);
  the private-path rules match case-insensitively (APFS default).
- `dollar.ts`: `session.model()`, `config.list()`; the `command.run` note says what each host mode answers.

### `@unifedev/pages-core` — fix round 3, 2026-10-10

- `sessions.openHost`: a provider URL the shell cannot navigate to (anything but `/`-relative or http(s)) answers
  `{ opened: false, notice: "This host gave an address the page cannot open." }` and logs a `warn`, instead of
  `{ opened: true }` with nothing happening. The fake provider gains `setOpenHostUrl`.

### Open after this version

- `reviews/reply-settings.md` RS-18/RS-19 and `reviews/sign-in.md` SI-7 (the first look) are notes; XC4 and the
  cookie row's XC12 wait as the owner's host-statement texts (`packages/claude-pages/NOTES.md`).
- The e2e's session side is still a fake mod, not the hooks module in a live Claude Code; Desktop loading is
  unverified (XC6). Two fresh `claude -p` sessions in a neutral project under the standing instruction wrote a
  whole document with one form and nothing about a bar (`verify/scenarios/results/`, `c38acfd`).

## 0.1.0 — 2026-10-09

First cut of the monorepo: one host-neutral server and two host plugins, re-derived from the archived
implementations against the protocol in `bartsoj/unife-pages`, each reviewed before this version was set.
Tagged by the owner as `v0.1.0` at `fc4681e` on 9 October 2026; nothing published.

### What each package is

- `@unifedev/pages-core` (`packages/pages-core`) — the reference server. The domain (tokens, challenges, grants,
  budgets, submissions), the browser runtime (kernel and shell, bundled into `src/generated/`), serving (the page,
  document, file, submit, bridge and home routes), pages, the agent instruction and guide, the built-in home
  page. Knows no host: a host mounts it through the serving, provider and contributor contracts (spec 05–07).
- `@unifedev/claude-pages` (`packages/claude-pages`) — the Claude Code plugin. The hooks module (the mod: a
  `ProviderHost` in process), the daemon (`ServingHost`, the session registry, a durable delivery queue, reader
  auth over a loopback cookie), the bridge between them, and the `unife-pages` CLI for the agent.

### What is verified

- pages-core: 70 test files, 442 tests (Node and jsdom) green; the browser fixtures 01–12 under both file
  strategies (by-url, carried) in Chromium 156, WebKit 27.2 and Firefox 157 with 0 unexpected FAIL rows
  (`packages/pages-core/test/browser/EXPECTATIONS.md`); re-run on the tagged tree after the PC fixes in all three
  engines at once, and the regenerated record is byte-identical to the committed one. `build-runtime --check` and
  `check-neutral` pass.
- claude-pages: 5 files, 34 tests green (one opt-in test, the real `claude --bg`, ran once); `claude plugin
  validate` passed; the loopback end-to-end (`test/e2e/EXPECTATIONS.md`): the built daemon with the core inlined,
  fake sessions attached through the control socket as a bridge would, fixtures 01, 06, 11 and 12 in Chromium,
  WebKit and Firefox with 0 unexpected FAIL rows; and a real `claude -p` probe recorded in its NOTES.
- echo-contributor: 13 tests green through both hosts' loaders; `claude plugin validate` passed with two
  warnings (`contributes` is the field the claude-pages daemon reads for namespaces; no author).

### What the host statements mark absent

- Claude Code (`unife-claude-plugin/HOST-STATEMENT.md`): no transcription, Dictate hidden (XC1); a reader's file
  reaches the agent as a path, not a native attachment (XC2); workspaces derived from cwds, no browsing or
  creating folders (XC3, XC5); no `sessions.archive`, `markRead` or pin (XC5); plan approval and elicitation are
  waits of kind `other`, answerable in the terminal only (XC8); `--bg` sessions start queued turns late (XC7).
  Two statement texts are prepared in `packages/claude-pages/NOTES.md` and wait for the owner: XC4
  (`sessions.stop`) and the cookie row with the new XC12 (`SameSite=None` on the file route).

### Open, from the reviews' deltas (`reviews/`)

- pages-core (delta: ship): the spec amendment PC-15 records — `unife-pages` 03 §`pages.answer` gains
  `form.action?` and 05 R2.32 names the submitter's value — before the guide is generated from the roster.
- claude-pages (delta: ship): CP-8 and CP-16, the owner's texts above; the minors CP-19–CP-22 are applied on
  `main` (`09ae796`). The e2e's session side is a fake mod, not the hooks module in a live Claude Code.
- The core's `providers.list` fix (`20f809c`) has its delta review appended to `reviews/pages-core-0.1.0.md`
  (verdict: ship). Its two follow-ups for the next round: PC-17, say in the guide row, 08 §Limits and DESIGN §E.4
  that a longer catalog is cut to the first N in the host's order with the default kept; PC-18, the same bound for
  `workspaces.list`'s environments (unreachable on both known hosts).
