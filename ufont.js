// 내 글꼴·배경 사진: 선생님이 넣은 파일을 이 기기(IndexedDB)에만 둠. 보드와 교사일지가 같이 씀
// 글꼴 파일(.ttf·.otf·.woff·.woff2)은 브라우저가 그대로 읽어서 변환할 필요 없음 (FontFace)
const UF = (() => {
  const buf = {}; // 이름 → 글꼴 데이터 (새 창에도 넣으려고 들고 있음)
  let dbP;
  const db = () => dbP ||= new Promise((ok, no) => { const r = indexedDB.open("my-files", 1); r.onupgradeneeded = () => r.result.createObjectStore("f"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const req = (mode, fn) => db().then(d => new Promise((ok, no) => { const t = d.transaction("f", mode), r = fn(t.objectStore("f")); t.oncomplete = () => ok(r.result); t.onerror = () => no(t.error); }));
  const fam = n => n ? `"내글꼴 ${n}"` : "";
  const put = (doc, n) => { const F = doc.defaultView.FontFace, f = new F(`내글꼴 ${n}`, buf[n]); doc.fonts.add(f); return f.load(); };
  let ready;
  return {
    fam,
    names: () => Object.keys(buf).sort(),
    // 저장된 글꼴을 모두 이 문서에 등록
    load: () => ready ||= req("readonly", s => s.getAllKeys()).then(ks => Promise.all(ks.filter(k => k.startsWith("font:")).map(async k => {
      const n = k.slice(5); buf[n] = await req("readonly", s => s.get(k)); return put(document, n).catch(() => {});
    }))).catch(() => {}),
    toDoc: doc => Object.keys(buf).forEach(n => put(doc, n).catch(() => {})), // 떼어 낸 창에도
    async add(file) {
      const n = file.name.replace(/\.[^.]+$/, "").replace(/["\\]/g, "").trim().slice(0, 40) || "글꼴";
      const data = await file.arrayBuffer(), f = new FontFace("__test", data);
      await f.load(); // 글꼴이 아니면 여기서 오류
      buf[n] = data; await req("readwrite", s => s.put(data, "font:" + n)); await put(document, n); return n;
    },
    async del(n) { delete buf[n]; await req("readwrite", s => s.delete("font:" + n)); },
    get: k => req("readonly", s => s.get(k)).catch(() => null),
    set: (k, v) => req("readwrite", s => v == null ? s.delete(k) : s.put(v, k)),
    // 넣은 글꼴 목록 (✕로 지우기)
    manage(after) {
      const box = document.createElement("div"); box.className = "uf-list";
      const draw = () => { box.replaceChildren(...this.names().map(n => { const b = document.createElement("span"), x = document.createElement("button");
        b.textContent = n; b.style.fontFamily = fam(n); x.textContent = "✕"; x.title = n + " 지우기";
        x.onclick = async () => { if (!confirm(`'${n}' 글꼴을 지울까요?`)) return; await this.del(n); draw(); after?.(); }; b.append(x); return b; }));
        if (!box.children.length) box.textContent = "아직 넣은 글꼴이 없어요."; };
      this.load().then(draw); box.refill = draw; return box;
    },
    // 글꼴 고르기: [기본, 내 글꼴들…, + 글꼴 파일 넣기]. 고르면 onPick(이름 또는 "")
    picker(cur, onPick, base = "기본 글꼴") {
      const d = document, sel = d.createElement("select"), file = Object.assign(d.createElement("input"), { type: "file", accept: ".ttf,.otf,.woff,.woff2", hidden: true });
      const fill = v => { sel.replaceChildren(new Option(base, ""), ...this.names().map(n => Object.assign(new Option(n, n), { style: `font-family:${fam(n)}` })), new Option("+ 글꼴 파일 넣기…", "+")); sel.value = this.names().includes(v) ? v : ""; sel.dataset.v = sel.value; };
      sel.onchange = () => { if (sel.value === "+") { sel.value = sel.dataset.v; file.click(); return; } sel.dataset.v = sel.value; onPick(sel.value); };
      file.onchange = async () => { const f = file.files[0]; file.value = ""; if (!f) return;
        try { const n = await this.add(f); fill(n); onPick(n); } catch (e) { alert("글꼴 파일을 읽지 못했어요. .ttf · .otf · .woff 파일인지 확인해 주세요."); } };
      fill(cur); this.load().then(() => fill(sel.dataset.v || cur));
      const wrap = d.createElement("span"); wrap.className = "uf-pick"; wrap.append(sel, file); wrap.refill = () => fill(sel.dataset.v); return wrap;
    },
  };
})();
