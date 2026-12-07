// Dev tool: look inside the Mesh Finder web view on the USB phone (Chrome DevTools protocol). Read-only use.
//
//   node scripts/phone.mjs peek '<js expression>'
//       Prints the value once.
//   node scripts/phone.mjs watch '<js expression>' [--until '<regex>'] [--for 600] [--every 2]
//       Re-reads the expression every few seconds and prints only when the value changes (with the time).
//       Stops when a printed value matches --until, or after --for seconds. Meant to run in the background,
//       so Claude is woken once when something happens instead of asking the phone again and again.
//   node scripts/phone.mjs log [--until '<regex>'] [--for 600]
//       Shorthand: watch the app's log panel, printing only the new lines.
//
// It finds the app's process, forwards the devtools socket to localhost:9333, and reconnects if the app restarts.
import { execFileSync } from 'node:child_process';
import { homedir } from 'node:os';

const ADB = process.env.ADB || homedir() + '/Android/Sdk/platform-tools/adb';
const APP = 'io.github.tbohell.meshfinder', PORT = 9333;
const [mode = 'peek', expr0, ...rest] = process.argv.slice(2);
const opt = (name, def) => { const i = rest.indexOf('--' + name); return i >= 0 ? rest[i + 1] : def; };
const sleep = ms => new Promise(r => setTimeout(r, ms));

let fwdPid = null;
function forward() {
  const pid = execFileSync(ADB, ['shell', 'pidof', APP], { timeout: 5000, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  if (!pid) throw new Error('app not running');
  if (pid !== fwdPid) { execFileSync(ADB, ['forward', 'tcp:' + PORT, 'localabstract:webview_devtools_remote_' + pid], { timeout: 5000, stdio: 'ignore' }); fwdPid = pid; }
}
async function evaluate(expression) {
  forward();
  const list = await (await fetch(`http://localhost:${PORT}/json`, { signal: AbortSignal.timeout(4000) })).json();
  const page = list.find(p => p.title === 'Mesh Finder'); if (!page) throw new Error('page not found');
  return new Promise((res, rej) => {
    const ws = new WebSocket(page.webSocketDebuggerUrl), t = setTimeout(() => { ws.close(); rej(new Error('timeout')); }, 8000);
    ws.onopen = () => ws.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression, returnByValue: true, awaitPromise: true } }));
    ws.onerror = () => { clearTimeout(t); rej(new Error('socket error')); };
    ws.onmessage = m => { const r = JSON.parse(m.data); if (r.id !== 1) return; clearTimeout(t); ws.close();
      const v = r.result?.result; res(v?.value !== undefined ? (typeof v.value === 'string' ? v.value : JSON.stringify(v.value)) : JSON.stringify(r.result ?? r.error)); };
  });
}

const stamp = () => new Date().toLocaleTimeString('en-GB');
if (mode === 'peek') {
  try { console.log(await evaluate(expr0)); process.exit(0); } catch (e) { console.log('error: ' + e.message); process.exit(1); }
}
const isLog = mode === 'log';
const expr = isLog ? "document.getElementById('log').textContent" : expr0;
const until = opt('until') ? new RegExp(opt('until'), 'i') : null, every = +opt('every', 2) * 1000, end = Date.now() + +opt('for', 600) * 1000;
let last = null, errShown = '';
while (Date.now() < end) {
  try {
    const v = await evaluate(expr); errShown = '';
    if (v !== last) {
      let out = v;
      if (isLog) {   /* the app prepends (newest first): new lines are those above where the old top lines now sit; print oldest first */
        const old = last == null ? [] : last.split('\n'), now = v.split('\n'), k = Math.min(3, old.length);
        let i = last == null ? 3 : now.length;
        for (let j = 0; last != null && k && j < now.length; j++) if (old.slice(0, k).every((l, n) => now[j + n] === l)) { i = j; break; }
        out = now.slice(0, i).filter(l => l.trim()).reverse().join('\n');
      }
      if (out.trim()) console.log(stamp() + '  ' + out);
      last = v;
      if (until && until.test(out)) { console.log(stamp() + '  matched, stopping'); process.exit(0); }
    }
  } catch (e) { const m = /no devices|pidof/.test(e.message) ? 'phone not on USB or app not running' : e.message; if (m !== errShown) { console.log(stamp() + '  (' + m + ')'); errShown = m; } fwdPid = null; }
  await sleep(every);
}
console.log(stamp() + '  time up, stopping'); process.exit(0);
