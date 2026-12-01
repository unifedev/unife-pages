#!/usr/bin/env node

// src/cli/main.ts
import fs3 from "node:fs";
import path5 from "node:path";
import { fileURLToPath } from "node:url";

// src/shared/paths.ts
import os from "node:os";
import path from "node:path";
function stateHome(env = process.env) {
  return env.UNIFE_PAGES_HOME ?? path.join(os.homedir(), ".unife-pages");
}
var socketPath = (home) => path.join(home, "control.sock");
var lockPath = (home) => path.join(home, "daemon.lock");
var logPath = (home) => path.join(home, "daemon.log");

// src/shared/daemon-start.ts
import fs from "node:fs";
import path3 from "node:path";
import { spawnSync } from "node:child_process";

// src/shared/env.ts
import path2 from "node:path";
var MACHINE_VARS = /* @__PURE__ */ new Set([
  "HOME",
  "USER",
  "LOGNAME",
  "SHELL",
  "PATH",
  "TMPDIR",
  "CLAUDE_CONFIG_DIR",
  "LANG",
  "TZ",
  "UNIFE_PAGES_HOME",
  "HTTP_PROXY",
  "HTTPS_PROXY",
  "NO_PROXY",
  "ALL_PROXY",
  "http_proxy",
  "https_proxy",
  "no_proxy",
  "all_proxy",
  "NODE_EXTRA_CA_CERTS",
  "SSL_CERT_FILE",
  "SSL_CERT_DIR",
  "SSH_AUTH_SOCK",
  "DISPLAY",
  "WAYLAND_DISPLAY",
  "DBUS_SESSION_BUS_ADDRESS",
  "XAUTHORITY"
]);
var MACHINE_VAR_FAMILY = /^(LC_|XDG_)/;
function daemonEnv(env = process.env) {
  const out = {};
  for (const [k, v] of Object.entries(env)) if (MACHINE_VARS.has(k) || MACHINE_VAR_FAMILY.test(k)) out[k] = v;
  if (out.CLAUDE_CONFIG_DIR !== void 0 && !path2.isAbsolute(out.CLAUDE_CONFIG_DIR)) delete out.CLAUDE_CONFIG_DIR;
  return out;
}
function claudeConfigDir(env = process.env) {
  if (env.CLAUDE_CONFIG_DIR && path2.isAbsolute(env.CLAUDE_CONFIG_DIR)) return env.CLAUDE_CONFIG_DIR;
  const home = env.HOME ?? env.USERPROFILE;
  return home ? path2.join(home, ".claude") : null;
}

// src/shared/daemon-start.ts
function pidAlive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (e) {
    return e.code === "EPERM";
  }
}
function takeLock(home) {
  fs.mkdirSync(home, { recursive: true, mode: 448 });
  const lock = lockPath(home);
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const fd = fs.openSync(lock, fs.constants.O_WRONLY | fs.constants.O_CREAT | fs.constants.O_EXCL, 384);
      fs.writeSync(fd, String(process.pid));
      fs.closeSync(fd);
      return true;
    } catch (e) {
      if (e.code !== "EEXIST") throw e;
      let pid = NaN;
      try {
        pid = Number(fs.readFileSync(lock, "utf8").trim());
      } catch {
      }
      if (Number.isFinite(pid) && pidAlive(pid)) return false;
      try {
        fs.unlinkSync(lock);
      } catch {
      }
    }
  }
  return false;
}
function releaseLock(home) {
  try {
    fs.unlinkSync(lockPath(home));
  } catch {
  }
}
function spawnDaemon(home, pluginRoot, env = process.env) {
  if (!takeLock(home)) return null;
  const daemonJs = path3.join(pluginRoot, "bin", "daemon.js");
  const script = [
    'const { spawn } = require("node:child_process"); const fs = require("node:fs");',
    'const fd = fs.openSync(process.env.UNIFE_PAGES_LOG, "a", 0o600);',
    'const c = spawn(process.execPath, [process.env.UNIFE_PAGES_DAEMON_JS], { detached: true, stdio: ["ignore", fd, fd], cwd: process.env.UNIFE_PAGES_HOME });',
    "c.unref(); process.stdout.write(String(c.pid ?? 0));"
  ].join(" ");
  const r = spawnSync(process.execPath, ["-e", script], {
    env: { ...daemonEnv(env), UNIFE_PAGES_HOME: home, UNIFE_PAGES_PLUGIN_ROOT: pluginRoot, UNIFE_PAGES_LOCK_HELD: "1", UNIFE_PAGES_LOG: logPath(home), UNIFE_PAGES_DAEMON_JS: daemonJs },
    stdio: ["ignore", "pipe", "ignore"],
    timeout: 1e4
  });
  const pid = Number(String(r.stdout ?? "").trim());
  if (!Number.isFinite(pid) || pid <= 0) {
    releaseLock(home);
    return null;
  }
  return pid;
}
var backoffMs = (attempt) => Math.min(5e3, 300 * (attempt + 1));

// src/shared/install.ts
import fs2 from "node:fs";
import path4 from "node:path";
function place(p) {
  if (!p || !path4.isAbsolute(p)) return null;
  const below = [];
  for (let at = p; ; ) {
    try {
      const real = fs2.realpathSync.native(at);
      if (below.includes("..")) return null;
      return path4.join(real, ...below.filter((s) => s !== "." && s !== ""));
    } catch {
      const up = path4.dirname(at);
      if (up === at) return null;
      below.unshift(path4.basename(at));
      at = up;
    }
  }
}
function newerThan(a, b) {
  const x = /^(\d+)\.(\d+)\.(\d+)$/.exec(a), y = /^(\d+)\.(\d+)\.(\d+)$/.exec(b);
  if (!x || !y) return false;
  for (let i = 1; i <= 3; i++) if (Number(x[i]) !== Number(y[i])) return Number(x[i]) > Number(y[i]);
  return false;
}
function pluginVersion(root) {
  try {
    return String(JSON.parse(fs2.readFileSync(path4.join(root, ".claude-plugin", "plugin.json"), "utf8")).version ?? "0.0.0");
  } catch {
    return "0.0.0";
  }
}
function readInstalls(env = process.env) {
  const config = claudeConfigDir(env);
  const out = { cache: config ? place(path4.join(config, "plugins", "cache")) : null, installed: /* @__PURE__ */ new Set(), listed: /* @__PURE__ */ new Map() };
  if (!config) return out;
  const read = (file) => {
    try {
      return JSON.parse(fs2.readFileSync(file, "utf8"));
    } catch {
      return {};
    }
  };
  const plugins = read(path4.join(config, "plugins", "installed_plugins.json")).plugins ?? {};
  const enabled = read(path4.join(config, "settings.json")).enabledPlugins ?? {};
  for (const [key, entries] of Object.entries(plugins)) {
    if (!key.startsWith("unife-pages@") || !Array.isArray(entries)) continue;
    for (const e of entries) {
      if (typeof e?.installPath !== "string" || typeof e.scope !== "string") continue;
      const at = place(e.installPath);
      if (!at) continue;
      const scopes = out.listed.get(at) ?? /* @__PURE__ */ new Set();
      scopes.add(e.scope);
      out.listed.set(at, scopes);
      if (e.scope === "user" && enabled[key] === true && isCacheFolder(at, out.cache)) out.installed.add(at);
    }
  }
  return out;
}
function isCacheFolder(placed, cache) {
  if (!cache) return false;
  const rel = path4.relative(cache, placed);
  return !!rel && !rel.startsWith("..") && !path4.isAbsolute(rel) && rel.split(path4.sep).length === 3;
}
function startRoot(ownRoot, installs) {
  const own = place(ownRoot);
  if (!own || !isCacheFolder(own, installs.cache) || installs.installed.has(own)) return ownRoot;
  const scopes = installs.listed.get(own);
  if (scopes && (scopes.has("project") || scopes.has("local"))) return ownRoot;
  let best = null;
  for (const root of installs.installed) {
    if (!fs2.existsSync(path4.join(root, "bin", "daemon.js"))) continue;
    const version = pluginVersion(root);
    if (!best || newerThan(version, best.version)) best = { root, version };
  }
  return best?.root ?? ownRoot;
}

// src/daemon/control/http.ts
import http from "node:http";
function request(opts) {
  return new Promise((resolve, reject) => {
    const u = new URL(opts.url);
    const req = http.request({
      ...opts.socketPath ? { socketPath: opts.socketPath } : { host: u.hostname, port: u.port || 80 },
      path: u.pathname + u.search,
      method: opts.method ?? "GET",
      headers: { ...opts.body !== void 0 ? { "content-type": "application/json", "content-length": String(Buffer.byteLength(opts.body)) } : {}, ...opts.headers ?? {} },
      timeout: opts.timeoutMs ?? 3e4,
      agent: false
    }, (res) => {
      let text = "";
      res.setEncoding("utf8");
      res.on("data", (d) => {
        text += d;
      });
      res.on("end", () => resolve({ status: res.statusCode ?? 0, headers: res.headers, text }));
      res.on("error", reject);
    });
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.on("error", reject);
    if (opts.body !== void 0) req.write(opts.body);
    req.end();
  });
}

// src/shared/protocol.ts
var underBbSkip = (threadId) => `SKIP     \u2014 this session has no page here: it runs inside bb thread ${threadId}, whose page is this session's. Use \`bb pages init\` and that page; nothing of unife-pages applies.
`;
var CLI_ROLES = ["init", "guide", "status", "home", "grants"];

// src/cli/main.ts
var STOP_WAIT_MS = 3e4;
function pidOf(text) {
  try {
    const pid = JSON.parse(text)?.pid;
    return typeof pid === "number" && Number.isInteger(pid) && pid > 0 ? pid : 0;
  } catch {
    return 0;
  }
}
var USAGE = `unife-pages \u2014 Unife Pages for Claude Code

agent (inside a session, run through Bash):
  unife-pages init | guide | status | home [--clear] | grants [--revoke <from> <to> | --revoke-all]
person (your own terminal):
  unife-pages open [--print] [--workspace [<folder>]] [--session <id>] [--origin <declared origin>] [--address]
                                                                            mint a sign-in link for a phone or another machine (a browser on this machine presses Sign in on the page);
                                                                            --workspace lands on the new-session page of <folder> (default: this one), which the page server knows from then on
                                                                            --address opens or prints the page's own address instead, minting no sign-in link
  unife-pages forget <session id>                                           drop a session's page and state
  unife-pages daemon start|stop|status|log`;
async function api(io, method, p, body, tries = 20) {
  const home = io.home ?? stateHome(io.env);
  const sock = io.socket ?? socketPath(home);
  for (let attempt = 0; ; attempt++) {
    try {
      return await request({ socketPath: sock, url: `http://unife-pages${p}`, method, ...body !== void 0 ? { body: JSON.stringify(body) } : {}, timeoutMs: 6e4 });
    } catch (e) {
      const code = e.code;
      if (code !== "ECONNREFUSED" && code !== "ENOENT" || attempt >= tries || io.start === false) throw e;
      if (attempt === 0) spawnDaemon(home, startRoot(io.pluginRoot, readInstalls(io.env)), io.env);
      await new Promise((r) => setTimeout(r, backoffMs(attempt)));
    }
  }
}
async function main(argv, io) {
  const [cmd, ...rest] = argv;
  if (!cmd || cmd === "--help" || cmd === "-h") {
    io.out(USAGE);
    return cmd ? 0 : 1;
  }
  const sessionId = io.env.CLAUDE_CODE_SESSION_ID ?? null;
  if (CLI_ROLES.includes(cmd)) {
    if (cmd === "init" && io.env.BB_THREAD_ID) {
      io.out(underBbSkip(io.env.BB_THREAD_ID));
      return 0;
    }
    const r = await api(io, "POST", `/v1/command/${cmd}`, { sessionId, args: rest });
    const a = JSON.parse(r.text);
    io.out(a.text);
    return a.exit;
  }
  if (cmd === "open") {
    if (sessionId) {
      io.err("this command is the person's; run it in your own terminal");
      return 1;
    }
    const flag = (n) => {
      const i = rest.indexOf(`--${n}`);
      if (i < 0) return void 0;
      const v = rest[i + 1];
      return v !== void 0 && !v.startsWith("--") ? v : null;
    };
    const print = rest.includes("--print");
    const address = rest.includes("--address");
    const session = flag("session");
    const origin = flag("origin");
    if (session === null || origin === null) {
      io.err(USAGE);
      return 1;
    }
    const w = rest.indexOf("--workspace");
    const folder = w < 0 ? void 0 : rest[w + 1] !== void 0 && !rest[w + 1].startsWith("--") ? rest[w + 1] : ".";
    if (folder !== void 0 && session || rest.some((t) => t.startsWith("--workspace=") || t.startsWith("--address="))) {
      io.err(USAGE);
      return 1;
    }
    const body = { to: session ? `/page?session=${encodeURIComponent(session)}` : "/home", print, ...origin !== void 0 ? { origin } : {}, ...folder !== void 0 ? { workspace: path5.resolve(io.cwd ?? process.cwd(), folder) } : {} };
    const r = await api(io, "POST", address ? "/v1/address" : "/v1/bootstrap", body);
    if (r.status !== 200) {
      io.err(`open refused (${r.status}): ${r.text}`);
      return 1;
    }
    const a = JSON.parse(r.text);
    io.out(a.url ?? (address ? "opened in your browser" : "opened in your browser; the link is valid for 10 minutes"));
    return 0;
  }
  if (cmd === "forget") {
    if (sessionId) {
      io.err("this command is the person's; run it in your own terminal");
      return 1;
    }
    const id = rest[0];
    if (!id) {
      io.err("usage: unife-pages forget <session id>");
      return 1;
    }
    const r = await api(io, "POST", `/v1/sessions/${encodeURIComponent(id)}/forget`);
    io.out(r.status === 200 ? `forgot ${id}` : `forget refused (${r.status})`);
    return r.status === 200 ? 0 : 1;
  }
  if (cmd === "daemon") {
    const sub = rest[0] ?? "status";
    const home = io.home ?? stateHome(io.env);
    if (sub === "log") {
      io.out(fs3.existsSync(logPath(home)) ? fs3.readFileSync(logPath(home), "utf8").split("\n").slice(-200).join("\n") : "no log yet");
      return 0;
    }
    if (sub === "stop") {
      let r;
      try {
        r = await api(io, "GET", "/v1/daemon", void 0, 0);
      } catch {
        io.out("no daemon running");
        return 0;
      }
      const pid = r.status === 200 ? pidOf(r.text) : 0;
      if (!pid) {
        io.err(`daemon stop refused (${r.status}): ${r.text}`);
        return 1;
      }
      try {
        const s = await api(io, "POST", "/v1/daemon/stop", void 0, 0);
        if (s.status !== 200) {
          io.err(`daemon stop refused (${s.status}): ${s.text}`);
          return 1;
        }
      } catch {
      }
      for (const end = Date.now() + (io.stopWaitMs ?? STOP_WAIT_MS); pidAlive(pid); await new Promise((w) => setTimeout(w, 50))) {
        if (Date.now() >= end) {
          io.err(`daemon pid ${pid} is still stopping`);
          return 1;
        }
      }
      io.out("daemon stopped");
      return 0;
    }
    if (sub === "start" || sub === "status") {
      try {
        const r = await api(io, "GET", "/v1/daemon", void 0, sub === "start" ? 20 : 0);
        const d = JSON.parse(r.text);
        io.out(`daemon ${d.version} pid ${d.pid}: ${d.origin} (${d.sessions} sessions known); state in ${home}`);
        const readers = d.readers ?? [];
        io.out(readers.length ? `${readers.length} reader session${readers.length === 1 ? "" : "s"}:` : "no reader sessions: open the page in a browser on this machine and press Sign in, or run `unife-pages open`");
        for (const r2 of readers) io.out(`  signed in ${new Date(r2.createdAtMs).toISOString()} via ${r2.via}, until ${new Date(r2.expiresAtMs).toISOString()}`);
        for (const err of d.deliveryErrors ?? []) io.out(`  session ${err.sessionId}: a page's reply was not submitted (${new Date(err.atMs).toISOString()}): ${err.reason}`);
        return 0;
      } catch {
        io.out(`no daemon running (state in ${home})`);
        return sub === "start" ? 1 : 0;
      }
    }
  }
  io.err(USAGE);
  return 1;
}
if (process.env.UNIFE_PAGES_CLI_LIB !== "1") {
  const here = path5.dirname(fileURLToPath(import.meta.url));
  const pluginRoot = process.env.UNIFE_PAGES_PLUGIN_ROOT ?? path5.resolve(here, "..");
  const exit = (code) => process.stdout.write("", () => process.stderr.write("", () => process.exit(code)));
  main(process.argv.slice(2), { out: (t) => process.stdout.write(t + "\n"), err: (t) => process.stderr.write(t + "\n"), env: process.env, pluginRoot }).then(exit, (e) => {
    process.stderr.write(`unife-pages: ${e.message}
`);
    exit(1);
  });
}
export {
  main
};
