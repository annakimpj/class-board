// 색 고르기 판: 격자 · 스펙트럼 · 슬라이드 탭 (보드 글씨 색, 교사일지 카테고리 색이 같이 씀)
// CP.panel({ cur: () => "#rrggbb", live: c => 고르는 중, done: c => 다 고름, doc })
window.CP = (() => {
  const CSS = `.cp{display:grid;grid-template-columns:minmax(0,1fr);gap:8px;justify-items:center;width:196px}
.cp .cp-tabs{display:flex;gap:2px;width:100%;padding:2px;border-radius:8px;background:#efefed;box-sizing:border-box}
.cp .cp-tabs button{flex:1;min-width:0;display:block;text-align:center;box-shadow:none;height:24px;padding:0;border:0;border-radius:6px;background:none;color:#666;font:12px "Pretendard Variable",Pretendard,"Malgun Gothic",sans-serif;cursor:pointer}
.cp .cp-tabs button.on{background:#fff;color:#222;font-weight:600;box-shadow:0 1px 2px #0002}
.cp .cp-grid{display:grid;grid-template-columns:repeat(12,15px);gap:1px}
.cp .cp-grid button{width:15px;height:15px;padding:0;border:0;border-radius:2px;cursor:pointer;box-shadow:none}
.cp .cp-grid button.on{outline:2px solid #222;outline-offset:1px;position:relative;z-index:1}
.cp .cp-ring{position:relative;width:150px;height:150px;border-radius:50%;cursor:crosshair;touch-action:none;
  background:radial-gradient(circle closest-side,#fff,#fff0),conic-gradient(red,#ff0,lime,cyan,blue,#f0f,red)}
.cp .cp-shade{position:absolute;inset:0;border-radius:50%;background:#000;pointer-events:none}
.cp .cp-ring i{position:absolute;width:12px;height:12px;margin:-8px;border:2px solid #fff;border-radius:50%;box-shadow:0 0 0 1px #0008;pointer-events:none}
.cp .cp-sl{display:grid;gap:10px;width:100%}
.cp label{display:grid;grid-template-columns:40px 1fr;align-items:center;gap:6px;font:12px "Pretendard Variable",Pretendard,"Malgun Gothic",sans-serif;color:#777}
.cp input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:14px;margin:0;border-radius:7px;background:#ddd;cursor:pointer;touch-action:none}
.cp input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:50%;background:transparent;border:3px solid #fff;box-shadow:0 0 0 1px #0009}
.cp input[type=range]::-moz-range-thumb{width:12px;height:12px;border-radius:50%;background:transparent;border:3px solid #fff;box-shadow:0 0 0 1px #0009}
.cp .cp-hex{font:12px ui-monospace,monospace;color:#888}
.cp .cp-rec{display:grid;gap:4px;width:100%;padding-top:8px;border-top:1px solid #e5e5e3;justify-items:start}
.cp .cp-rec small{font:11.5px "Pretendard Variable",Pretendard,"Malgun Gothic",sans-serif;color:#888}
.cp .cp-rec .cp-grid{gap:1px}
.cp[hidden],.cp [hidden]{display:none!important}`;
  const hsv = (h, s, v) => { const f = n => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); }; return "#" + [f(5), f(3), f(1)].map(x => Math.round(x * 255).toString(16).padStart(2, "0")).join(""); };
  const toHsv = hex => { const m = /^#?([0-9a-f]{6})$/i.exec(hex || ""); if (!m) return [0, 0, 0];
    const [r, g, b] = [0, 2, 4].map(i => parseInt(m[1].slice(i, i + 2), 16) / 255), mx = Math.max(r, g, b), d = mx - Math.min(r, g, b);
    const h = !d ? 0 : mx === r ? 60 * (((g - b) / d) % 6) : mx === g ? 60 * ((b - r) / d + 2) : 60 * ((r - g) / d + 4);
    return [(h + 360) % 360, mx ? d / mx : 0, mx]; };
  const HUES = [0, 25, 45, 60, 90, 140, 175, 200, 225, 260, 290, 330], ROWS = [[1, .4], [1, .6], [1, .8], [.85, 1], [.55, 1], [.25, 1]];
  const GRID = [Array.from({ length: 12 }, (_, i) => hsv(0, 0, i / 11)), ...ROWS.map(([s, v]) => HUES.map(h => hsv(h, s, v)))].flat(); // 맨 윗줄: 검정 → 흰색
  function panel({ cur, live, done: done0, recent, doc = document }) { // recent: () => [최근 쓴 색] (있으면 탭 아래에 한 줄)
    if (!doc.getElementById("cp-css")) { const st = doc.createElement("style"); st.id = "cp-css"; st.textContent = CSS; doc.head.append(st); }
    const mk = (tag, cls, txt) => { const e = doc.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; };
    const keep = e => e.preventDefault(); // 누를 때 고른 글자가 풀리지 않게
    const box = mk("div", "cp"), tabs = mk("div", "cp-tabs"), grid = mk("div", "cp-grid"), spec = mk("div", "cp-spec"), sl = mk("div", "cp-sl"), hex = mk("b", "cp-hex");
    const ring = mk("div", "cp-ring"), shade = mk("div", "cp-shade"), knob = mk("i");
    const rng = (max, title) => Object.assign(mk("input"), { type: "range", min: 0, max, step: 1, title });
    const light = rng(100, "밝기"), rH = rng(359, "색상"), rS = rng(100, "진하기"), rV = rng(100, "밝기");
    light.style.width = "150px"; ring.append(shade, knob); spec.style.cssText = "display:grid;gap:8px;justify-items:center";
    spec.append(ring, light);
    for (const [t, r] of [["색상", rH], ["진하기", rS], ["밝기", rV]]) { const l = mk("label"); l.append(mk("span", "", t), r); sl.append(l); }
    let [H, S, V] = toHsv(cur()), pane = "grid";
    try { pane = localStorage.getItem("color-tab") || "grid"; } catch (e) {}
    const now = () => hsv(H, S, V);
    const show = () => {
      const c = now(), r = 75, a = H * Math.PI / 180;
      knob.style.left = r + Math.sin(a) * S * r + "px"; knob.style.top = r - Math.cos(a) * S * r + "px"; shade.style.opacity = 1 - V;
      light.value = rV.value = Math.round(V * 100); rH.value = Math.round(H); rS.value = Math.round(S * 100);
      rH.style.background = "linear-gradient(90deg,red,#ff0,lime,cyan,blue,#f0f,red)";
      rS.style.background = `linear-gradient(90deg,${hsv(H, 0, V)},${hsv(H, 1, V)})`;
      rV.style.background = light.style.background = `linear-gradient(90deg,#000,${hsv(H, S, 1)})`;
      grid.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.c === c)); hex.textContent = c;
    };
    const rec = mk("div", "cp-rec"), drawRec = () => { const L = recent?.() || []; rec.hidden = !L.length;
      rec.replaceChildren(mk("small", "", "최근 사용한 색"), mk("div", "cp-grid", ""));
      rec.lastChild.append(...L.slice(0, 12).map(c => { const b = mk("button"); b.type = "button"; b.style.background = c; b.dataset.c = c; b.title = c; b.onmousedown = keep; b.onclick = () => { [H, S, V] = toHsv(c); show(); done(c); }; return b; })); };
    const done = c => { done0(c); drawRec(); };
    const go = () => { show(); live(now()); }, end = () => done(now());
    grid.append(...GRID.map(c => { const b = mk("button"); b.type = "button"; b.style.background = c; b.dataset.c = c; b.title = c; b.onmousedown = keep;
      b.onclick = () => { [H, S, V] = toHsv(c); show(); done(c); }; return b; }));
    const at = e => { const r = ring.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2;
      H = (Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360; S = Math.min(1, Math.hypot(dx, dy) / (r.width / 2)); if (V < .35) V = 1; go(); }; // 어두운 색에서 휠을 누르면 밝게 (어둡게는 아래 밝기 막대로)
    ring.onmousedown = keep;
    ring.onpointerdown = e => { ring.setPointerCapture(e.pointerId); at(e); ring.onpointermove = at; };
    ring.onpointerup = () => { ring.onpointermove = null; end(); };
    light.oninput = () => { V = light.value / 100; go(); }; light.onchange = end;
    rH.oninput = () => { H = +rH.value; if (!S) S = 1; if (V < .35) V = 1; go(); }; rS.oninput = () => { S = rS.value / 100; go(); }; rV.oninput = () => { V = rV.value / 100; go(); };
    for (const r of [rH, rS, rV]) r.onchange = end;
    const P = { grid: ["격자", grid], spec: ["스펙트럼", spec], sl: ["슬라이드", sl] };
    const tab = k => { pane = P[k] ? k : "grid"; try { localStorage.setItem("color-tab", pane); } catch (e) {} for (const [q, [, el]] of Object.entries(P)) el.hidden = q !== pane; tabs.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.k === pane)); };
    tabs.append(...Object.entries(P).map(([k, [t]]) => { const b = mk("button", "", t); b.type = "button"; b.dataset.k = k; b.onmousedown = keep; b.onclick = () => tab(k); return b; }));
    box.append(tabs, grid, spec, sl, hex, rec); tab(pane); show(); drawRec();
    box.sync = () => { [H, S, V] = toHsv(cur()); show(); drawRec(); }; // 열 때 지금 색으로
    return box;
  }
  return { panel, hsv, toHsv, GRID };
})();
