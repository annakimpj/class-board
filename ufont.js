// 내 글꼴·배경 사진: 선생님이 넣은 파일을 이 기기(IndexedDB)에 두고, 로그인하면 글꼴은 서버(boards/{uid}/fonts)에도 올려 휴대폰·다른 PC가 받아 감
// .ttf·.otf는 넣을 때 .woff로 바꿔 둠 (표마다 zlib 압축 → 대개 절반 크기). .woff·.woff2는 그대로
const UF = (() => {
  const buf = {}; // 이름 → 글꼴 데이터 (새 창에도 넣으려고 들고 있음)
  let dbP, cl = null, ready;
  const live = new Set(), refill = () => live.forEach(r => { const s = r.deref(); s ? s._fill(s.dataset.v) : live.delete(r); }); // 글꼴을 넣거나 지우면 열려 있는 고르기 칸마다 목록을 새로
  const db = () => dbP ||= new Promise((ok, no) => { const r = indexedDB.open("my-files", 1); r.onupgradeneeded = () => r.result.createObjectStore("f"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const req = (mode, fn) => db().then(d => new Promise((ok, no) => { const t = d.transaction("f", mode), r = fn(t.objectStore("f")); t.oncomplete = () => ok(r.result); t.onerror = () => no(t.error); }));
  const BUILT = { "프리텐다드": '"Pretendard Variable"', "IBM Plex Sans KR": '"IBM Plex Sans KR"', "도현": '"Do Hyeon"', "고운돋움": '"Gowun Dodum"' }; // 늘 있는 글꼴 (페이지 head에서 불러 둠)
  const fam = n => BUILT[n] || (n ? `"내글꼴 ${n}"` : "");
  const put = (doc, n) => { const F = doc.defaultView.FontFace, f = new F(`내글꼴 ${n}`, buf[n]); doc.fonts.add(f); return f.load(); };
  const keep = async (n, data) => { buf[n] = data; await req("readwrite", s => s.put(data, "font:" + n)); await put(document, n).catch(() => {}); };
  const drop = async n => { delete buf[n]; await req("readwrite", s => s.delete("font:" + n)); };

  // TTF/OTF → WOFF 1.0 (W3C 규격: 머리 44바이트 + 표 목록 20바이트씩 + 표마다 zlib 압축, 4바이트 맞춤)
  async function toWoff(ab) {
    const v = new DataView(ab), sig = v.getUint32(0);
    if (sig !== 0x00010000 && sig !== 0x4F54544F && sig !== 0x74727565) return ab; // ttf·otf만 (woff·woff2는 그대로)
    const nt = v.getUint16(4), a4 = n => (n + 3) & ~3, tabs = [];
    for (let i = 0; i < nt; i++) { const p = 12 + i * 16; tabs.push({ tag: v.getUint32(p), sum: v.getUint32(p + 4), off: v.getUint32(p + 8), len: v.getUint32(p + 12) }); }
    tabs.sort((a, b) => a.tag - b.tag);
    const z = async u => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new CompressionStream("deflate"))).arrayBuffer());
    for (const t of tabs) { const raw = new Uint8Array(ab, t.off, t.len), c = await z(raw); t.data = c.length < t.len ? c : raw; }
    let size = 44 + 20 * nt, total = 12 + 16 * nt; for (const t of tabs) { size += a4(t.data.length); total += a4(t.len); }
    const out = new Uint8Array(size), o = new DataView(out.buffer);
    o.setUint32(0, 0x774F4646); o.setUint32(4, sig); o.setUint32(8, size); o.setUint16(12, nt); o.setUint32(16, total); o.setUint16(20, 1);
    let p = 44 + 20 * nt;
    tabs.forEach((t, i) => { const d = 44 + i * 20; o.setUint32(d, t.tag); o.setUint32(d + 4, p); o.setUint32(d + 8, t.data.length); o.setUint32(d + 12, t.len); o.setUint32(d + 16, t.sum); out.set(t.data, p); p += a4(t.data.length); });
    return out.buffer;
  }

  // ───── 서버: fonts/{이름} = {name, n, size, at}, 조각 fonts/{이름}/c/{i} = {d: 바이트 90만씩}. fonts/_set = 고른 글꼴 (교사일지)
  const CH = 900000, MAX = 30e6;
  const col = () => cl.f.collection(cl.f.db, "boards", cl.uid, "fonts");
  const did = n => (n === "_set" ? "_set_" : n).replace(/\//g, "_");
  const meta = () => { try { return JSON.parse(localStorage.getItem("uf-cloud")) || {}; } catch (e) { return {}; } }; // 서버에서 받은/올린 글꼴: 이름 → 올린 시각
  const metaSet = m => { try { localStorage.setItem("uf-cloud", JSON.stringify(m)); } catch (e) {} };
  async function up(n) {
    const f = cl.f, u8 = new Uint8Array(buf[n]), cnt = Math.ceil(u8.length / CH), at = Date.now(), ref = f.doc(col(), did(n));
    if (u8.length > MAX) return;
    for (let i = 0; i < cnt; i++) await f.setDoc(f.doc(ref, "c", String(i)), { d: f.Bytes.fromUint8Array(u8.slice(i * CH, (i + 1) * CH)) });
    await f.setDoc(ref, { name: n, n: cnt, size: u8.length, at });
    metaSet({ ...meta(), [n]: at });
  }
  async function cloudDel(n) {
    const f = cl.f, ref = f.doc(col(), did(n)), s = await f.getDoc(ref), cnt = s.exists() ? s.data().n : 0;
    await f.deleteDoc(ref); for (let i = 0; i < cnt; i++) await f.deleteDoc(f.doc(ref, "c", String(i))).catch(() => {});
    const m = meta(); delete m[n]; metaSet(m);
  }

  const U = {
    fam,
    names: () => Object.keys(buf).sort(),
    has: n => !!BUILT[n] || n in buf, // 고를 수 있는 글꼴인지 (기본 글꼴 포함)
    onchange: null, // 서버에서 글꼴을 받거나 지웠을 때 (화면 다시 그리기)
    // 저장된 글꼴을 모두 이 문서에 등록
    load: () => ready ||= req("readonly", s => s.getAllKeys()).then(ks => Promise.all(ks.filter(k => k.startsWith("font:")).map(async k => {
      const n = k.slice(5); buf[n] = await req("readonly", s => s.get(k)); return put(document, n).catch(() => {});
    }))).catch(() => {}),
    toDoc: doc => Object.keys(buf).forEach(n => put(doc, n).catch(() => {})), // 떼어 낸 창에도
    // 로그인하면: 서버 글꼴을 받고(없는 것·바뀐 것만), 서버에서 지운 건 지우고, 로그인 전에 넣은 건 올림. 돌려주는 값: 고른 글꼴 {journal}
    async cloud(f, uid) {
      cl = { f, uid }; await U.load();
      const snap = await f.getDocs(col()), m = meta(), seen = new Set(); let set = {}, changed = false;
      for (const d of snap.docs) {
        const x = d.data(); if (d.id === "_set") { set = x; continue; }
        seen.add(x.name); if (buf[x.name] && m[x.name] === x.at) continue;
        try {
          const parts = await Promise.all(Array.from({ length: x.n }, (_, i) => f.getDoc(f.doc(d.ref, "c", String(i))).then(s => s.data().d.toUint8Array())));
          const all = new Uint8Array(x.size); let o = 0; for (const p of parts) { all.set(p, o); o += p.length; }
          await keep(x.name, all.buffer); m[x.name] = x.at; changed = true;
        } catch (e) {}
      }
      for (const n of Object.keys(m)) if (!seen.has(n)) { delete m[n]; if (buf[n]) { await drop(n); changed = true; } }
      metaSet(m);
      for (const n of Object.keys(buf)) if (!seen.has(n)) up(n).catch(() => {});
      if (changed) { refill(); U.onchange?.(); }
      return set;
    },
    pref: (k, v) => cl && cl.f.setDoc(cl.f.doc(col(), "_set"), { [k]: v }, { merge: true }).catch(() => {}),
    async add(file) {
      const n = file.name.replace(/\.[^.]+$/, "").replace(/["\\]/g, "").trim().slice(0, 40) || "글꼴";
      const raw = await file.arrayBuffer(), ok = async d => { await new FontFace("__test", d).load(); return d; };
      const data = await ok(await toWoff(raw)).catch(() => ok(raw)); // 바꾼 게 안 읽히면 원래 파일로 (원래도 안 되면 글꼴이 아님 → 오류)
      await keep(n, data); refill();
      if (cl) up(n).catch(() => {}); // 휴대폰·다른 PC로
      return n;
    },
    async del(n) { await drop(n); refill(); if (cl) await cloudDel(n).catch(() => {}); },
    get: k => req("readonly", s => s.get(k)).catch(() => null),
    set: (k, v) => req("readwrite", s => v == null ? s.delete(k) : s.put(v, k)),
    // 넣은 글꼴 목록 (✕로 지우기)
    manage(after) {
      const box = document.createElement("div"); box.className = "uf-list";
      const draw = () => { box.replaceChildren(...U.names().map(n => { const b = document.createElement("span"), x = document.createElement("button");
        b.textContent = n; b.style.fontFamily = fam(n); x.textContent = "✕"; x.title = n + " 지우기";
        x.onclick = async () => { if (!confirm(`'${n}' 글꼴을 지울까요? (로그인한 다른 기기에서도 지워져요)`)) return; await U.del(n); draw(); after?.(); }; b.append(x); return b; }));
        if (!box.children.length) box.textContent = "아직 넣은 글꼴이 없어요."; };
      U.load().then(draw); box.refill = draw; return box;
    },
    // 글꼴 고르기: [기본, 내 글꼴들…, + 글꼴 파일 넣기]. 고르면 onPick(이름 또는 "")
    picker(cur, onPick, base = "기본 글꼴") {
      const d = document, sel = d.createElement("select"), file = Object.assign(d.createElement("input"), { type: "file", accept: ".ttf,.otf,.woff,.woff2", hidden: true });
      const fill = v => { sel.replaceChildren(new Option(base, ""), ...[...Object.keys(BUILT), ...U.names()].map(n => Object.assign(new Option(n, n), { style: `font-family:${fam(n)}` })), new Option("+ 글꼴 파일 넣기…", "+")); sel.value = BUILT[v] || U.names().includes(v) ? v : ""; sel.dataset.v = sel.value; };
      sel.onchange = () => { if (sel.value === "+") { sel.value = sel.dataset.v; file.click(); return; } sel.dataset.v = sel.value; onPick(sel.value); };
      file.onchange = async () => { const f = file.files[0]; file.value = ""; if (!f) return;
        try { const n = await U.add(f); fill(n); onPick(n); } catch (e) { alert("글꼴 파일을 읽지 못했어요. .ttf · .otf · .woff 파일인지 확인해 주세요."); } };
      sel._fill = fill; live.add(new WeakRef(sel));
      fill(cur); U.load().then(() => fill(sel.dataset.v || cur));
      const wrap = d.createElement("span"); wrap.className = "uf-pick"; wrap.append(sel, file); wrap.refill = () => fill(sel.dataset.v); return wrap;
    },
    _toWoff: toWoff,
  };
  return U;
})();
