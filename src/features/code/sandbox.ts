import type { ChallengeTest } from "@/content";

/**
 * Builds the HTML documents that run learner code in a sandboxed iframe
 * (sandbox="allow-scripts", no allow-same-origin). The iframe gets an opaque origin,
 * so the code can't read cookies, storage or the page around it. It reports back with
 * postMessage, tagged with a one-time token the parent checks along with event.source.
 *
 * No eval is used: code goes in as inline <script> text, which the site's CSP already allows.
 */

/** Plain JavaScript shared by every sandbox document (and by the tests). */
export const RUNTIME = String.raw`
var __fmt = function (v, depth) {
  depth = depth || 0;
  if (v === undefined) return "undefined";
  if (v === null) return "null";
  if (typeof v === "string") return depth ? JSON.stringify(v) : v;
  if (typeof v === "number") return Object.is(v, -0) ? "-0" : String(v);
  if (typeof v === "bigint") return v + "n";
  if (typeof v === "function") return "[Function " + (v.name || "anonymous") + "]";
  if (typeof v === "symbol") return v.toString();
  if (v instanceof Error) return v.name + ": " + v.message;
  if (depth > 4) return Array.isArray(v) ? "[...]" : "{...}";
  if (Array.isArray(v)) return "[" + v.map(function (x) { return __fmt(x, depth + 1); }).join(", ") + "]";
  if (v instanceof Map) return "Map(" + v.size + ") " + __fmt(Object.fromEntries(v), depth + 1);
  if (v instanceof Set) return "Set(" + v.size + ") " + __fmt(Array.from(v), depth + 1);
  if (typeof Element !== "undefined" && v instanceof Element) return "<" + v.tagName.toLowerCase() + ">";
  var keys = Object.keys(v);
  if (!keys.length) return "{}";
  return "{ " + keys.map(function (k) { return (/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)) + ": " + __fmt(v[k], depth + 1); }).join(", ") + " }";
};
var __eq = function (a, b) {
  if (typeof a === "number" && typeof b === "number") return Object.is(a, b) || Math.abs(a - b) < 1e-9;
  if (a === b) return true;
  if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) {
    if (a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (!__eq(a[i], b[i])) return false;
    return true;
  }
  var ka = Object.keys(a).filter(function (k) { return a[k] !== undefined; });
  var kb = Object.keys(b).filter(function (k) { return b[k] !== undefined; });
  if (ka.length !== kb.length) return false;
  for (var j = 0; j < ka.length; j++) if (!Object.prototype.hasOwnProperty.call(b, ka[j]) || !__eq(a[ka[j]], b[ka[j]])) return false;
  return true;
};
`;

export type LogLine = { level: "log" | "info" | "warn" | "error"; text: string };
export type TestResult = { label: string; pass: boolean; got: string; expected: string };
export type SandboxMessage =
  | { kind: "results"; results: TestResult[]; logs: LogLine[]; error: string | null }
  | { kind: "log"; line: LogLine };

/** JSON that is safe inside a <script> element. */
const LS = String.fromCharCode(0x2028);
const PS = String.fromCharCode(0x2029);
const scriptJson = (v: unknown) => JSON.stringify(v).replace(/</g, "\\u003c").split(LS).join("\\u2028").split(PS).join("\\u2029");
/** Stops learner code from closing the <script> element early. Inside JS, <\/script is the same text. */
const safeScript = (code: string) => code.replace(/<\/(script)/gi, "<\\/$1");
const safeStyle = (css: string) => css.replace(/<\/(style)/gi, "<\\/$1");

const consoleHook = (token: string, live: boolean) => `
var __token = ${scriptJson(token)};
var __logs = [];
var __send = function (msg) { msg.__wdp = __token; parent.postMessage(msg, "*"); };
["log", "info", "warn", "error"].forEach(function (level) {
  var original = console[level];
  console[level] = function () {
    var text = Array.prototype.map.call(arguments, function (x) { return __fmt(x); }).join(" ");
    var line = { level: level, text: text.length > 2000 ? text.slice(0, 2000) + "..." : text };
    if (${live}) __send({ kind: "log", line: line }); else if (__logs.length < 200) __logs.push(line);
    original.apply(console, arguments);
  };
});`;

/** Line in the document where learner code starts, so error line numbers can match the editor. */
function withLineOffset(before: string) {
  return before.split("\n").length;
}

/** Document that runs a challenge's code and its tests, then posts the results once. */
export function buildTestDocument(code: string, tests: ChallengeTest[], token: string) {
  const head = `<!doctype html><html><head><meta charset="utf-8"></head><body><script>${RUNTIME}${consoleHook(token, false)}
var __error = null;
window.addEventListener("error", function (e) {
  if (__error) return;
  var line = e.lineno ? e.lineno - __OFFSET__ : 0;
  __error = e.message + (line > 0 ? " (line " + line + ")" : "");
});
window.addEventListener("unhandledrejection", function (e) { console.error("Unhandled promise rejection:", e.reason); });
</script>
<script>
`;
  const offset = withLineOffset(head) - 1;
  const runner = `
</script>
<script>
(async function () {
  var tests = [${tests.map((t) => `async function () { return (${t.call}\n); }`).join(",\n")}];
  var meta = ${scriptJson(tests.map((t) => ({ label: t.label ?? t.call, expected: t.expected })))};
  var results = [];
  for (var i = 0; i < tests.length; i++) {
    var got, pass = false;
    try {
      var value = await tests[i]();
      pass = __eq(value, meta[i].expected);
      got = __fmt(value, 1);
    } catch (err) {
      got = (err && err.name ? err.name + ": " + err.message : String(err));
    }
    results.push({ label: meta[i].label, pass: pass, got: got, expected: __fmt(meta[i].expected, 1) });
  }
  __send({ kind: "results", results: results, logs: __logs, error: __error });
})();
</script></body></html>`;
  return head.replace("__OFFSET__", String(offset)) + safeScript(code) + runner;
}

export type PlaygroundFiles = { html: string; css: string; js: string };

/** Document for the playground preview: the learner's page, with console output streamed to the parent. */
export function buildPlaygroundDocument({ html, css, js }: PlaygroundFiles, token: string) {
  const head = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><script>${RUNTIME}${consoleHook(token, true)}
window.addEventListener("error", function (e) {
  var line = e.lineno ? e.lineno - __OFFSET__ : 0;
  __send({ kind: "log", line: { level: "error", text: e.message + (line > 0 ? " (JS line " + line + ")" : "") } });
});
</script><style>${safeStyle(css)}</style></head><body>${html}
<script>
`;
  const offset = withLineOffset(head) - 1;
  return head.replace("__OFFSET__", String(offset)) + safeScript(js) + "\n</script></body></html>";
}

export const newToken = () => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Math.random()).slice(2));
