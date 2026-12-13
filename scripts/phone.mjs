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
/* drag: real PointerEvents on one element, for canvas gestures the app's consts keep out of peek's reach.
     node scripts/phone.mjs drag '<selector>' 'x,y x,y ...' [--view 340x330] [--steps 8] [--ms 20] [--hold 0]
   Points are CSS px from the element's top left, or with --view, units of a W x H view fitted inside it the way
   psFit does (contain, centred). Down at the first point, moves in steps to each next one, up at the last.
   --hold waits that many ms after the down (long presses). Prints what #psMsg says afterwards, if present. */
if (mode === 'drag') {
  const pts = (rest[0] || '').trim().split(/\s+/).map(s => s.split(',').map(Number));
  const view = opt('view', ''), steps = +opt('steps', 8), ms = +opt('ms', 20), hold = +opt('hold', 0);
  const js = `(async () => {
    const el = document.querySelector(${JSON.stringify(expr0)}); if (!el) return 'no element';
    const r = el.getBoundingClientRect(), v = ${JSON.stringify(view)}.split('x').map(Number);
    let z = 1, ox = 0, oy = 0; if (v.length === 2 && v[0]) { z = Math.min(r.width / v[0], r.height / v[1]); ox = (r.width - v[0] * z) / 2; oy = (r.height - v[1] * z) / 2; }
    const at = p => ({ clientX: r.left + ox + p[0] * z, clientY: r.top + oy + p[1] * z });
    const sl = t => new Promise(f => setTimeout(f, t)), o = { pointerId: 77, pointerType: 'touch', isPrimary: true, bubbles: true, cancelable: true };
    const P = ${JSON.stringify(pts)};
    el.dispatchEvent(new PointerEvent('pointerdown', { ...o, ...at(P[0]), buttons: 1 })); await sl(${hold} || ${ms});
    for (let i = 1; i < P.length; i++) for (let s = 1; s <= ${steps}; s++) {
      const a = P[i - 1], b = P[i], t = s / ${steps};
      el.dispatchEvent(new PointerEvent('pointermove', { ...o, ...at([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]), buttons: 1 })); await sl(${ms}); }
    el.dispatchEvent(new PointerEvent('pointerup', { ...o, ...at(P[P.length - 1]) })); await sl(400);
    const m = document.getElementById('psMsg'); return m ? m.textContent : 'done';
  })()`;
  try { console.log(await evaluate(js)); process.exit(0); } catch (e) { console.log('error: ' + e.message); process.exit(1); }
}
/* arc: points around a centre for a key turn, printed for drag: node scripts/phone.mjs arc cx cy r fromDeg toDeg [stepDeg] */
if (mode === 'arc') {
  const [cx, cy, r, a0, a1] = [expr0, ...rest].map(Number), st = +(rest[4] || 10) * Math.sign(a1 - a0), out = [];
  for (let a = a0; st > 0 ? a <= a1 : a >= a1; a += st) out.push((cx + r * Math.cos(a * Math.PI / 180)).toFixed(1) + ',' + (cy + r * Math.sin(a * Math.PI / 180)).toFixed(1));
  console.log(out.join(' ')); process.exit(0);
}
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
