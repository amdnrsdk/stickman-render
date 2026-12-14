#!/usr/bin/env node
// ============================================================================
// dashboard.mjs — Local render control panel (web server + live terminal)
//
// FUNGSI UTAMA (apa yang file ini lakukan):
//   Menjalankan sebuah web server lokal (hanya bisa diakses dari komputer ini,
//   127.0.0.1) yang menyajikan panel kontrol ala video-editor: daftar langkah
//   render di sidebar kiri, preview frame terbaru di tengah, dan terminal live
//   di bagian bawah yang menampilkan output command secara real-time lewat
//   Server-Sent Events (SSE) — tanpa perlu buka terminal manual.
//
// CARA PAKAI:
//   node dashboard.mjs           # lalu buka http://localhost:4848 di browser
//
// Tidak ada dependency tambahan (hanya modul bawaan Node: http, fs, path,
// child_process) supaya bisa langsung jalan begitu Playwright sudah terinstall.
// ============================================================================
import http from 'http';
import fs from 'fs';
import path from 'path';
import { spawn, spawnSync } from 'child_process';
import { fileURLToPath } from 'url';

const ROOT = path.dirname(fileURLToPath(import.meta.url)); // root folder proyek ini
const PORT = process.env.PORT || 4848;

// ---------------------------------------------------------------------------
// TAG: [python-detect] — di Windows "python3" sering kali cuma stub "App
// Execution Alias" Microsoft Store (keluar langsung dengan exit code 9009
// tanpa menjalankan Python apapun), sementara Python asli biasanya terpasang
// sebagai "python" atau lewat launcher "py". Coba tiap kandidat dan pakai yang
// benar-benar menjalankan Python, bukan cuma ada di PATH.
// ---------------------------------------------------------------------------
function detectPythonCmd() {
  const candidates = process.platform === 'win32' ? ['python', 'py', 'python3'] : ['python3', 'python'];
  for (const c of candidates) {
    try {
      const r = spawnSync(c, ['--version'], { encoding: 'utf8' });
      if (!r.error && r.status === 0 && /Python \d/.test((r.stdout || '') + (r.stderr || ''))) return c;
    } catch {}
  }
  return process.platform === 'win32' ? 'python' : 'python3';
}
const PY = detectPythonCmd();

// ---------------------------------------------------------------------------
// TAG: [project-info] — baca info proyek otomatis dari file yang sudah ada,
// supaya dashboard ini generik dan bisa dipakai di proyek video manapun yang
// dibangun dari kit yang sama (tidak di-hardcode ke satu judul/jumlah frame).
// ---------------------------------------------------------------------------
function readProjectInfo() {
  let total = 0, title = path.basename(ROOT).replace(/[-_]/g, ' ');
  try {
    const story = fs.readFileSync(path.join(ROOT, 'web/story.js'), 'utf8');
    const m = story.match(/TOTAL\s*=\s*(\d+)/);
    if (m) total = +m[1];
  } catch {}
  try {
    const plan = fs.readFileSync(path.join(ROOT, 'work/PLAN.md'), 'utf8');
    const m = plan.match(/^#\s*(.+?)\s*(?:—|-)\s*shot plan/mi) || plan.match(/^#\s*(.+)$/m);
    if (m) title = m[1].trim();
  } catch {}
  return { total, title };
}
const PROJECT = readProjectInfo();

// ---------------------------------------------------------------------------
// TAG: [pipeline] — definisi setiap langkah render yang bisa diklik di UI.
// "tag" di tiap step = kalimat singkat yang selalu tampil di bawah judul step
// di sidebar, menjelaskan untuk apa tombol itu (sesuai permintaan: setiap
// fungsi harus punya tag kegunaannya).
// ---------------------------------------------------------------------------
const STEPS = {
  install: {
    label: '1. Install Dependencies',
    tag: `Pasang paket Python numpy + Pillow (pakai "${PY}"), lalu download browser Chromium untuk Playwright. node_modules/playwright sendiri sudah dibundel di dalam folder project ini jadi "npm install" di sini cuma jaga-jaga (instan kalau sudah ada). Sekali saja, skip kalau sudah pernah.`,
    // paket Python duluan (cepat, jarang gagal) baru Playwright/Chromium (lebih berat, butuh
    // download besar) — supaya kalau unduhan Chromium gagal/lambat karena jaringan, step 2
    // (audio, butuh numpy) tetap bisa jalan tanpa harus menunggu/mengulang yang gagal duluan.
    // "npm install playwright" sendiri sudah tidak perlu download apa-apa di sini karena
    // node_modules/playwright sudah dibundel oleh tools/setup.sh saat project dibuat —
    // baris ini cuma fallback kalau karena suatu alasan folder itu tidak ikut terbawa.
    cmd: () => `${PY} -m pip install --disable-pip-version-check numpy pillow && npm install --no-save playwright && npx playwright install chromium`,
  },
  audio: {
    label: '2. Generate Audio Mix',
    tag: `Jalankan audio.py (pakai "${PY}") untuk membuat musik + SFX, digabung jadi mix_raw.wav.`,
    cmd: () => `${PY} audio.py`,
  },
  preview: {
    label: '2b. Quick Preview (opsional)',
    tag: 'Render beberapa frame sampel ke stills/dash/ untuk cek tampilan sebelum render penuh.',
    cmd: () => `node render.mjs stills/dash "${sampleFrames().join(',')}"`,
  },
  render: {
    label: '3. Render All Frames',
    tag: `Render seluruh ${PROJECT.total || '?'} frame animasi ke folder frames/ — proses TERLAMA, boleh ditinggal.`,
    cmd: () => `node render.mjs frames "0-${Math.max(PROJECT.total - 1, 0)}"`,
    env: { RESUME: '1' }, // lanjutkan otomatis kalau sebelumnya sempat berhenti di tengah
  },
  finish: {
    label: '4. Finish & Encode',
    tag: 'Gabungkan frames/ + mix_raw.wav jadi MP4 final, lalu cek freeze/black-frame & loudness.',
    cmd: () => `node finish.mjs "${PROJECT.title}"`,
  },
};

function sampleFrames() {
  const n = PROJECT.total || 100, out = [];
  for (let i = 0; i < 8; i++) out.push(Math.round((i / 7) * (n - 1)));
  return [...new Set(out)];
}

// ---------------------------------------------------------------------------
// TAG: [state] — status proses yang sedang/ sudah berjalan, dibagikan ke semua
// browser tab yang terbuka lewat SSE supaya tampilan selalu sinkron.
// ---------------------------------------------------------------------------
const state = {
  running: false,
  currentStep: null,
  stepStatus: Object.fromEntries(Object.keys(STEPS).map(k => [k, 'idle'])), // idle|running|done|error
  startedAt: null,
  logBuffer: [], // riwayat log terakhir, dikirim ke client baru yang connect
};
let currentProc = null;
const sseClients = new Set();

function broadcast(event, data) {
  const chunk = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  for (const res of sseClients) res.write(chunk);
}
function pushLog(line) {
  state.logBuffer.push(line);
  if (state.logBuffer.length > 4000) state.logBuffer.shift();
  broadcast('log', { line });
}

// ---------------------------------------------------------------------------
// TAG: [frame-progress] — hitung berapa frame sudah jadi dengan membaca isi
// folder frames/, dipakai untuk progress bar di preview pane karena render.mjs
// sendiri tidak mencetak progress per-frame ke terminal.
// ---------------------------------------------------------------------------
function countRenderedFrames() {
  try {
    return fs.readdirSync(path.join(ROOT, 'frames')).filter(f => f.endsWith('.jpg')).length;
  } catch { return 0; }
}
function latestFramePath() {
  try {
    const files = fs.readdirSync(path.join(ROOT, 'frames')).filter(f => f.endsWith('.jpg')).sort();
    return files.length ? path.join(ROOT, 'frames', files[files.length - 1]) : null;
  } catch { return null; }
}

// ---------------------------------------------------------------------------
// TAG: [run-step] — menjalankan satu langkah pipeline sebagai child process,
// streaming stdout/stderr-nya ke terminal live, dan mengunci supaya hanya satu
// proses yang berjalan dalam satu waktu (klik tombol lain akan ditolak).
// ---------------------------------------------------------------------------
function runStep(key) {
  if (state.running) return { ok: false, error: 'Masih ada proses yang berjalan. Hentikan dulu sebelum mulai yang baru.' };
  const step = STEPS[key];
  if (!step) return { ok: false, error: `Step "${key}" tidak dikenal.` };

  const cmd = typeof step.cmd === 'function' ? step.cmd() : step.cmd;
  state.running = true; state.currentStep = key; state.startedAt = Date.now();
  state.stepStatus[key] = 'running';
  broadcast('state', state);
  pushLog(`\n$ ${cmd}`);

  currentProc = spawn(cmd, { shell: true, cwd: ROOT, env: { ...process.env, ...(step.env || {}) } });

  // progress sintetis untuk step 'render' — hitung file frame tiap ~2 detik
  // supaya terminal tetap terasa "hidup" walau render.mjs sendiri diam sampai selesai
  let progressTimer = null;
  if (key === 'render') {
    progressTimer = setInterval(() => {
      const n = countRenderedFrames(), total = PROJECT.total || 1;
      const pct = Math.min(100, Math.round((n / total) * 100));
      const elapsed = Math.round((Date.now() - state.startedAt) / 1000);
      broadcast('progress', { rendered: n, total, pct });
      pushLog(`[dashboard] frame ${n}/${total} (${pct}%) — berjalan ${elapsed}s`);
    }, 4000);
  }

  let lastLineOpen = false; // handle \r (overwrite baris) ala terminal asli
  const feed = (buf) => {
    const text = buf.toString('utf8');
    const parts = text.split(/\r\n|\r|\n/);
    parts.forEach((p, i) => {
      if (p === '' && i === parts.length - 1) return;
      pushLog(p);
    });
  };
  currentProc.stdout.on('data', feed);
  currentProc.stderr.on('data', feed);

  currentProc.on('close', (code) => {
    if (progressTimer) clearInterval(progressTimer);
    state.running = false; state.currentStep = null; currentProc = null;
    state.stepStatus[key] = code === 0 ? 'done' : 'error';
    pushLog(code === 0 ? `[dashboard] ✓ selesai (exit 0)` : `[dashboard] ✗ gagal (exit ${code})`);
    broadcast('state', state);
    broadcast('done', { key, code });
  });

  return { ok: true };
}

function stopStep() {
  if (!currentProc) return { ok: false, error: 'Tidak ada proses yang sedang berjalan.' };
  currentProc.kill('SIGTERM');
  pushLog('[dashboard] ⏹ dihentikan oleh user');
  return { ok: true };
}

// ---------------------------------------------------------------------------
// TAG: [danger-zone] — hapus folder frames/ untuk render ulang dari nol.
// Sengaja dipisah dari pipeline biasa dan butuh konfirmasi di UI karena ini
// operasi yang tidak bisa dibatalkan.
// ---------------------------------------------------------------------------
function resetFrames() {
  if (state.running) return { ok: false, error: 'Hentikan proses yang berjalan dulu.' };
  fs.rmSync(path.join(ROOT, 'frames'), { recursive: true, force: true });
  state.stepStatus.render = 'idle';
  pushLog('[dashboard] folder frames/ dihapus — siap render ulang dari frame 0');
  broadcast('state', state);
  return { ok: true };
}

// ---------------------------------------------------------------------------
// TAG: [http-server] — routing: halaman utama, API JSON, SSE live log, dan
// penyaji file gambar/video untuk preview pane (termasuk dukungan Range
// request supaya video final bisa di-scrub, bukan cuma diputar dari awal).
// ---------------------------------------------------------------------------
function serveFile(res, filePath, contentType, { range } = {}) {
  const stat = fs.statSync(filePath);
  if (range) {
    const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
    const start = m[1] ? +m[1] : 0;
    const end = m[2] ? +m[2] : stat.size - 1;
    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${stat.size}`,
      'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1, 'Content-Type': contentType,
    });
    fs.createReadStream(filePath, { start, end }).pipe(res);
  } else {
    res.writeHead(200, { 'Content-Type': contentType, 'Content-Length': stat.size, 'Accept-Ranges': 'bytes' });
    fs.createReadStream(filePath).pipe(res);
  }
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === '/' ) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(HTML);
  }

  if (url.pathname === '/api/state') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({
      project: PROJECT, steps: STEPS_FOR_CLIENT(), state,
      framesRendered: countRenderedFrames(),
      hasFinal: !!findFinalMp4(), hasQa: fs.existsSync(path.join(ROOT, 'out/qa_sheet.jpg')),
    }));
  }

  if (url.pathname === '/api/events') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
    res.write(`event: history\ndata: ${JSON.stringify(state.logBuffer)}\n\n`);
    res.write(`event: state\ndata: ${JSON.stringify(state)}\n\n`);
    sseClients.add(res);
    req.on('close', () => sseClients.delete(res));
    return;
  }

  if (url.pathname === '/api/run' && req.method === 'POST') {
    return readBody(req, (body) => {
      const { step } = JSON.parse(body || '{}');
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(runStep(step)));
    });
  }

  if (url.pathname === '/api/stop' && req.method === 'POST') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(stopStep()));
  }

  if (url.pathname === '/api/reset-frames' && req.method === 'POST') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(resetFrames()));
  }

  if (url.pathname === '/preview/latest.jpg') {
    const f = latestFramePath();
    if (!f) { res.writeHead(404); return res.end(); }
    return serveFile(res, f, 'image/jpeg');
  }

  if (url.pathname === '/preview/qa.jpg') {
    const f = path.join(ROOT, 'out/qa_sheet.jpg');
    if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    return serveFile(res, f, 'image/jpeg');
  }

  if (url.pathname === '/preview/final.mp4') {
    const f = findFinalMp4();
    if (!f) { res.writeHead(404); return res.end(); }
    return serveFile(res, f, 'video/mp4', { range: req.headers.range });
  }

  res.writeHead(404); res.end('not found');
});

function STEPS_FOR_CLIENT() {
  const out = {};
  for (const [k, s] of Object.entries(STEPS)) out[k] = { label: s.label, tag: s.tag };
  return out;
}
function findFinalMp4() {
  try {
    const f = fs.readdirSync(path.join(ROOT, 'out')).find(x => x.endsWith('.mp4'));
    return f ? path.join(ROOT, 'out', f) : null;
  } catch { return null; }
}
function readBody(req, cb) {
  let b = ''; req.on('data', (c) => (b += c)); req.on('end', () => cb(b));
}

server.listen(PORT, '127.0.0.1', () => {
  console.log(`\n  Render Dashboard — ${PROJECT.title}`);
  console.log(`  → http://localhost:${PORT}\n`);
});

// ============================================================================
// TAG: [ui] — halaman tunggal (HTML+CSS+JS inline): tampilan ala editor video
// profesional (sidebar step ala "render queue", preview monitor di tengah,
// terminal live di bawah).
// ============================================================================
const HTML = `<!doctype html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Render Dashboard — ${esc(PROJECT.title)}</title>
<style>
:root{--bg:#1b1d1f;--panel:#232528;--panel2:#2a2d30;--line:#34373a;--accent:#ff8a3d;--ok:#3ddc84;--err:#ff5d5d;--txt:#e7e7e7;--dim:#9a9ea3;}
*{box-sizing:border-box}
html,body{margin:0;height:100%;background:var(--bg);color:var(--txt);font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
.topbar{display:flex;align-items:center;gap:14px;padding:10px 18px;background:#151617;border-bottom:1px solid var(--line)}
.topbar h1{font-size:15px;font-weight:600;margin:0;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pill{font-size:11px;font-weight:700;letter-spacing:.04em;padding:4px 10px;border-radius:20px;background:#3a3d40;color:var(--dim)}
.pill.running{background:#4a3416;color:var(--accent)}
.pill.done{background:#163a26;color:var(--ok)}
.pill.error{background:#3a1616;color:var(--err)}
.layout{display:flex;height:calc(100vh - 46px)}
.sidebar{width:340px;background:var(--panel);border-right:1px solid var(--line);padding:14px;overflow-y:auto;flex-shrink:0}
.sidebar h2{font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--dim);margin:4px 0 10px}
.step{background:var(--panel2);border:1px solid var(--line);border-radius:8px;padding:12px;margin-bottom:10px}
.step .row{display:flex;align-items:center;gap:8px}
.step .label{font-weight:600;font-size:13.5px;flex:1}
.step .tag{font-size:11.5px;color:var(--dim);margin:6px 0 10px;line-height:1.4}
.badge{font-size:10px;font-weight:700;padding:2px 7px;border-radius:10px;background:#3a3d40;color:var(--dim)}
.badge.running{background:#4a3416;color:var(--accent)}
.badge.done{background:#163a26;color:var(--ok)}
.badge.error{background:#3a1616;color:var(--err)}
button{cursor:pointer;border:none;border-radius:6px;padding:7px 12px;font-size:12.5px;font-weight:600;background:var(--accent);color:#1a1200}
button:disabled{opacity:.35;cursor:not-allowed}
button.secondary{background:#3a3d40;color:var(--txt)}
button.danger{background:#5c1f1f;color:#ffdede}
.stop-row{margin-top:14px;display:flex;gap:8px}
.danger-zone{margin-top:18px;padding-top:14px;border-top:1px solid var(--line)}
.danger-zone .tag{color:#c98}
.viewer{flex:1;display:flex;flex-direction:column;min-width:0}
.monitor{flex:1;display:flex;align-items:center;justify-content:center;background:#0e0f10;position:relative;overflow:hidden}
.monitor img,.monitor video{max-width:100%;max-height:100%;object-fit:contain}
.monitor .placeholder{color:var(--dim);font-size:13px;text-align:center}
.monitor .framecount{position:absolute;top:10px;left:12px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;background:#000a;padding:3px 9px;border-radius:5px}
.progressbar{height:6px;background:#0e0f10;border-top:1px solid var(--line)}
.progressbar .fill{height:100%;background:var(--accent);width:0%;transition:width .3s}
.terminal{height:230px;background:#0a0b0c;border-top:1px solid var(--line);display:flex;flex-direction:column;flex-shrink:0}
.terminal .thead{display:flex;align-items:center;gap:8px;padding:6px 12px;border-bottom:1px solid var(--line);font-size:11px;color:var(--dim)}
.dot{width:8px;height:8px;border-radius:50%;background:#3a3d40}
.dot.running{background:var(--accent);animation:pulse 1s infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.3}}
.termlog{flex:1;overflow-y:auto;padding:8px 12px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;line-height:1.5;color:#c9f7d1;white-space:pre-wrap;word-break:break-all}
.termlog .l{opacity:.92}
.termlog .l.cmd{color:var(--accent);opacity:1}
.termlog .l.sys{color:#8fd1ff}
.termlog .l.err{color:var(--err)}
</style></head>
<body>
<div class="topbar">
  <h1>🎬 ${esc(PROJECT.title)}</h1>
  <span id="statusPill" class="pill">IDLE</span>
</div>
<div class="layout">
  <div class="sidebar">
    <h2>Render Pipeline</h2>
    <div id="steps"></div>
    <div class="danger-zone">
      <div class="tag">⚠️ Hapus semua frame yang sudah dirender di frames/ untuk mulai ulang dari frame 0. Tidak bisa dibatalkan.</div>
      <button class="danger" id="btnReset">Hapus frames/ &amp; Render Ulang</button>
    </div>
  </div>
  <div class="viewer">
    <div class="monitor" id="monitor">
      <div class="placeholder">Belum ada frame yang dirender.<br>Klik langkah di sebelah kiri untuk mulai.</div>
      <div class="framecount" id="framecount" style="display:none"></div>
    </div>
    <div class="progressbar"><div class="fill" id="fill"></div></div>
    <div class="terminal">
      <div class="thead"><span class="dot" id="termdot"></span> Terminal Live <span style="flex:1"></span><span id="elapsed"></span></div>
      <div class="termlog" id="termlog"></div>
    </div>
  </div>
</div>
<script>
const stepsEl = document.getElementById('steps');
const termlog = document.getElementById('termlog');
const fill = document.getElementById('fill');
const monitor = document.getElementById('monitor');
const framecount = document.getElementById('framecount');
const statusPill = document.getElementById('statusPill');
const termdot = document.getElementById('termdot');
let STEPS = {}, STATE = {};

function esc(s){return (s+'').replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));}

function render(){
  stepsEl.innerHTML = Object.entries(STEPS).map(([key,s])=>{
    const st = (STATE.stepStatus && STATE.stepStatus[key]) || 'idle';
    const badgeTxt = {idle:'belum jalan',running:'berjalan…',done:'selesai',error:'gagal'}[st];
    const disabled = STATE.running ? 'disabled' : '';
    return \`<div class="step">
      <div class="row"><span class="label">\${esc(s.label)}</span><span class="badge \${st}">\${badgeTxt}</span></div>
      <div class="tag">\${esc(s.tag)}</div>
      <button \${disabled} onclick="runStep('\${key}')">▶ Jalankan</button>
    </div>\`;
  }).join('');
  statusPill.textContent = STATE.running ? 'RUNNING: ' + (STEPS[STATE.currentStep]||{}).label : 'IDLE';
  statusPill.className = 'pill' + (STATE.running ? ' running' : '');
  termdot.className = 'dot' + (STATE.running ? ' running' : '');
}

async function runStep(key){
  const r = await fetch('/api/run',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({step:key})});
  const j = await r.json();
  if(!j.ok) alert(j.error);
}
document.getElementById('btnReset').onclick = async ()=>{
  if(!confirm('Yakin hapus semua frame yang sudah dirender? Tidak bisa dibatalkan.')) return;
  const r = await fetch('/api/reset-frames',{method:'POST'});
  const j = await r.json();
  if(!j.ok) alert(j.error);
};

function appendLog(line){
  const div = document.createElement('div');
  let cls='l'; if(line.startsWith('$ ')) cls+=' cmd'; else if(line.startsWith('[dashboard]')) cls+=' sys'; else if(/error|✗|ERR/i.test(line)) cls+=' err';
  div.className = cls; div.textContent = line;
  termlog.appendChild(div);
  termlog.scrollTop = termlog.scrollHeight;
  while(termlog.children.length > 2000) termlog.removeChild(termlog.firstChild);
}

function refreshMonitor(){
  if(STATE.running && STATE.currentStep==='render'){
    monitor.querySelectorAll('img,video,.placeholder').forEach(e=>e.remove());
    const img = new Image();
    img.onload = ()=>{ monitor.insertBefore(img, framecount); };
    img.src = '/preview/latest.jpg?t=' + Date.now();
  }
}
setInterval(refreshMonitor, 1500);

async function loadFinalIfReady(){
  const r = await fetch('/api/state'); const j = await r.json();
  if(j.hasFinal){
    monitor.querySelectorAll('img,video,.placeholder').forEach(e=>e.remove());
    const v = document.createElement('video'); v.src='/preview/final.mp4'; v.controls=true;
    monitor.insertBefore(v, framecount);
  }
}

const es = new EventSource('/api/events');
es.addEventListener('history', e=>{ JSON.parse(e.data).forEach(appendLog); });
es.addEventListener('log', e=>{ appendLog(JSON.parse(e.data).line); });
es.addEventListener('state', e=>{ STATE = JSON.parse(e.data); render(); });
es.addEventListener('progress', e=>{
  const p = JSON.parse(e.data);
  fill.style.width = p.pct + '%';
  framecount.style.display='block';
  framecount.textContent = p.rendered + ' / ' + p.total + ' frame (' + p.pct + '%)';
});
es.addEventListener('done', e=>{
  const p = JSON.parse(e.data);
  if(p.key==='finish' && p.code===0) loadFinalIfReady();
});

(async ()=>{
  const r = await fetch('/api/state'); const j = await r.json();
  STEPS = j.steps; STATE = j.state; render();
  if(j.framesRendered>0){ fill.style.width = Math.round(j.framesRendered/(j.project.total||1)*100)+'%'; framecount.style.display='block'; framecount.textContent=j.framesRendered+' / '+j.project.total+' frame'; refreshMonitor(); }
  if(j.hasFinal) loadFinalIfReady();
})();

setInterval(()=>{
  if(STATE.running && STATE.startedAt){
    const s = Math.round((Date.now()-STATE.startedAt)/1000);
    document.getElementById('elapsed').textContent = s+'s berjalan';
  } else document.getElementById('elapsed').textContent='';
}, 1000);
</script>
</body></html>`;

function esc(s){ return String(s).replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])); }
