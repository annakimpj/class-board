// 반편성 본체와 공통 도구: 교사일지(journal.html)와 따로 쓰는 반편성(ban.html)이 같이 씀. 고치면 두 곳의 ?v= 숫자를 올려요
// 화면마다 따로 정하는 것: BAN_LINK, jAuthed, jUser, jfb, jLogin, draw, clsS, clsSave, clsGuest, CLS_LOGIN, clsTip
const $ = id => document.getElementById(id);
const el = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) k.startsWith("on") ? e[k] = v : e.setAttribute(k, v); e.append(...kids.flat().filter(x => x != null && x !== false)); return e; };
// 선 아이콘 (보드 아이콘과 같은 모양)
const IC = { fileout: '<path d="M11 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v3"/><path d="M13 3v5h5M8 11h5M8 14h3"/><circle cx="17" cy="17" r="4.5"/><path d="M17 19.5v-5M15 16.5l2-2 2 2"/>', share: '<circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="6" r="2.6"/><circle cx="18" cy="18" r="2.6"/><path d="M8.3 10.8l7.4-3.6M8.3 13.2l7.4 3.6"/>', upload: '<path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"/>', download: '<path d="M12 4v12M7 11l5 5 5-5M4 16v4h16v-4"/>', sheet: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M10 3v18"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>', print: '<path d="M7 8V3h10v5M7 17H4v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7h-3"/><path d="M7 14h10v7H7z"/>', trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>', spoon: '<ellipse cx="8" cy="6.5" rx="2.6" ry="3.6"/><path d="M8 10.1V21M15 3l1 18M19.5 3 18 21"/>', copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>', undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>', reset: '<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M18.5 2.5 19 7l-4.5.5"/>', bulb: '<path d="M9 18v-1.5c0-1.3-.6-2.2-1.5-3.2A6 6 0 1 1 16.5 13.3c-.9 1-1.5 1.9-1.5 3.2V18M9.5 21h5"/><path d="M10 9.5l1.6 1.6 2.6-2.8M12 1v1.5M4.2 4.2l1 1M19.8 4.2l-1 1M1.5 10H3M21 10h1.5"/>', gear: '<path d="M10.3 4.3c.4-1.8 2.9-1.8 3.4 0a1.7 1.7 0 0 0 2.6 1.1c1.5-.9 3.3.8 2.4 2.4a1.7 1.7 0 0 0 1 2.5c1.8.5 1.8 3 0 3.4a1.7 1.7 0 0 0-1 2.6c.9 1.5-.8 3.3-2.4 2.4a1.7 1.7 0 0 0-2.6 1c-.4 1.8-2.9 1.8-3.3 0a1.7 1.7 0 0 0-2.6-1c-1.5.9-3.3-.8-2.4-2.4a1.7 1.7 0 0 0-1-2.6c-1.8-.4-1.8-2.9 0-3.4a1.7 1.7 0 0 0 1-2.5c-.9-1.6.8-3.3 2.4-2.4 1 .6 2.3.1 2.5-1.1z"/><circle cx="12" cy="12" r="3"/>', span: '<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>', rep: '<path d="M12 12c-2-3-3.5-4-5.5-4a4 4 0 0 0 0 8c2 0 3.5-1 5.5-4s3.5-4 5.5-4a4 4 0 0 1 0 8c-2 0-3.5-1-5.5-4z"/>', cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>', pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>', note: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h7"/>',
  book: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5zM5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3M9 7h6"/>', plus: '<path d="M12 5v14M5 12h14"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  info: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.4"/><path d="M5.6 16.5c.8-1.5 2-2.3 3.4-2.3s2.6.8 3.4 2.3M14.5 10h4.5M14.5 13.5h3.5"/>',
  att: '<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M8 2.5v3M16 2.5v3M8.5 13l2.5 2.5 4.5-5"/>', box: '<path d="M3 5h18v4H3zM5 9v10h14V9M10 13h4"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h3.6a2 2 0 0 1 1.5.7l1.3 1.6a2 2 0 0 0 1.5.7H19a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  memo: '<path d="M5 3.5h10.5L19 7v13.5H5zM15.5 3.5V7H19M8 9.5h5M8 12.5h5M8 15.5h8"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  cake: '<path d="M12 7 6.2 19M12 7l5.8 12M8.9 13.5l4.8-3M6.9 17.6l8.6-3.5M11 19l6.1-1.8"/><rect x="4.5" y="19" width="15" height="2.6" rx="1.3"/><path d="M12 6.4 9 4.6v3.2zM12 6.4l3-1.8v3.2zM12 6.4V3.4"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"/>', belloff: '<path d="M6 16V11a6 6 0 0 1 9.5-4.9M18 11v5l1.5 2H8M10 20.5a2 2 0 0 0 4 0M4 4l16 16"/>' };
const ico = n => { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "i"); s.innerHTML = IC[n]; return s; };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function ask(text, ok = "확인", cancel = "취소", near = null) { // 창 안 팝업. near(누른 버튼)가 있으면 그 옆에 작게
  return new Promise(res => {
    const done = v => { m.remove(); res(v); };
    const m = el("div", { class: "ring" + (near ? " near" : ""), onmousedown: e => { if (near && e.target === m) done(false); } },
      el("div", {}, el("p", {}, text), el("div", { class: "btns" }, cancel ? el("button", { type: "button", onclick: () => done(false) }, cancel) : null, el("button", { type: "button", class: "main", onclick: () => done(true) }, ok))));
    m.onkeydown = e => { if (e.key === "Escape") { e.stopPropagation(); done(false); } };
    document.body.append(m); m.querySelector(".main").focus();
    if (near?.isConnected) {
      const r = near.getBoundingClientRect(), b = m.firstChild, w = b.offsetWidth, hh = b.offsetHeight;
      b.style.left = Math.max(8, Math.min(r.right - w, innerWidth - w - 8)) + "px";
      b.style.top = (r.bottom + 6 + hh < innerHeight - 8 ? r.bottom + 6 : Math.max(8, r.top - hh - 6)) + "px";
    }
  });
}
// ── 작은 팝업 (누른 곳 바로 옆). 바깥을 누르거나 Esc면 닫힘
function pop(anchor, title, icon, body, onSave, o = {}) {
  document.querySelectorAll(".pop-wrap").forEach(x => x.remove());
  const f = el("form", { class: "pop" + (o.cls ? " " + o.cls : "") }, el("h3", {}, ico(icon), title, o.head || null, el("button", { type: "button", class: "pop-x", "aria-label": "닫기", title: "닫기 (Esc)", onclick: () => close() }, "✕")), ...body,
    o.noFoot ? null : el("div", { class: "btns" }, o.foot || null, el("button", { type: "button", onclick: () => close() }, o.cancel || "닫기"), o.noSave ? null : el("button", { class: "main" }, o.save || "저장")));
  const wrap = el("div", { class: "pop-wrap", onmousedown: e => { if (e.target === wrap) close(); } }, f);
  const close = () => { o.onClose?.(); wrap.remove(); draw(); };
  f.onsubmit = e => { e.preventDefault(); if (onSave() !== false) close(); };
  f.addEventListener("keydown", e => { if (e.key === "Escape") close(); if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); f.requestSubmit(); } });
  document.body.append(wrap);
  const r = anchor?.getClientRects().length ? anchor.getBoundingClientRect() : null, fw = f.offsetWidth, fh = f.offsetHeight;
  let x = r ? r.left : (innerWidth - fw) / 2, y = r ? r.bottom + 6 : (innerHeight - fh) / 2;
  if (r && y + fh > innerHeight - 8) y = r.top - fh - 6; // 아래에 자리가 없으면 위로
  if (r && x + fw > innerWidth - 8) x = r.right - fw;
  f.style.left = Math.max(8, Math.min(x, innerWidth - fw - 8)) + "px"; f.style.top = Math.max(8, Math.min(y, innerHeight - fh - 8)) + "px";
  setTimeout(() => f.querySelector("input[type=text], textarea")?.focus());
  o.opened?.();
  return close;
}
function clsXlSave(X, wb, name, dv) { // 첫 시트 칸에 고르는 목록(데이터 유효성) 넣고 저장. SheetJS 무료판이 못 써서 xlsx(zip) 안 시트 XML에 직접 넣음. 목록 밖 글도 적을 수는 있게
  const z = X.CFB.read(new Uint8Array(X.write(wb, { type: "array", bookType: "xlsx" })), { type: "array" }), f = X.CFB.find(z, "/xl/worksheets/sheet1.xml");
  const v = `<dataValidations count="${dv.length}">${dv.map(([r, l]) => `<dataValidation type="list" allowBlank="1" showErrorMessage="0" sqref="${r}"><formula1>"${l}"</formula1></dataValidation>`).join("")}</dataValidations>`;
  f.content = new TextEncoder().encode(new TextDecoder().decode(f.content).replace(/(<\/sheetData>(?:<mergeCells[\s\S]*?<\/mergeCells>)?)/, "$1" + v));
  const a = el("a", { href: URL.createObjectURL(new Blob([X.CFB.write(z, { fileType: "zip", type: "array" })], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" })), download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
async function xlsxLib() {
  if (window.XLSX) return window.XLSX;
  await new Promise((res, rej) => document.head.append(el("script", { src: "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js", onload: res, onerror: rej })));
  return window.XLSX;
}
const jb64 = buf => { const u = new Uint8Array(buf); let x = ""; for (let i = 0; i < u.length; i += 0x8000) x += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(x); };
const junb64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0)), jTE = new TextEncoder(), jTD = new TextDecoder();
const FB = "https://www.gstatic.com/firebasejs/10.14.1/";
const FB_CONFIG = { apiKey: "AIzaSyCEsOWNlfwrGdTKfbgL-C6JTPlc7Z3pUmo", authDomain: "class-board-aeed0.firebaseapp.com", projectId: "class-board-aeed0",
  storageBucket: "class-board-aeed0.firebasestorage.app", messagingSenderId: "826892766619", appId: "1:826892766619:web:67ca38017c7d580801a53e" };
const CLS_HTML = `    <div class="box"><div class="bar"><b>반편성</b><span class="tip" id="cls-sum"></span><button type="button" id="cls-askst" title="담임 선생님께 보낸 명단 링크: 반마다 링크 복사·열어서 고치기 (나만 보여요)" hidden></button><span class="tip cls-st" id="cls-st" hidden></span><span class="cls-here" id="cls-here" hidden></span><span class="tip cls-guest" id="cls-guest" hidden>로그인 안 함 · 이 브라우저에만 저장돼요 (공용 PC면 다 쓴 뒤 🗑로 비우기) <button type="button" class="lk" id="cls-login">로그인</button></span><span class="sp"></span>
        <button id="cls-form" title="반·번호·이름·생년월일·성별·학습·다문화·특수·VIP(학생)·VVIP(학부모)·유니콘·쌍둥이·비고 칸이 있는 빈 양식 (적는 법 안내 시트 포함)">엑셀 양식</button><button id="cls-up" title="반마다 명단 엑셀을 여러 개 한꺼번에 골라도 돼요">엑셀 넣기</button><input type="file" id="cls-file" accept=".xlsx,.xls,.csv" multiple hidden><button id="cls-paste">붙여 넣기</button><button id="cls-ask">링크로 명단 받기</button>
        <label class="tip">새 반 <input type="number" id="cls-n" min="2" max="20"> 개</label><label class="tip" title="특수아동 1명이 있는 반은 이만큼 인원을 적게 받아요 (중증은 두 배)">특수 감산 <input type="number" id="cls-cut" min="0" max="10"> 명</label><button class="main" id="cls-go">나누기</button><button id="cls-back" title="손으로 바꾼 것을 모두 버리고 나누기 바로 뒤로 (공유 중이면 공유 암호를 한 번 더)" hidden></button><button id="cls-out">엑셀로 내보내기</button><button id="cls-pdf" title="가로 한 장에 반을 최대한 많이. 처음엔 이름·성별·생년월일, 넣을 정보를 골라요. 인쇄 창에서 'PDF로 저장'을 고르면 PDF가 돼요">명단 PDF</button><button id="cls-share" title="동학년 선생님께 지금 결과를 보여 주고 의견을 받아요 (다른 선생님은 로그인 없이 링크+공유 암호로. 반 바꾸기는 나만 또는 모두)">공유</button><button id="cls-clear" class="cls-del" title="비우기 (명단·묶음·결과를 모두 지워요)" aria-label="비우기"></button><span class="cls-q" tabindex="0" aria-label="반편성 도움말">ⓘ<span class="cls-qp" role="tooltip">
<b>반 바꾸기</b><span>학생을 눌러 고르면(여러 명도) 아래에 단추가 떠요: 맞바꾸기 · 옮기기 · 분리하기 · 묶기 · 반 지정</span><span>끌어서 다른 반에 놓아도 옮겨져요</span><span>학생을 <em>오른쪽 버튼</em>으로 누르면 성별·학습·다문화·특수·VIP·VVIP·유니콘·쌍둥이·메모를 고쳐요</span>
<b>꼬리표</b><span>V = VIP · VV = VVIP · U = 유니콘 · 특 = 특수(특중 = 중증) · 다상/다중/다하 = 다문화(한국어) · 쌍 = 쌍둥이 · 분1/고1 = 분리·묶기</span>
<b>분리 · 묶기</b><span><em class="r">분리</em> 묶음 안 학생끼리 모두 다른 반</span><span><em class="b">묶기</em> 묶음 안 학생끼리 같은 반</span>
<b>쌍둥이 · 동명이인</b><span>쌍둥이(엑셀 '쌍둥이' 칸에 서로의 이름이나 같은 글자)는 분리 칸에 저절로 들어가요</span><span>쌍마다 '⇄ 묶기'를 누르면 같은 반</span><span>동명이인은 분리 (성이 달라도 이름이 같으면: 김하늘·이하늘)</span>
<b>고르게 나누는 것</b><span>인원 · 남녀 · 학습 · 원래 반 (원래 반의 남·여도)</span><span>다문화: 한국어 하(인사말) · 중(의사소통) · 상(수업 참여), 하일수록 무겁게</span><span>특수: 중증일수록 무겁게</span><span>VIP(학생 지도가 어려움) 1점 · VV(학부모 대응이 어려움) 2점 · 둘 다 3점, 반마다 점수 합</span><span>🦄 유니콘(말 잘 듣는 학생)</span>
<b>공유</b><span>링크와 공유 암호를 아는 선생님은 로그인 없이 보고 의견을 달아요</span><span>공유한 뒤 여기서 바꾼 것도 저절로 올라가요 · 공유 화면에서도 파일 받기로 엑셀·PDF를 받아요 (생년월일 포함, 메모는 올리지 않아요)</span><span>명단 링크로 담임 선생님이 고친 것은 이 화면이 꺼져 있어도 공유 화면에 바로 보여요</span><span>암호를 잊으면 공유 단추를 눌러 다시 봐요</span><button type="button" class="cls-qx main" id="cls-qx">닫기</button></span></span></div><div class="cls-go-to" id="cls-go-to" hidden><a href="journal.html">📒 교사일지</a><a href="./">🏫 우리반 보드</a></div>
      <div class="cls-top" id="cls-top"><div class="cls-grp" id="cls-sep"></div><div class="cls-grp" id="cls-tog"></div></div>
      <div class="lg" id="cls-lg" hidden></div>
      <div class="cls-cols" id="cls-cols"></div>
      <div class="cls-stat" id="cls-stat"></div>
      <details class="cls-nb" id="cls-nb" hidden><summary><b>선생님들 의견 · 수정 기록</b><span class="tip" id="cls-nt"></span><button type="button" id="cls-nr">새로 고침</button></summary><div class="cls-n2"><div class="cls-nc op"><div class="cls-nh"><b>💬 선생님들 의견</b></div><div class="cls-notes" id="cls-nl"></div></div><div class="cls-nc lg"><div class="cls-nh"><b>🕘 수정 기록</b><small class="tip">누가 무엇을 바꿨는지</small></div><div class="cls-notes" id="cls-log"></div></div></div></details></div>`;
// ── 반편성: 여러 반 명단(엑셀)을 한 목록으로 모아 새 반으로 나눔. 학생 정보라 J 안에 두어 다른 일지처럼 잠가서 올라감
//   J.cls = { kids: [{ id, from(지금 반), no, name, sex, lv(학습), multi, spec, vip(관심 학생), pvip(VVIP: 학부모), uni(유니콘: 말 잘 듣는 학생), twin, memo, to(새 반) }], sep: [[id]], tog: [[id]], n, cut(특수 감산), twin("분리"|"같이"), base({ id: 반 } 나누기 바로 뒤) }
const CLS_XL = [["반", "from"], ["번호", "no"], ["이름", "name"], ["성별", "sex"], ["학습", "lv"], ["다문화", "multi"], ["특수", "spec"], ["VIP", "vip"], ["학부모", "pvip"], ["유니콘", "uni"], ["쌍둥이", "twin"], ["생년월일", "birth"], ["비고", "memo"]];
const clsSp = k => clsYes(k.spec) ? (/중/.test(k.spec) ? 2 : 1) : 0; // 특수: 경증(경·O) 1, 중증(중) 2
const clsKo = k => clsYes(k.multi) ? ({ 상: 1, 하: 3 }[String(k.multi).match(/[상중하]/)?.[0]] || 2) : 0; // 다문화 한국어: 상 1, 중(·O) 2, 하 3
const clsPt = k => clsYes(k.vip) + 2 * clsYes(k.pvip); // 부담 점수: VIP 1, VVIP(학부모) 2, 둘 다 3
const clsYes = v => !!v && !/^(x|n|no|-|0|아니|없)/i.test(String(v).trim());
const clsFrom = v => (String(v).match(/\d+(?=\D*$)/) || [String(v).trim()])[0]; // 5학년 1반 → 1, 가람반은 그대로
function clsRows(rows, from0) { // 표(줄×칸) → 학생들. 머리줄 = '이름'이 있는 줄
  const hi = rows.findIndex(r => r.some(c => /^(이름|성명)$/.test(String(c).replace(/[\s*]/g, "")))); if (hi < 0) return []; // 필수 칸은 머리에 * (이름*), 학교 양식은 성명
  const head = rows[hi].map(c => String(c).replace(/\s/g, "")), ix = CLS_XL.map(([h]) => head.findIndex(c => c.startsWith(h) || (h === "이름" && c === "성명") || (h === "번호" && /번호/.test(c)) || (h === "학습" && /학력|성적/.test(c)) || (h === "VIP" && /관심|금쪽/.test(c) && !/부모/.test(c)) || (h === "학부모" && /VVIP|부모|민원/.test(c)) || (h === "비고" && /특이|메모/.test(c))));
  return rows.slice(hi + 1).map((r, j) => { const v = {}; CLS_XL.forEach(([, k], i) => v[k] = ix[i] < 0 ? "" : String(r[ix[i]] ?? "").trim()); v.id = uid() + j; return v; }).filter(v => v.name && !/^예\)/.test(v.name)).map(v => ({ ...v,
    from: clsFrom(v.from || from0), sex: /^(여|f|w|♀|[24]$)/i.test(v.sex) ? "여" : /^(남|m|b|♂|[13]$)/i.test(v.sex) ? "남" : "", lv: v.lv.replace(/[^상중하]/g, "").slice(0, 1) || v.lv }));
}
const clsTwins = K => { const tw = {}, P = new Map(); // 쌍둥이 쌍: 엑셀 '쌍둥이' 칸에 서로의 이름이나 같은 글자 → [[id]]
  K.forEach(k => { if (!k.twin) return; const o = K.find(x => x !== k && x.name === k.twin); if (o) { const ids = [k.id, o.id].sort(); P.set(ids.join("|"), ids); } else (tw[k.twin] ||= []).push(k.id); });
  Object.values(tw).forEach(ids => ids.length > 1 && P.set([...ids].sort().join("|"), [...ids].sort())); return [...P.values()]; };
const clsTwTog = (S, ids) => S.twinTog ? S.twinTog.includes([...ids].sort().join("|")) : S.twin === "같이"; // 쌍마다 분리/고정 (부모 의견). 예전 전체 설정(S.twin)은 처음 값
function clsRules(K, S) { // 분리·고정 묶음(S.sep, S.tog: [[학생 id]]) + 쌍둥이 + 같은 이름 → [{ tog, ids, hom }]
  const R = [], have = new Set(K.map(k => k.id));
  [["sep", false], ["tog", true]].forEach(([g, tog]) => (S[g] || []).forEach((ids, gi) => { ids = ids.filter(i => have.has(i)); if (ids.length > 1) R.push({ tog, ids, pri: gi }); })); // 분리 순위 = 칸 순서 (분리 1이 가장 먼저)
  clsTwins(K).forEach(ids => R.push({ tog: clsTwTog(S, ids), twin: true, ids, pri: 1e3 }));
  Object.values(Object.groupBy(K, k => clsGiven(k.name))).forEach(L => L.length > 1 && !(S.homK || []).includes(clsHomKey(L)) && R.push({ tog: false, hom: true, ids: L.map(k => k.id), pri: 1e3 + 1 })); // 분리 칸으로 옮긴 같은 이름은 거기 순위대로
  return R;
}
function clsSplit(K, n, R, cut = 0) { // 여러 번 나눠 보고 가장 고른 것 (조건 어김이 적은 것 먼저)
  let best = null; for (let t = 0; t < 8; t++) { const r = clsTry(K, n, R, cut), c = best && clsCmpV(r.v, best.v); if (!best || c < 0 || (c === 0 && r.score < best.score)) best = r; } return best.to;
}
// 어긴 분리 순위 목록 비교: 높은 순위(작은 수)를 덜 어긴 쪽이 낫다. 음수면 A가 나음
const clsCmpV = (A, B) => { for (let i = 0; i < Math.max(A.length, B.length); i++) { const a = A[i] ?? Infinity, b = B[i] ?? Infinity; if (a !== b) return b - a; } return 0; };
function clsTry(K, n, R, cut) { // → { id: 새 반(1~n) }. 같이 = 한 덩어리, 분리는 꼭, 그다음 인원·남녀·학습·다문화·특수·원래 반이 고르게 (반마다 수의 제곱 합이 작게)
  const par = {}, f = x => par[x] && par[x] !== x ? (par[x] = f(par[x])) : x, sep = {}, at = {};
  R.filter(r => r.tog).forEach(r => r.ids.forEach(i => par[f(i)] = f(r.ids[0])));
  R.filter(r => !r.tog).forEach(r => r.ids.forEach(a => r.ids.forEach(b => { if (a !== b) { const m = sep[a] ||= new Map(); m.set(b, Math.min(m.get(b) ?? Infinity, r.pri)); } })));
  const w = k => 1 + cut * clsSp(k), feats = k => [...Array(w(k)).fill("*"), "s" + k.sex, "l" + k.lv, clsYes(k.multi) && "m", ...Array(clsKo(k)).fill("M"), clsKo(k) === 3 && "K", clsYes(k.spec) && "p", ...Array(clsSp(k)).fill("P"), ...Array(clsPt(k)).fill("v"), clsYes(k.pvip) && "q", clsYes(k.uni) && "u", "f" + k.from, "g" + k.from + k.sex].filter(Boolean), wt = { "*": 4, s: 3, l: 2, m: 4, M: 3, K: 20, p: 8, P: 6, v: 6, q: 4, u: 5, f: 1, g: 2 }; // g: 원래 반의 남·여도 반마다 고르게
  const C = Array.from({ length: n }, () => ({ size: 0, c: {} })), all = C.map((_, i) => i), cap = Math.ceil(K.reduce((s, k) => s + w(k), 0) / n), uw = u => u.reduce((s, k) => s + w(k), 0);
  const add = (u, i, d = 1) => u.forEach(k => { C[i].size += d * w(k); at[k.id] = d > 0 ? i : undefined; feats(k).forEach(t => C[i].c[t] = (C[i].c[t] || 0) + d); });
  const cost = (u, i) => { const c = { ...C[i].c }; let s = 0; u.forEach(k => feats(k).forEach(t => { s += wt[t[0]] * (2 * (c[t] || 0) + 1); c[t] = (c[t] || 0) + 1; })); return s; };
  const vio = (u, i) => u.flatMap(k => [...(sep[k.id] || [])].filter(([o]) => at[o] === i).map(([, p]) => p)).sort((a, b) => a - b), bad = (u, i) => vio(u, i).length > 0;
  const pin = u => u.map(k => +k.pin).find(p => p > 0 && p <= n) || 0; // 📌 반 지정
  const units = Object.values(Object.groupBy(K, k => f(k.id))), hard = u => (pin(u) ? 1e9 : 0) + u.length * 9 + u.reduce((s, k) => s + (sep[k.id]?.size || 0) * 3 + clsSp(k) * 4 + clsPt(k) * 3 + clsKo(k), 0) + Math.random();
  units.map(u => [hard(u), u]).sort((a, b) => b[0] - a[0]).forEach(([, u]) => { // 📌 지정 학생 먼저, 그다음 어려운 학생부터 자리 잡기
    if (pin(u)) return add(u, pin(u) - 1);
    const V = all.map(i => vio(u, i)), bv = V.reduce((b, v) => clsCmpV(v, b) < 0 ? v : b), ok = all.filter(i => !clsCmpV(V[i], bv)), roomy = ok.filter(i => C[i].size + uw(u) <= cap), L = roomy.length ? roomy : ok; // 못 지키면 낮은 순위부터 어김
    add(u, L.reduce((b, i) => cost(u, i) < cost(u, b) ? i : b));
  });
  const solo = units.filter(u => u.length === 1 && !pin(u)).map(u => u[0]); // 그다음 혼자인 학생끼리 바꿔 보며 더 고르게
  for (let t = 0; t < 6000 && solo.length > 1; t++) {
    const a = solo[Math.random() * solo.length | 0], b = solo[Math.random() * solo.length | 0], A = at[a.id], B = at[b.id]; if (A === B) continue;
    add([a], A, -1); add([b], B, -1);
    const keep = !bad([b], A) && !bad([a], B) && cost([b], A) + cost([a], B) < cost([a], A) + cost([b], B);
    add([a], keep ? B : A); add([b], keep ? A : B);
  }
  const v = K.flatMap(k => vio([k], at[k.id])).sort((a, b) => a - b), score = C.reduce((s, x) => s + Object.entries(x.c).reduce((a, [t, v]) => a + wt[t[0]] * v * v, 0), 0);
  return { v, score, to: Object.fromEntries(K.map(k => [k.id, at[k.id] + 1])) };
}
function clsBad(K, R) { // 학생 id → 어긴 까닭들 (새 반이 정해진 학생끼리만)
  const by = Object.fromEntries(K.map(k => [k.id, k])), out = {};
  R.forEach(r => r.ids.forEach(a => r.ids.forEach(b => { const x = by[a], y = by[b];
    if (a !== b && x.to && y.to && (x.to === y.to) !== r.tog) (out[a] ||= new Set).add(r.hom ? `같은 이름: ${y.from}-${y.no} ${y.name}` : r.tog ? `같은 반이어야 함: ${y.name}` : `같은 반이면 안 됨${r.twin ? "" : ` (분리 ${r.pri + 1})`}: ${y.name}`); })));
  return out;
}
if (/[?&]test\b/.test(location.search)) { // 자체 점검: 분리 조건·같이·같은 이름·인원이 지켜지나
  const K = Array.from({ length: 40 }, (_, i) => ({ id: "t" + i, from: String(i % 4 + 1), no: String((i >> 2) + 1), name: i < 3 ? "김하나" : "학생" + i, sex: i % 2 ? "여" : "남", lv: "상중하"[i % 3], multi: i % 9 ? "" : "O", spec: i % 13 ? "" : "O", vip: i % 7 ? "" : "O", pvip: i % 5 ? "" : "O", twin: i === 10 || i === 11 ? "가" : "" }));
  const R = clsRules(K, { sep: [["t4", "t5", "t6"]], tog: [["t16", "t20"]], twin: "분리" }), to = clsSplit(K, 4, R, 2); K.forEach(k => k.to = to[k.id]);
  const sz = [1, 2, 3, 4].map(c => K.filter(k => k.to === c).reduce((s, k) => s + (k.spec ? 3 : 1), 0)); // 감산 2: 특수아동은 3명으로 셈
  console.assert(!Object.keys(clsBad(K, R)).length && Math.max(...sz) - Math.min(...sz) <= 2 && new Set(K.slice(0, 3).map(k => k.to)).size === 3, "반편성 점검 실패", sz, clsBad(K, R));
  const T = ["a", "b", "c", "d"].map((id, i) => ({ id, from: "1", no: String(i + 1), name: "순위" + id, sex: "남", lv: "중" })); // 2반에 세 쌍 분리는 다 못 지킴 → 3순위(a·c)만 어겨야 함
  for (let t = 0; t < 20; t++) { const t2 = clsSplit(T, 2, clsRules(T, { sep: [["a", "b"], ["b", "c"], ["a", "c"]] })); console.assert(t2.a !== t2.b && t2.b !== t2.c, "반편성 순위 점검 실패", t2); }
  console.log("반편성 점검", sz);
}
const clsNew = () => ({ kids: [], sep: [], tog: [], n: 4, twin: "분리" });
let clsFl = new Set(); // 방금 옮긴 학생 (잠깐 반짝임)
let clsSel = []; // 결과에서 눌러 고른 학생 id들 (아래 줄 단추로 맞바꾸기·옮기기·분리/같은 반 묶기)
function clsKidEdit(a, k) { // 학생 우클릭: 엑셀 칸(성별·학습·다문화·특수·VIP·VVIP·유니콘·쌍둥이·메모) 고치기
  const sel = (key, opts, dflt = "") => { const s = el("select", { name: key }, ...opts.map(([v, t]) => el("option", { value: v }, t))); s.value = opts.some(([v]) => v === (k[key] || "")) ? k[key] || "" : clsYes(k[key]) ? opts.find(([v]) => v && String(k[key]).includes(v))?.[0] ?? dflt : ""; return s; }; // 'O'처럼 단계 없이 적었으면 dflt (계산과 같은 값)
  const chk = key => el("input", { type: "checkbox", name: key, ...(clsYes(k[key]) ? { checked: "" } : {}) }), txt = (key, ph) => el("input", { type: "text", name: key, value: k[key] || "", placeholder: ph });
  const F = [["성별", sel("sex", [["남", "남"], ["여", "여"], ["", "모름"]])], ["학습", sel("lv", [["상", "상"], ["중", "중"], ["하", "하"], ["", "-"]])],
    ["다문화", sel("multi", [["", "아님"], ["상", "한국어 상"], ["중", "한국어 중"], ["하", "한국어 하"]], "중")], ["특수", sel("spec", [["", "아님"], ["경", "경증"], ["중", "중증"]], "경")],
    ["VIP", chk("vip"), "학생 지도가 어려움"], ["VVIP", chk("pvip"), "학부모 대응이 어려움"], ["유니콘", chk("uni"), "말 잘 듣는 학생"], ["쌍둥이", txt("twin", "같은 글자끼리 쌍둥이 (예: 가)")], ["메모", txt("memo", "")],
    ["📌 반 지정", sel("pin", [["", "안 함"], ...Array.from({ length: +clsS().n }, (_, i) => [String(i + 1), clsBN(i + 1)])]), "나누기·맞바꾸기에서 이 반에 그대로 (예: 전학 갈 학생)"]];
  pop(a, `${k.name} (${k.from}-${k.no})`, "pen", [el("div", { class: "cls-ke" }, ...F.map(([t, inp, d]) => el("label", {}, el("b", {}, t), inp, d ? el("small", {}, d) : null)))], () => {
    const f = document.querySelector(".pop"), v = n => f.elements[n];
    ["sex", "lv", "multi", "spec", "twin", "memo"].forEach(n => k[n] = v(n).value.trim());
    ["vip", "pvip", "uni"].forEach(n => { if (v(n).checked !== clsYes(k[n])) k[n] = v(n).checked ? "O" : ""; }); // 켜 둔 VIP 메모는 그대로
    k.pin = v("pin").value; clsSave(); if (+k.pin && k.to && k.to !== +k.pin) clsMove(k.id, +k.pin); else clsDraw(); // 지정한 반으로 바로 옮김
  }, { cls: "cls-kp" });
}
function clsGiven(n) { n = String(n || "").replace(/\s/g, ""); return /^[가-힣]{2,5}$/.test(n) ? n.slice(n.length >= 4 && /^(남궁|황보|제갈|선우|독고|사공|서문|동방)/.test(n) ? 2 : 1) : n; } // 성 뺀 이름: 성이 달라도 이름이 같으면 동명이인으로
function clsHomKey(L) { return L.map(k => k.id).sort().join("|"); }
function clsHomSync(S) { // 같은 이름 학생은 '분리' 칸에 묶음으로 넣어 순위를 옮길 수 있게 (한 번만: 지우면 다시 안 넣음)
  let ch = false; S.homK ||= []; S.sep ||= [];
  Object.values(Object.groupBy(S.kids, k => clsGiven(k.name))).forEach(L => { const key = clsHomKey(L); if (L.length > 1 && !S.homK.includes(key)) { S.homK.push(key); S.sep.push(L.map(k => k.id)); ch = true; } });
  return ch;
}
const clsSameName = (K, ids) => ids.length > 1 && ids.every(id => clsGiven(K.find(k => k.id === id)?.name) === clsGiven(K.find(k => k.id === ids[0])?.name));
let clsStOpen = true; // 반별 통계 접기·펼치기 (다시 그려도 그대로)
const clsStat = (K, n) => { // 반별 통계: 반 칸 위가 아니라 반 표 아래에 한 표로
  const cnt = (L, f) => L.filter(f).length, F = [...new Set(K.map(k => k.from))].sort((a, b) => a.localeCompare(b, "ko", { numeric: true }));
  const H = ["인원", "남", "여", "상", "중", "하", "다문화", "한국어 하", "특수", "중증", "V", "VV", "점수", "U"];
  return el("table", { class: "cls-stt" + (clsStOpen ? "" : " shut") }, el("thead", {}, el("tr", {}, el("th", { colspan: H.length + 1, class: "tg" }, el("button", { type: "button", class: "cls-stb", onclick: e => { const t = e.currentTarget.closest("table"); t.classList.toggle("shut"); clsStOpen = !t.classList.contains("shut"); } }, el("span", { class: "ar" }, "▾"), " 반별 통계")), el("th", { colspan: F.length, class: "o" }, "원래 반에서 온 학생 (남·여)")), el("tr", {}, el("th", {}, "반"), ...H.map(h => el("th", {}, h)), ...F.map(f => el("th", { class: "o" }, clsFN(f))))),
    el("tbody", {}, ...Array.from({ length: n }, (_, i) => { const c = i + 1, L = K.filter(k => k.to === c);
      return el("tr", {}, el("th", {}, clsBN(c)), ...[L.length, cnt(L, k => k.sex === "남"), cnt(L, k => k.sex === "여"), cnt(L, k => k.lv === "상"), cnt(L, k => k.lv === "중"), cnt(L, k => k.lv === "하"), cnt(L, k => clsYes(k.multi)), cnt(L, k => clsKo(k) === 3), cnt(L, k => clsYes(k.spec)), cnt(L, k => clsSp(k) === 2), cnt(L, k => clsYes(k.vip)), cnt(L, k => clsYes(k.pvip)), L.reduce((s, k) => s + clsPt(k), 0), cnt(L, k => clsYes(k.uni))].map(v => el("td", {}, v)), ...F.map(f => el("td", { class: "o", title: `${clsFN(f)}에서 온 남 ${cnt(L, k => k.from === f && k.sex === "남")} · 여 ${cnt(L, k => k.from === f && k.sex === "여")}` }, cnt(L, k => k.from === f), el("small", {}, ` (${cnt(L, k => k.from === f && k.sex === "남")}·${cnt(L, k => k.from === f && k.sex === "여")})`)))); }))); };
const clsFit = (C, top) => { // 반 칸 학생 줄 높이를 화면에 맞춤 → 반 안에서 스크롤 없이 한 화면에 다 보임 (가장 많은 반 기준, 13~26px)
  if (!C?.offsetParent) return; const L = [...C.querySelectorAll(".ckl")];
  if (!top) { C.style.height = ""; if (!L.length) return; const B = C.parentElement; // 반 칸은 화면 높이를 다 쓰고, 아래 통계표는 내려서 봄
    C.style.height = Math.max(240, B.clientHeight - (C.getBoundingClientRect().top - B.getBoundingClientRect().top + B.scrollTop) - 4) + "px"; }
  if (!L.length) return;
  const c = C.children.length, rows = Math.ceil(c / 6), per = Math.ceil(c / rows); // 한 줄에 6반까지, 7반부터 고르게 두 줄 (10반 → 5+5)
  C.classList.toggle("rows", rows > 1); C.style.setProperty("--per", per);
  const n = Math.max(1, ...L.map(l => l.children.length)), h4 = Math.max(0, ...[...C.querySelectorAll("h4")].map(h => h.offsetHeight));
  const room = ((top ? innerHeight - C.getBoundingClientRect().top - scrollY - 14 : C.clientHeight - 6) - (rows - 1) * 10) / rows - h4;
  C.style.setProperty("--rh", Math.max(13, Math.min(26, Math.floor(room / n))) + "px");
  if (!top) { const r = C.getBoundingClientRect(), used = Math.max(...[...C.children].map(x => x.getBoundingClientRect().bottom)) - r.top + C.scrollTop; // 학생이 적어 줄이 다 커져도 남으면 칸을 줄여 통계가 바로 밑에
    if (used + 4 < C.clientHeight) C.style.height = Math.ceil(used + 4) + "px"; } };
addEventListener("resize", () => clsFit($("cls-cols")));
function clsDraw() {
  if (clsWait()) return $("cls-cols").replaceChildren(el("p", { class: "tip", style: "margin:40px auto" }, "불러오는 중…"));
  clsNotes(); if (clsHomSync(clsS())) clsSave();
  const S = clsS(), K = S.kids, n = +S.n, R = clsRules(K, S), bad = clsBad(K, R);
  $("cls-n").value = n; $("cls-cut").value = +S.cut || 0;
  $("p-cls").querySelectorAll(".bar > button, .bar > label, .bar > .cls-mn").forEach(b => b.style.display = K.length ? "" : "none"); // 첫 화면에는 큰 단추만
  $("cls-top").hidden = !K.length; $("cls-back").hidden = !S.base || S.share?.final || K.every(k => (S.base[k.id] || undefined) === k.to); clsGrp("sep"); clsGrp("tog"); $("cls-top").classList.toggle("fold", localStorage.getItem("cls-gfold") === "1");
  $("cls-guest").hidden = !clsGuest() || clsDemo; $("cls-go-to").hidden = !BAN_LINK;
  $("cls-sum").textContent = K.length ? `${K.length}명 · 남 ${K.filter(k => k.sex === "남").length} 여 ${K.filter(k => k.sex === "여").length}` + (K.some(k => !k.sex) ? ` · 성별 빈칸 ${K.filter(k => !k.sex).length}명 (엑셀을 고쳐 다시 넣으면 채워져요)` : "") + (Object.keys(bad).length ? ` · 조건 어긴 학생 ${Object.keys(bad).length}명` : "") : "";
  if (!K.length) { $("cls-stat").replaceChildren(); $("cls-lg").hidden = true; } // 비운 뒤 옛 통계·안내가 남지 않게
  $("cls-askst").hidden = !S.ask; if (S.ask) $("cls-askst").textContent = `🔗 명단 링크 보기·고치기 (${S.ask.cls.filter(c => c.in).length}/${S.ask.cls.length}반 들어옴)`;
  if (!K.length) { // 첫 화면: 명단 넣는 두 길(엑셀·링크)을 크게, 자세한 설명은 접어 둠
    const B = (t, f, c) => el("button", { type: "button", class: c || "", onclick: f }, t), li = (h, ...d) => el("li", {}, el("b", {}, h), " ", ...d);
    const card = (ic, h, when, ...kids) => el("section", { class: "cls-way" }, el("span", { class: "wi" }, ico(ic)), el("h4", {}, h), el("p", {}, when), ...kids);
    return $("cls-cols").replaceChildren(el("div", { class: "cls-start" }, el("h3", {}, "명단을 어떻게 넣을까요?"),
      el("div", { class: "cls-ways" },
        card("sheet", "엑셀로 넣기", "내가 반 명단 파일을 모아서 한꺼번에 넣어요", B("엑셀 넣기", () => $("cls-file").click(), "main"), el("div", { class: "sub" }, B("빈 양식 받기", () => $("cls-form").click()), B("복사해서 붙여 넣기", () => $("cls-paste").click()))),
        card("link", "링크로 받기", "담임 선생님께 링크를 보내면 각자 자기 반 명단을 써요", B(S.ask ? "받는 중 · 현황 보기" : "링크 만들기", e => clsAskPop(e.currentTarget), "main"), el("div", { class: "sub" }, el("small", {}, "나만 구글 로그인, 담임 선생님은 로그인 없이 써요")))),
      el("ol", { class: "cls-steps" }, ...["명단 넣기", "분리·묶기 정하기", "나누기", "공유하고 확정"].map((t, i) => el("li", { class: i ? "" : "on" }, el("i", {}, i + 1), t))),
      el("details", { class: "cls-more" }, el("summary", {}, "하는 방법 자세히 보기"), el("img", { class: "cls-gif", src: "ban-how.gif?v=3", alt: "반편성 하는 순서: 엑셀 넣기 또는 링크로 명단 받기 → 묶음 → 나누기 → 맞바꾸기 → 공유 → 의견", loading: "lazy" }),
        el("ul", {}, li("엑셀", "반마다 파일이 따로여도, 한 파일에 시트가 여러 개여도 한꺼번에 넣어요."), li("링크", "반마다 링크를 복사해 보내면, 담임 선생님이 쓰는 대로 저절로 들어와요."), li("분리·묶기", "떨어뜨릴 학생은 분리, 같은 반이 될 학생은 묶기에 넣어요."), li("나누기", "인원·남녀·학습 등을 고르게 나눠요. 그다음 학생을 눌러 고르고 아래 단추로 맞바꾸거나 옮겨요."), li("공유", "동학년 선생님은 링크와 암호로, 로그인 없이 보고 의견을 달아요. 바꾼 것은 저절로 올라가요."), li("끝", "확정한 뒤 엑셀이나 명단 PDF로 받아요. PDF에는 VIP·특수 같은 표시가 빠져요.")),
        el("h4", {}, "칸 설명"), el("img", { class: "cls-how", src: "ban-how0.jpg", alt: "엑셀 양식 예시", loading: "lazy" }),
        el("ul", {}, li("VIP", "학생 생활지도가 특히 어려운 경우 (1점)"), li("VVIP(VV)", "학부모 대응이 특히 어려운 경우 (2점). 반마다 점수 합을 고르게 해요."), li("유니콘", "정말 말 잘 듣는 학생"), li("다문화", "한국어 능력. 하: 인사말 · 중: 일상 대화 · 상: 수업 참여"), li("특수", "경(경증) · 중(중증)"))),
      el("p", { class: "tip" }, ...clsTip())));
  }
  const rt = {}; [["sep", "분", "rs"], ["tog", "묶", "rt"]].forEach(([g, w, c]) => (S[g] || []).forEach((ids, gi) => ids.forEach(id => (rt[id] ||= []).push(el("span", { class: "t " + c, title: (g === "sep" ? "분리" : "묶기") + ` 묶음 ${gi + 1}` }, w + (gi + 1))))));
  const ord = k => [rt[k.id] ? 0 : 1, 2 - clsSp(k), clsYes(k.pvip) ? 0 : 1, clsYes(k.vip) ? 0 : 1, 3 - clsKo(k), clsYes(k.uni) ? 0 : 1, (("상중하".indexOf(k.lv) + 4) % 4)]; // 분리·고정 → 특수 → VV → VIP → 다문화 → 유니콘 → 학습(상중하) → 이름
  const cmp = (a, b) => { const x = ord(a), y = ord(b); for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] - y[i]; return a.name.localeCompare(b.name, "ko"); };
  const drop = (e, c, k) => { e.preventDefault(); e.stopPropagation(); e.currentTarget.classList.remove("over"); clsMove(e.dataTransfer.getData("text/plain"), c, k); };
  const cnt = (L, f) => L.filter(f).length, col = c => {
    const L = K.filter(k => (k.to > 0 && k.to <= n ? k.to : 0) === c).sort(c ? (a, b) => a.name.localeCompare(b.name, "ko") : cmp); // 새 반: 가나다 = 출석번호
    return el("div", { class: "cls-col" + (L.some(k => bad[k.id]) ? " bad" : ""), ondragover: e => { e.preventDefault(); e.currentTarget.classList.add("over"); }, ondragleave: e => e.currentTarget.classList.remove("over"), ondrop: e => drop(e, c) },
      el("h4", { class: clsSel.some(id => K.find(k => k.id === id)?.to !== (c || undefined)) ? "go" : "", onclick: () => clsSel.length && clsMoveSel(c) }, c ? clsBN(c) : "안 나눈 학생", " ", L.length + "명", c ? el("button", { type: "button", class: "cls-rn", title: "반 이름 바꾸기", "aria-label": "반 이름 바꾸기", onclick: e => { e.stopPropagation(); clsRename(e.currentTarget); } }, ico("pen")) : null, +S.cut && cnt(L, k => clsYes(k.spec)) && c ? ` (감산 반영 ${L.length + S.cut * L.reduce((s, k) => s + clsSp(k), 0)}명)` : "", null),
      el("div", { class: "ckl" }, ...L.map((k, i) => el("div", { class: "ck " + ({ 남: "b", 여: "g" }[k.sex] || "") + (bad[k.id] ? " bad" : "") + (clsSel.includes(k.id) ? " sel" : "") + (clsFl.has(k.id) ? " moved" : ""), "data-id": k.id, draggable: "true", ondragstart: e => e.dataTransfer.setData("text/plain", k.id), ondragover: e => e.preventDefault(), ondrop: e => drop(e, c, k),
          onclick: () => { clsSel = clsSel.includes(k.id) ? clsSel.filter(x => x !== k.id) : [...clsSel, k.id]; clsDraw(); } /* 누르면 고르기만 (여러 명), 할 일은 아래 줄 단추로 */, oncontextmenu: e => { e.preventDefault(); clsKidEdit(e.currentTarget, k); }, title: [...(bad[k.id] || []), k.memo].filter(Boolean).join("\n") },
        c ? el("i", { title: "새 반 출석번호" }, i + 1) : null, el("b", {}, k.name), el("small", {}, `${k.from}-${k.no}`), el("span", { class: "t lv", title: "학습" }, k.lv || ""), ...(rt[k.id] || []), clsYes(k.spec) ? el("span", { class: "t p", title: clsSp(k) > 1 ? "특수 중증" : "특수 경증" }, clsSp(k) > 1 ? "특중" : "특") : null, clsYes(k.pvip) ? el("span", { class: "t q", title: "VV(VVIP): 학부모 대응이 어려움 (2점)" + (/^o$/i.test(k.pvip.trim()) ? "" : " · " + k.pvip) }, "VV") : null,
        clsYes(k.vip) ? el("span", { class: "t v", title: "VIP: 학생 지도가 어려움 (1점)" + (/^o$/i.test(k.vip.trim()) ? "" : " · " + k.vip) }, "V") : null, clsYes(k.multi) ? el("span", { class: "t m", title: "다문화 · 한국어 " + ["상: 수업 참여 가능", "중: 일상 의사소통 가능", "하: 인사말 정도"][clsKo(k) - 1] }, "다" + "상중하"[clsKo(k) - 1]) : null, clsYes(k.uni) ? el("span", { class: "t u", title: "유니콘: 정말 말 잘 듣는 학생" }, "U") : null, k.twin ? el("span", { class: "t w" }, "쌍") : null, +k.pin ? el("span", { class: "t pn", title: `${clsBN(+k.pin)}에 지정 (오른쪽 버튼으로 풀기)` }, "📌") : null))));
  };
  $("cls-lg").hidden = !K.some(k => k.to); const sb = clsSel.length && clsSelUI(); $("cls-lg").classList.toggle("on", !!sb); $("cls-lg").replaceChildren(sb || clsSelUI(), sb ? "" : el("span", { class: "keys" }, ...[["v", "V", "학생 지도"], ["q", "VV", "학부모 대응"], ["u", "U", "유니콘"], ["m", "다", "다문화"], ["p", "특", "특수"], ["w", "쌍", "쌍둥이"], ["rs", "분", "분리 묶음"], ["rt", "묶", "묶기"]].map(([c, t, d]) => el("span", {}, el("span", { class: "t " + c }, t), " " + d))));
  $("cls-cols").replaceChildren(...(K.some(k => !(k.to > 0 && k.to <= n)) ? [col(0)] : []), ...(K.some(k => k.to) ? Array.from({ length: n }, (_, i) => col(i + 1)) : []));
  $("cls-stat").replaceChildren(...(K.some(k => k.to) ? [clsStat(K, n)] : []));
  requestAnimationFrame(() => clsFit($("cls-cols")));
  if (K.some(k => k.to) && $("p-cls").offsetParent && !localStorage.getItem("cls-qpin") && !document.querySelector(".cls-helpw")) clsHelpPop(); // 처음 한 번: ⓘ 도움말을 화면 가운데 창으로 (닫기를 눌러야 닫힘)
}
const clsSelUI = () => { const S = clsS(), K = S.kids, n = +S.n, P = (clsSel = clsSel.filter(id => K.some(k => k.id === id))).map(id => K.find(k => k.id === id)); // 명단 위 안내 줄: 고른 학생과 할 일 단추 (명단 크기는 그대로)
  const B = (t, f, c = "", ti = "") => el("button", { type: "button", class: c, title: ti, onclick: f }, t);
  if (!P.length) return el("span", { class: "how" }, el("b", {}, "학생을 누르면"), " 맞바꾸기·옮기기·묶기 · 끌어서 옮겨도 돼요 · ", el("b", {}, "오른쪽 버튼"), " 고치기");
  const two = P.length === 2 && P[0].to !== P[1].to;
  return el("span", { class: "selb" }, el("b", {}, `${P.map(k => `${k.name}(${k.to ? clsBN(k.to) : "안 나눔"})`).join(" · ")} 골랐어요`), P.length < 2 ? el("small", {}, "한 명 더 누르면 맞바꾸기·묶기") : null,
    two ? B("⇄ 맞바꾸기", () => clsMove(P[0].id, P[1].to, P[1]), "main") : null,
    K.some(k => k.to) ? el("span", { class: "mv" }, "옮기기", ...Array.from({ length: n }, (_, i) => P.every(k => k.to === i + 1) ? null : B(clsBN(i + 1).replace("반", ""), () => clsMoveSel(i + 1), "", `고른 학생을 ${clsBN(i + 1)}으로`))) : null,
    P.length > 1 ? B("🚫 분리하기", () => clsGrpSel("sep"), "sepb", "고른 학생끼리 서로 다른 반 (분리 묶음)") : null, P.length > 1 ? B("🤝 묶기", () => clsGrpSel("tog"), "togb", "고른 학생끼리 꼭 같은 반 (묶기)") : null,
    P.every(k => k.to) ? (P.every(k => +k.pin) ? B("📌 지정 풀기", () => clsPinSel(false), "pinb", "다시 나누기·맞바꾸기에서 옮겨질 수 있게") : B("📌 반 지정", () => clsPinSel(true), "pinb", "나누기·맞바꾸기에서 지금 반에 그대로 (예: 전학 갈 학생)")) : null,
    B("취소", () => { clsSel = []; clsDraw(); }, "x", "다시 누르면 하나씩 빠져요")); };
function clsPinSel(on) { const K = clsS().kids, P = clsSel.map(id => K.find(k => k.id === id)).filter(k => k?.to); clsSel = []; // 고른 학생을 지금 반에 📌 지정 / 풀기
  P.forEach(k => k.pin = on ? String(k.to) : ""); clsLogAdd(`📌 반 지정 ${on ? "" : "풀기"}: ${P.map(k => on ? `${k.name}(${clsBN(k.to)})` : k.name).join(", ")}`); clsSave(); clsDraw(); }
addEventListener("keydown", e => { if (e.key === "Escape" && clsSel.length && !document.querySelector(".ring, .pop")) { clsSel = []; clsDraw(); } });
async function clsMoveSel(c) { const ids = clsSel; for (const id of ids) { const k = clsS().kids.find(k => k.id === id); if (k && k.to !== c) await clsMove(id, c); } clsSel = []; clsDraw(); } // 고른 학생을 모두 c반으로 (한 명씩, 조건 확인)
function clsGrpSel(g) { // 고른 학생들을 분리/고정 묶음으로: 그중 누가 이미 그런 묶음에 있으면 거기에 더함
  const S = clsS(), ids = clsSel, G = S[g] ||= [], gi = G.findIndex(x => x.some(id => ids.includes(id))); clsSel = []; const nw = gi < 0 ? [...ids] : ids.filter(id => !G[gi].includes(id));
  if (gi < 0) G.push([...ids]); else G[gi].push(...nw);
  (S[g === "sep" ? "tog" : "sep"] || []).forEach(x => { const both = x.filter(id => ids.includes(id)); if (both.length > 1) both.slice(1).forEach(id => x.splice(x.indexOf(id), 1)); }); // 반대 묶음에 함께 있으면 거기서 뺌
  const by = id => S.kids.find(k => k.id === id); clsLogAdd(`${g === "sep" ? "분리" : "묶기"} 묶음: ${ids.map(id => by(id).name).join(" · ")}`);
  clsFix(nw); clsSave(); clsDraw(); clsFl = new Set(); }
async function clsMove(a, c, b) { // a를 c반으로 (b가 있으면 b와 맞바꿈). 고정 짝은 같이 움직이고, 분리·고정·같은 이름을 새로 어기게 되면 되돌림
  const S = clsS(), K = S.kids, R = clsRules(K, S), by = id => K.find(k => k.id === id), A = by(a); clsSel = []; if (!A || (b && b.to === A.to)) return clsDraw();
  const mates = k => { const s = new Set([k.id]); for (let more = true; more;) { more = false; R.forEach(r => r.tog && r.ids.some(i => s.has(i)) && r.ids.forEach(i => { if (!s.has(i)) { s.add(i); more = true; } })); } return [...s].map(by); };
  const ma = mates(A), mb = b ? mates(b) : [], from = A.to, old = new Map(K.map(k => [k.id, k.to])), n0 = Object.keys(clsBad(K, R)).length;
  const pn = [...ma.filter(k => +k.pin && +k.pin !== c), ...mb.filter(k => +k.pin && +k.pin !== from)]; // 📌 반 지정 학생은 다른 반으로 못 옮김
  if (pn.length) { clsDraw(); return ask(pn.map(k => `${k.name}은(는) ${clsBN(+k.pin)}에 📌 지정돼 있어요.`).join("\n") + "\n오른쪽 버튼으로 눌러 '반 지정'을 풀고 옮겨 주세요.", "확인", null); }
  ma.forEach(k => k.to = c || undefined); mb.forEach(k => k.to = from);
  const bad = clsBad(K, R);
  const brk = (S.sep || []).map((ids, gi) => { const t = ids.map(id => by(id)?.to).filter(Boolean), t0 = ids.map(id => old.get(id)).filter(Boolean); return new Set(t).size < t.length && new Set(t0).size === t0.length ? gi + 1 : 0; }).filter(Boolean); // 새로 어기는 분리 묶음
  if (brk.length && !(await ask(brk.map(g => `분리${g}`).join(", ") + "가 지켜지지 않습니다. 바꾸시겠습니까?", "바꾸기", "취소"))) { K.forEach(k => k.to = old.get(k.id)); return clsDraw(); }
  if (!brk.length && Object.keys(bad).length > n0) { K.forEach(k => k.to = old.get(k.id)); clsDraw(); return ask(`그렇게 바꾸면 조건을 어겨요.\n${[...new Set([...ma, ...mb].flatMap(k => [...(bad[k.id] || [])].map(w => k.name + " → " + w)))].join("\n")}`, "확인", null); }
  const nm = k => `${k.name}(${clsBN(old.get(k.id))}→${clsBN(k.to)})`; clsLogAdd([...ma, ...mb].map(nm).join(", "), [...ma, ...mb].map(k => [k.id, old.get(k.id), k.to])); // 공유 중이면 수정 기록에
  clsFl = new Set([...ma, ...mb].map(k => k.id)); clsSave(); clsDraw(); clsFl = new Set();
  document.querySelectorAll("#cls-cols .ck.moved").forEach(x => x.scrollIntoView({ block: "nearest", inline: "nearest" }));
}
const clsFN = f => /반$/.test(f) ? f : f + "반"; // 1 → 1반, 가람·가람반 → 가람반
const clsBN = c => c > 0 ? clsFN(clsS().names?.[c - 1] || "가나다라마바사아자차카타파하"[c - 1] || String(c)) : "반 안 정함"; // 새 반 이름: 가반·나반…, S.names에 바꾼 이름
function clsRename(a) { // 새 반 이름 바꾸기 (비우면 가반·나반…). 엑셀 시트 이름으로도 쓰여서 겹치거나 못 쓰는 글자는 막음
  const S = clsS(), n = +S.n, I = Array.from({ length: n }, (_, i) => el("input", { type: "text", maxlength: 12, placeholder: "가나다라마바사아자차카타파하"[i] ? "가나다라마바사아자차카타파하"[i] + "반" : i + 1 + "반", value: S.names?.[i] || "" })), m = el("p", { class: "tip", style: "color:#e03131" });
  pop(a, "새 반 이름", "pen", [el("p", { class: "tip" }, "예: 가람반, 누리반. 비워 두면 원래 이름이에요. 공유 화면·엑셀·PDF에도 이 이름으로 나와요."), ...I.map((x, i) => el("label", { class: "cls-pw" }, `${i + 1}번째 반 `, x)), m], () => {
    const old = S.names; S.names = I.map(x => x.value.replace(/[\[\]:*?/\\']/g, "").trim());
    const N = I.map((_, i) => clsBN(i + 1)); if (new Set(N).size < n || N.includes("전체")) { S.names = old; m.textContent = "같은 이름이 두 번 있어요. 서로 다르게 적어 주세요."; return false; }
    clsSave(); });
}
const clsBirth = v => { // 생년월일을 어떤 꼴로 적어도 "2016.9.2." (20160902 · 160902 · 16.9.2. · 2016-09-02 · 9/2/16(엑셀 미국식) · 엑셀 날짜 번호)
  const s = String(v ?? "").trim(); let y, m, d, x;
  if (/^\d{5}$/.test(s) && +s > 20000) { const t = new Date(Date.UTC(1899, 11, 30) + s * 864e5); [y, m, d] = [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()]; }
  else if (x = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2}|\d{4})$/)) [m, d, y] = x.slice(1);
  else if (x = s.match(/^(\d{4}|\d{2})\D+(\d{1,2})\D+(\d{1,2})\D*$/) || s.match(/^(\d{4}|\d{2})(\d{2})(\d{2})$/)) [y, m, d] = x.slice(1);
  else return s;
  y = +y; if (y < 100) y += y > new Date().getFullYear() % 100 ? 1900 : 2000;
  return +m >= 1 && +m <= 12 && +d >= 1 && +d <= 31 ? `${y}.${+m}.${+d}.` : s; };
console.assert(["20160902", "160902", "16.9.2.", "16.09.02.", "2016-09-02", "2016.9.2", "9/2/16", "2016년 9월 2일", "42615"].every(v => clsBirth(v) === "2016.9.2."), "clsBirth");
const clsMiss = L => { const m = L.filter(k => !k.from || !k.no || !k.birth || !k.sex || !/^[상중하]$/.test(k.lv)); return m.length ? `\n\n필수 칸(반·번호·생년월일·성별·학습)이 비었거나 맞지 않는 학생 ${m.length}명: ${m.slice(0, 8).map(k => k.name).join(", ")}${m.length > 8 ? " 외" : ""}\n엑셀을 고쳐 다시 넣거나, 그대로 두면 그 칸은 빼고 나눠요.` : ""; };
const clsOverMsg = (gi, len, n) => `분리 묶음 ${gi + 1}에 ${len}명이 있는데 새 반은 ${n}개예요.\n${n}명까지만 서로 다른 반으로 보낼 수 있어서, 나누면 누군가는 같은 반이 돼요.\n묶음을 둘로 나누거나 새 반 개수를 늘려 주세요.`;
function clsHelpPop() { // 맨 위 창으로 띄움: 휴대폰에서도 창 안에서만 스크롤, 닫기는 늘 맨 아래에 보임 (바깥·Esc로도 닫힘)
  const close = () => { w.remove(); removeEventListener("keydown", esc); try { localStorage.setItem("cls-qpin", "1"); } catch (e) {} }, esc = e => e.key === "Escape" && close();
  const p = el("div", { class: "cls-helpp", role: "dialog", "aria-label": "반편성 쓰는 법" }), w = el("div", { class: "cls-helpw", onclick: e => { if (e.target === w) close(); } }, p);
  p.innerHTML = "<h2>반편성 쓰는 법</h2>" + document.querySelector("#p-cls .cls-qp").innerHTML; p.querySelector("#cls-qx")?.remove(); p.append(el("div", { class: "ft" }, el("button", { type: "button", class: "main", onclick: close }, "닫기")));
  document.body.append(w); addEventListener("keydown", esc); }
function clsGFold(v) { const t = $("cls-top"), f = v ?? !t.classList.contains("fold"); t.classList.toggle("fold", f); try { localStorage.setItem("cls-gfold", f ? "1" : ""); } catch (e) {} requestAnimationFrame(() => clsFit($("cls-cols"))); } // 분리·고정 묶음만 접기 (제목 줄·새 묶음 단추는 그대로)
function clsDrag(h, done) { // 손잡이(⋮⋮)를 끌어 묶음 줄 순서 바꾸기 (마우스·터치 같이): 놓은 자리로 done(원래, 새 자리)
  h.onpointerdown = e => { e.preventDefault(); const r = h.closest(".gr"), L = [...r.parentNode.querySelectorAll(":scope > .gr:not(.tw)")], f = L.indexOf(r); let t = f; r.classList.add("drg"); h.setPointerCapture(e.pointerId);
    const mark = () => L.forEach((x, i) => { x.classList.toggle("dup", t < f && i === t); x.classList.toggle("ddn", t > f && i === t); });
    h.onpointermove = ev => { const p = L.filter(x => { const b = x.getBoundingClientRect(); return b.top + b.height / 2 < ev.clientY; }).length; t = Math.max(0, p > f ? p - 1 : p); mark(); };
    h.onpointerup = h.onpointercancel = ev => { h.onpointermove = h.onpointerup = h.onpointercancel = null; L.forEach(x => x.classList.remove("drg", "dup", "ddn")); if (ev.type === "pointerup" && t !== f) done(f, t); }; };
  return h;
}
function clsGrp(g) { // 분리·고정 칸: 묶음마다 학생 이름표 + 찾기 칸 (맨 아래 찾기 칸 = 새 묶음)
  const S = clsS(), K = S.kids, G = S[g] ||= [], tag = k => `${k.name}(${k.from}-${k.no})`, box = $("cls-" + g);
  const find = gi => { const hits = el("span", { class: "hits" }), q = el("input", { type: "search", "data-g": gi, placeholder: gi < G.length ? "+ 학생" : "학생 찾기 → 새 묶음", title: "학생 더하기", ...(gi < G.length ? { class: "pl", onfocus: e => e.target.placeholder = "학생 이름", onblur: e => { if (!e.target.value) e.target.placeholder = "+ 학생"; } } : {}),
      oninput: () => { const v = q.value.trim(), L = v ? K.filter(k => k.name.includes(v) && !(G[gi] || []).includes(k.id)).slice(0, 10) : [];
        hits.replaceChildren(...L.map(k => el("button", { type: "button", onclick: () => { (G[gi] ||= []).push(k.id); clsFix([k.id]); clsSave(); clsDraw(); clsFl = new Set(); if (g === "sep" && G[gi].length === +S.n + 1) ask(clsOverMsg(gi, G[gi].length, +S.n), "확인", null); box.querySelector(`[data-g="${gi}"]`)?.focus(); } }, tag(k))), ...(v && !L.length ? [el("small", { class: "tip" }, "명단에 없어요")] : [])); },
      onkeydown: e => { if (e.key === "Enter") { e.preventDefault(); hits.querySelector("button")?.click(); } } }); return [q, hits]; };
  G.forEach((ids, gi) => ids.splice(0, ids.length, ...ids.filter(id => K.some(k => k.id === id)))); for (let i = G.length - 1; i >= 0; i--) if (!G[i].length) G.splice(i, 1); // 명단에서 빠진 학생은 묶음에서도
  box.replaceChildren(el("h5", { title: g === "sep" ? "묶음 안 학생끼리 모두 다른 반 · 다 못 지키면 분리 1부터 지켜요" : "묶음 안 학생끼리 같은 반" }, el("button", { type: "button", class: "ar", title: "묶음 접기·펼치기", "aria-label": "묶음 접기·펼치기", onclick: () => clsGFold() }, "▾"), g === "sep" ? "분리" : "묶기", el("small", {}, g === "sep" ? " 서로 다른 반으로" : " 꼭 같은 반으로"), el("small", { class: "cnt" }, ` · ${G.length}묶음`), el("span", { class: "new" }, el("button", { type: "button", onclick: e => { clsGFold(false); const [q, hits] = find(G.length); q.placeholder = "학생 이름"; e.currentTarget.replaceWith(el("span", { class: "srch" }, ico("search"), q), hits); q.focus(); }, class: "nb " + g }, g === "sep" ? "+ 새 분리 만들기" : "+ 새 묶기 만들기"))),
    ...clsTwins(K).filter(ids => clsTwTog(S, ids) === (g === "tog")).map(ids => el("div", { class: "gr tw" }, el("b", { class: "gn" }, "쌍둥이"), ...ids.map(id => el("span", { class: "tg" }, tag(K.find(k => k.id === id)))),
      el("button", { type: "button", class: "x", title: g === "sep" ? "같은 반으로 (묶기 칸으로 옮김)" : "다른 반으로 (분리 칸으로 옮김)", onclick: () => { const key = [...ids].sort().join("|"); S.twinTog ||= clsTwins(K).filter(x => clsTwTog(S, x)).map(x => [...x].sort().join("|"));
        S.twinTog = g === "sep" ? [...S.twinTog, key] : S.twinTog.filter(x => x !== key); clsFix(ids); clsSave(); clsDraw(); clsFl = new Set(); } }, g === "sep" ? "⇄ 묶기" : "⇄ 분리"))), // 새 묶음 찾기 칸은 제목 줄에
    ...G.map((ids, gi) => el("div", { class: "gr" + (g === "sep" && ids.length > +S.n ? " over" : ""), title: g === "sep" && ids.length > +S.n ? `새 반(${S.n}개)보다 많아요` : "" }, ...(G.length > 1 ? [clsDrag(el("span", { class: "hd", title: g === "sep" ? "끌어서 순위 바꾸기 (위일수록 먼저 지켜요)" : "끌어서 순서 바꾸기", "aria-hidden": "true" }, "⋮⋮"), (f, t) => { G.splice(t, 0, ...G.splice(f, 1)); clsSave(); clsDraw(); clsFl = new Set(); })] : []), el("b", { class: "gn", title: g === "sep" ? "순위: 숫자가 작을수록 먼저 지켜요" : "" }, `${g === "sep" ? "분리" : "묶기"} ${gi + 1}`, clsSameName(K, ids) ? el("small", {}, " 같은 이름") : null), ...ids.map(id => K.find(k => k.id === id)).flatMap((k, i) => [...(i ? [el("span", { class: "gj", "aria-hidden": "true" }, g === "sep" ? "×" : "&")] : []), el("button", { type: "button", class: "on", title: "눌러서 빼기", onclick: async e => { if (!(await ask(`${k.name}을(를) ${g === "sep" ? "분리" : "묶기"} ${gi + 1}에서 뺄까요?`, "빼기", "취소", e.currentTarget))) return; ids.splice(ids.indexOf(k.id), 1); clsSave(); clsDraw(); clsFl = new Set(); } }, k.name, el("small", {}, `(${k.from}-${k.no})`))]),
      ...find(gi), ids.length < 2 ? el("small", { class: "tip" }, "한 명 더") : null, el("button", { type: "button", class: "x", title: "묶음 지우기", onclick: async e => { if (!(await ask(`${g === "sep" ? "분리" : "묶기"} ${gi + 1}을(를) 지울까요?`, "지우기", "취소", e.currentTarget))) return; G.splice(gi, 1); clsSave(); clsDraw(); clsFl = new Set(); } , "aria-label": "묶음 지우기" }, ico("trash")))),
    ...(G.length ? [] : [el("button", { type: "button", class: "emp", onclick: e => { e.currentTarget.remove(); box.querySelector("h5 .new button")?.click(); } }, g === "sep" ? "+ 서로 다른 반이 돼야 할 학생 묶기" : "+ 꼭 같은 반이 돼야 할 학생 묶기")]), // 묶음이 없을 때: 자리가 있다는 걸 크게
  );
}
function clsFix(only) { // only: 옮겨도 되는 학생(방금 묶음에 넣은 학생)만. 원래 어긴 채 두기로 한 학생은 그대로 // 나눈 뒤 분리·고정·쌍둥이를 바꾸면 바로: 어긴 학생만 다른 반의 비슷한 학생(성별·학습·표시, 마지막으로 원래 반)과 맞바꿈. 손으로 옮긴 나머지는 그대로
  const S = clsS(), K = S.kids, n = +S.n, ok = new Set(only || []); if (!ok.size || !K.some(k => k.to)) return 0;
  const R = clsRules(K, S), inR = new Set(R.flatMap(r => r.ids)), by = Object.fromEntries(K.map(k => [k.id, k])), moved = new Set(); const at0 = new Map(K.map(k => [k.id, k.to])); // 옮기기 전 반 (수정 기록용)
  const vec = () => R.flatMap(r => r.ids.flatMap(a => r.ids.filter(b => a < b && by[a].to && by[b].to && (by[a].to === by[b].to) !== r.tog).map(() => r.tog ? -1 : r.pri))).sort((a, b) => a - b); // 어긴 것 (고정이 가장 먼저, 그다음 분리 순위)
  const f = k => [k.sex, k.lv, clsSp(k), clsYes(k.vip), clsYes(k.pvip), clsKo(k), clsYes(k.uni), k.from], diff = (a, b) => { const x = f(a), y = f(b); return [10, 3, 5, 4, 4, 4, 2, 1].reduce((s, w, i) => s + (x[i] !== y[i] ? w : 0), 0); };
  for (let t = 0; t < 60; t++) {
    const b0 = vec(); if (!b0.length) break; let best = null;
    for (const id of Object.keys(clsBad(K, R))) { if (!ok.has(id)) continue; const A = K.find(k => k.id === id), from = A.to; if (+A.pin) continue; // 📌 지정 학생은 그대로
      for (const B of K) { if (!B.to || B.to === from || B.to > n || inR.has(B.id) || +B.pin) continue;
        A.to = B.to; B.to = from; const v = vec(), d = diff(A, B); B.to = A.to; A.to = from;
        const c = best && clsCmpV(v, best.v); if (!best || c < 0 || (c === 0 && d < best.d)) best = { A, B, v, d }; } }
    if (!best || clsCmpV(best.v, b0) >= 0) break; // 더 나아지지 않으면 그만 (남은 건 빨갛게)
    const { A, B } = best; [A.to, B.to] = [B.to, A.to]; moved.add(A.id); moved.add(B.id);
  }
  const mv = [...moved].map(id => [id, at0.get(id) || 0, by[id].to]).filter(([, f, t]) => f !== t); // 저절로 옮긴 것도 수정 기록에 (안 남기면 '기록에 없는데 반이 바뀜' — 되돌리기도 됨)
  if (mv.length) clsLogAdd("분리·묶기 조건에 맞게 저절로 옮김: " + mv.map(([id, f, t]) => `${by[id].name}(${clsBN(f)}→${clsBN(t)})`).join(", "), mv);
  clsFl = moved; return moved.size;
}
function clsAdd(L) { const K = clsS().kids, key = k => k.from + "|" + k.no + "|" + k.name, has = new Map(K.map(k => [key(k), k])), nw = L.filter(k => !has.has(key(k)));
  L.forEach(k => { const o = has.get(key(k)); if (o) for (const [f, v] of Object.entries(k)) if (f !== "id" && v && !o[f]) o[f] = v; }); // 이미 있는 학생: 빈칸만 새 엑셀로 채움 (고친 엑셀을 다시 넣기)
  K.push(...nw); clsSave(); clsDraw(); return nw.length; }
const clsBack = () => { const S = clsS(), mv = S.kids.filter(k => (S.base[k.id] || undefined) !== k.to).map(k => [k.id, k.to, S.base[k.id]]);
  S.kids.forEach(k => k.to = S.base[k.id]); if (mv.length) clsLogAdd(`처음 결과로 되돌림 (${mv.length}명)`, mv); clsSave(); clsDraw(); };
// ── 반편성 공유: 담당 선생님이 올린 그 결과만 공유 암호로 잠가 서버(clsShare/{id})에. 다른 선생님은 cls.html?s=id 에서 암호를 넣고 보기·의견만 (로그인 없이). 메모·생년월일은 안 올림
const clsDemo = /demo/.test(location.search); // 미리보기 시뮬레이션(?demo): 서버 대신 이 브라우저(localStorage)에
const clsKey = async (pw, salt) => crypto.subtle.deriveKey({ name: "PBKDF2", salt: junb64(salt), iterations: 200000, hash: "SHA-256" }, await crypto.subtle.importKey("raw", jTE.encode(pw), "PBKDF2", false, ["deriveKey"]), { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
const clsSeal = async (key, o) => { const iv = crypto.getRandomValues(new Uint8Array(12)); return { iv: jb64(iv), box: jb64(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, jTE.encode(JSON.stringify(o)))) }; };
const clsOpen = async (key, d) => JSON.parse(jTD.decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: junb64(d.iv) }, key, junb64(d.box))));
const clsLS = (k, v) => v === undefined ? JSON.parse(localStorage.getItem(k) || "null") : v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v));
const clsNet = {
  put: (id, d) => clsDemo ? clsLS("cls-share:" + id, d) : jfb.setDoc(jfb.doc(jfb.db, "clsShare", id), d),
  notes: async id => clsDemo ? clsLS("cls-notes:" + id) || [] : (await jfb.getDocs(jfb.collection(jfb.db, "clsShare", id, "notes"))).docs.map(d => d.data()),
  edits: async id => clsDemo ? clsLS("cls-edits:" + id) || [] : (await jfb.getDocs(jfb.collection(jfb.db, "clsShare", id, "edits"))).docs.map(d => ({ ...d.data(), eid: d.id })), // 다른 선생님이 고친 것 (eid: 문서 id)
  here: async id => clsDemo ? Object.values(clsLS("cls-here:" + id) || {}) : (await jfb.getDocs(jfb.collection(jfb.db, "clsShare", id, "here"))).docs.map(d => d.data()), // 지금 공유 화면을 보는 선생님
  ping: (id, cid, d) => clsDemo ? clsLS("cls-here:" + id, { ...clsLS("cls-here:" + id), [cid]: d }) : jfb.setDoc(jfb.doc(jfb.db, "clsShare", id, "here", cid), d),
  del: async id => { if (clsDemo) return clsLS("cls-share:" + id, null), clsLS("cls-notes:" + id, null), clsLS("cls-edits:" + id, null), clsLS("cls-here:" + id, null);
    for (const c of ["notes", "edits", "here"]) for (const d of (await jfb.getDocs(jfb.collection(jfb.db, "clsShare", id, c))).docs) await jfb.deleteDoc(d.ref); await jfb.deleteDoc(jfb.doc(jfb.db, "clsShare", id)); }
};
const clsPack = S => { const rt = {}; [["sep", "분"], ["tog", "고"]].forEach(([g, w]) => (S[g] || []).forEach((ids, gi) => ids.forEach(id => (rt[id] ||= []).push(w + (gi + 1)))));
  return { n: +S.n, kids: S.kids.map(k => ({ name: k.name, from: k.from, no: k.no, sex: k.sex, lv: k.lv, multi: k.multi, spec: k.spec, vip: k.vip, pvip: k.pvip, uni: k.uni, pin: k.pin || "", twin: k.twin ? 1 : 0, ...(k.birth && { birth: k.birth }), g: rt[k.id] || [], id: k.id, ...(k.rid && { rid: k.rid }), to: k.to > 0 && k.to <= +S.n ? k.to : 0 })), names: S.names || null, base: S.base || null, cut: +S.cut || 0, rx: clsRules(S.kids, { ...S, sep: [], tog: [] }), log: S.log || [], done: S.share?.done || [], by: S.share?.who || "", ask: S.ask ? { id: S.ask.id, pw: S.ask.pw, salt: S.ask.salt, cls: S.ask.cls.map(c => ({ sid: c.sid, name: c.name, in: c.in || 0, rows: (c.rows || []).map(r => Object.fromEntries(CLS_AF.filter(f => r[f]).map(f => [f, r[f]]))) })) } : null }; }; // ask: 명단 링크 → 공유 화면도 링크 표를 직접 읽어 바로 반영 (같은 방법으로 견줘서 담당 화면과 같은 결과)
const CLS_AF = ["no", "name", "sex", "lv", "multi", "spec", "vip", "pvip", "uni", "birth", "rid"]; // 공유 화면이 링크 표에서 반영하는 칸 (생년월일은 파일 받기에만, 비고는 안 올림) // log: 수정 기록, done: 이미 반영한 다른 선생님 수정(eid)
let clsPutting = false, clsUT = 0; // 공유 중이면 바꿀 때마다 잠깐 뒤 저절로 올림
const clsAuto = () => { clearTimeout(clsUT); clsSt("올리는 중…"); clsUT = setTimeout(() => clsPut().catch(() => {}), 1500); };
const clsSt = t => { const e = $("cls-st"); if (e) { e.textContent = t; e.hidden = !t; e.classList.toggle("bad", /⚠/.test(t)); } };
async function clsPut() { // 지금 결과를 공유 화면으로 (그사이 다른 선생님이 고친 것부터 받고)
  const S = clsS(), sh = S.share; if (!sh) return; clsPutting = true;
  try { if (await clsEdits()) { clsDraw(); clsFl = new Set(); }
    await clsNet.put(sh.id, { owner: clsDemo ? "demo" : jUser.uid, salt: sh.salt, final: !!sh.final, edit: !!sh.edit, at: Date.now(), ...await clsSeal(await clsKey(sh.pw, sh.salt), clsPack(S)) });
    sh.at = Date.now(); clsSave(); clsSt("공유 화면에 저장됨 " + new Date(sh.at).toLocaleTimeString("ko", { hour: "numeric", minute: "2-digit" }));
  } catch (e) { clsSt(!jUser || /permission/.test(e.code) ? "⚠ 공유한 구글 계정으로 로그인해야 공유 화면에 올라가요" : "⚠ 공유 화면에 올리지 못했어요 (인터넷 확인)"); throw e; } finally { clsPutting = false; }
}
async function clsUp(a, pw, edit, who) { // 공유 시작
  const S = clsS(); S.share = { id: jb64(crypto.getRandomValues(new Uint8Array(15))).replace(/[+/]/g, c => c === "+" ? "-" : "_"), salt: jb64(crypto.getRandomValues(new Uint8Array(16))), pw, edit: !!edit, who, done: [] }; try { localStorage.setItem("cls-who", who); } catch (e) {} // 같은 브라우저로 공유 링크를 열면 이름이 미리 채워짐
  try { await clsPut(); clsSharePop(a); clsHere(); } catch (e) { delete S.share; clsSave(); clsSt(""); ask("올리지 못했어요. 인터넷 연결을 확인해 주세요. (" + (e.code || e.message) + ")", "확인", null); }
}
function clsMenu(label, icon, items) { // 단추 하나 → 누르면 고르는 목록 (원래 단추는 숨기고 그대로 누름)
  const list = el("div", { class: "cls-ddl", hidden: "" }), w = el("div", { class: "cls-dd cls-mn" }, el("button", { type: "button", class: "cls-mnb", onclick: () => list.hidden = !list.hidden }, ico(icon), label, el("span", { class: "cv" }, "▾")), list);
  items.forEach(([id, ic, t, d]) => { const b = $(id); b.hidden = true; list.append(el("button", { type: "button", class: "cls-ddo", onclick: () => { list.hidden = true; b.click(); } }, el("span", { class: "ic" }, ico(ic)), el("span", {}, el("b", {}, t), el("small", {}, d)))); });
  document.addEventListener("pointerdown", e => { if (!w.contains(e.target)) list.hidden = true; }, true); return w;
}
function clsModeDD(cur, pick) { // 수정 권한 고르기 (나만 / 링크가 있는 모든 선생님)
  const O = [[false, "lock", "나만 수정 가능", "다른 선생님은 링크로 보고 의견만 달 수 있어요."], [true, "globe", "링크가 있는 모든 선생님이 수정 가능", "반을 바꾸면 누가 무엇을 바꿨는지 기록이 남아요."]];
  const list = el("div", { class: "cls-ddl", hidden: "" }), btn = el("button", { type: "button", class: "cls-ddb", onclick: () => list.hidden = !list.hidden }), w = el("div", { class: "cls-dd" }, el("b", { class: "cls-ddh" }, "수정 권한"), btn, list);
  const draw = () => { const o = O.find(x => x[0] === cur); btn.replaceChildren(el("span", { class: "ic" }, ico(o[1])), el("span", {}, o[2]), el("span", { class: "cv" }, "▾"));
    list.replaceChildren(...O.map(x => el("button", { type: "button", class: "cls-ddo" + (x[0] === cur ? " on" : ""), onclick: () => { list.hidden = true; if (cur !== x[0]) { cur = x[0]; draw(); pick(cur); } } },
      el("span", { class: "ic" }, ico(x[1])), el("span", {}, el("b", {}, x[2]), el("small", {}, x[3])), el("span", { class: "ok" }, x[0] === cur ? "✓" : "")))); };
  const out = e => { if (!w.isConnected) return document.removeEventListener("pointerdown", out, true); if (!w.contains(e.target)) list.hidden = true; }; document.addEventListener("pointerdown", out, true);
  draw(); return w;
}
async function clsSharePop(a) {
  const S = clsS(), sh = S.share, url = new URL("cls.html?s=" + sh.id + (clsDemo ? "&demo" : ""), location.href).href;
  const B = (t, f, c) => el("button", { type: "button", class: c || "", onclick: f }, t);
  pop(a, "반편성 공유" + (sh.final ? " · 확정됨" : ""), "link", [
    el("p", { class: "tip" }, "링크와 공유 암호를 선생님들께 알려 주세요 (암호는 링크와 따로 알려 주면 더 안전해요. 선생님들이 암호를 잊으면 여기 적힌 암호를 다시 알려 주세요). 다른 선생님은 로그인 없이 열어요. 여기서 반을 바꾸면 선생님들 화면도 저절로 바뀌어요."),
    clsModeDD(!!sh.edit, v => { sh.edit = v; clsSave(); }), el("label", { class: "cls-pw" }, "내 이름 ", el("input", { type: "text", maxlength: 30, placeholder: "예: 4-2 김선생", value: sh.who || "", onchange: e => { sh.who = e.target.value.trim(); try { localStorage.setItem("cls-who", sh.who); } catch (x) {} clsSave(); } })),
    el("div", { class: "cls-link" }, el("input", { value: url, readonly: "", onfocus: e => e.target.select() }), B("복사", e => navigator.clipboard.writeText(url).then(() => e.target.textContent = "복사됨 ✓")), el("a", { href: url, target: "_blank" }, "열어 보기")),
    el("p", {}, "공유 암호 ", el("b", {}, sh.pw), el("span", { class: "tip" }, " · 올린 때 " + new Date(sh.at).toLocaleString("ko"))),
    el("p", { class: "tip" }, "선생님들 의견은 반편성 표 아래에 모여요.")], () => false, { cls: "cls-sh", noSave: true, foot: el("span", { class: "cls-foot" },
      B("공유 끝내기", async () => { if (await ask("공유를 끝낼까요? 링크가 더 열리지 않고 의견과 수정 기록도 지워져요. 다시 공유하면 처음부터 시작해요.", "끝내기", "취소")) { clearTimeout(clsUT); try { await clsNet.del(sh.id); } catch (e) { if (!await ask("서버에서 공유본을 지우지 못했어요. 그대로 두면 링크가 계속 열려요.\n공유한 구글 계정으로 로그인했는지, 인터넷이 되는지 확인하고 다시 해 주세요.", "그래도 여기서 끊기", "취소")) return; } delete S.share; delete S.log; clsSave(); /* 새로 공유하면 수정 기록·의견 없이 처음부터 (의견은 서버에서 지움, 새 공유는 새 주소) */ clsSt(""); document.querySelector(".pop-wrap")?.remove(); clsDraw(); } }),
      B(sh.final ? "확정 풀기" : "확정", async () => { if (sh.final || await ask("이 결과로 확정할까요? 선생님들 화면에 '확정'이 뜨고 의견을 더 달 수 없어요. 지금 화면의 반이 그대로 올라가요.", "확정", "취소")) { sh.final = !sh.final; document.querySelector(".pop-wrap")?.remove(); clsSave(); clsSharePop(a); } })) });
  clsNotes(true);
}
const clsCid = Math.random().toString(36).slice(2, 12);
async function clsHere() { // 공유 중이면 20초마다 '보는 중'을 남기고, 1분 안에 남긴 선생님 이름을 위 줄에
  const sh = clsS().share, e = $("cls-here"); if (!sh || !$("cls-cols")?.offsetParent || document.hidden) { if (!sh) e.hidden = true; return; }
  try { const key = await clsKey(sh.pw, sh.salt); await clsNet.ping(sh.id, clsCid, { at: Date.now(), ...await clsSeal(key, { who: (sh.who || "올린 선생님") + (sh.who ? " (올린 선생님)" : "") }) });
    const N = [...new Set((await Promise.all((await clsNet.here(sh.id)).filter(d => Date.now() - d.at < 60000).map(d => clsOpen(key, d).then(o => o.who, () => null)))).filter(Boolean))];
    e.hidden = !N.length; e.textContent = "지금 보는 중 " + N.join(" / "); } catch (x) {} }
let clsNAt = 0; // 의견 불러온 때 (표를 다시 그릴 때마다 서버에 묻지 않게 1분에 한 번, '새로 고침'은 바로)
const clsToast = L => { if (!L.length) return; let t = document.querySelector(".cls-toast"); // 다른 선생님이 바꾼 것 알림 (닫기를 눌러야 닫힘, 여러 개면 쌓임)
  if (!t) { t = el("div", { class: "cls-toast", role: "status" }, el("b", {}, "🔔 다른 선생님이 바꿨어요"), el("button", { type: "button", onclick: () => t.remove() }, "닫기")); document.body.append(t); }
  L.forEach(([who, text, at]) => t.lastChild.before(el("div", {}, el("b", {}, who), " ", text, el("small", {}, new Date(at).toLocaleTimeString("ko", { hour: "numeric", minute: "2-digit" }))))); };
const clsRe = (K, re) => { // 다시 나누기를 짧게 주고받기: 학생 id 차례로 전 반(f)·새 반(t)을 한 글자씩 (수정 기록 한 칸에 들어가게). h: 명단이 같은지
  const L = [...K].sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0); let h = 7; for (const c of L.map(k => k.id).join(",")) h = h * 31 + c.codePointAt(0) | 0; h = h.toString(36);
  if (!re) return { h, f: L.map(k => (k.to || 0).toString(36)).join(""), L }; if (re.h !== h || re.t.length !== L.length) return null;
  return { mv: L.map((k, i) => [k.id, parseInt(re.f[i], 36), parseInt(re.t[i], 36)]).filter(([, f, t]) => f !== t), base: Object.fromEntries(L.map((k, i) => [k.id, parseInt(re.t[i], 36)])) }; };
async function clsEdits() { // 다른 선생님이 고친 것을 내 명단에 반영 (그 학생이 아직 그 반에 있을 때만) + 수정 기록에 남김
  if (clsS().share && clsS().ask) await clsAskSync(true).catch(() => {}); // 공유 화면에서 링크로 새로 들어온 학생을 옮겼을 수 있어서 명단 링크를 먼저
  const S = clsS(), sh = S.share; if (!sh) return 0; const done = new Set(sh.done ||= []), K = S.kids; let n = 0;
  const E = (await clsNet.edits(sh.id).catch(() => [])).filter(d => !done.has(d.eid)).sort((x, y) => x.at - y.at); if (!E.length) return 0;
  const key = await clsKey(sh.pw, sh.salt);
  for (const d of E) { const o = await clsOpen(key, d).catch(() => null); sh.done.push(d.eid); if (!o) continue;
    const re = o.re && clsRe(K, o.re); if (o.re) o.moves = re?.mv || null; // 공유 화면에서 다시 나눔
    const ok = !(o.re && !re) && (o.moves || []).every(([id, from]) => { const k = K.find(k => k.id === id); return k && (k.to || 0) === from; });
    if (ok) { (o.moves || []).forEach(([id, , to]) => { K.find(k => k.id === id).to = to; clsFl.add(id); }); if (re) S.base = re.base; n++; } // base: 다시 나눈 결과 (처음으로 되돌리기용)
    if (o.info) { const k = K.find(k => k.id === o.info.id); if (k) Object.entries(o.info.v || {}).forEach(([n, x]) => { if (["sex", "lv", "multi", "spec", "vip", "pvip", "uni", "pin"].includes(n) && typeof x === "string") k[n] = x.slice(0, 40); }); } // 공유 화면에서 우클릭으로 고친 학생 정보 (고칠 수 있는 칸만)
    if (o.sets) { ["sep", "tog"].forEach(g => S[g] = (o.sets[g] || []).map(ids => ids.filter(id => K.some(k => k.id === id)))); } // 공유 화면 (옮긴 학생은 공유 화면이 moves로 함께 보냄)에서 바꾼 분리·고정 (순위 포함)
    (S.log ||= []).push({ who: o.who, at: d.at, text: o.text + (ok ? "" : " (그사이 바뀌어서 반영 못 함)"), moves: ok ? o.moves : null, of: o.of }); }
  clsSave(); return n || E.length;
}
const clsLogAdd = (text, moves, of) => { const S = clsS(); if (S.share) (S.log ||= []).push({ who: S.share.who ? S.share.who + " (올린 선생님)" : "올린 선생님", at: Date.now(), text, moves, of }); }; // of: 되돌린 기록의 at // moves: [[id, 전 반, 새 반]] → 되돌리기
const clsCanUndo = (K, o) => o.moves?.length && o.moves.every(([id, , to]) => K.find(k => k.id === id)?.to === to); // 그 학생들이 아직 그 반에 있을 때만
async function clsUndo(o) { // 수정 기록 한 줄 되돌리기: 반대로 옮김. 조건을 새로 어기면 어떤 조건인지 묻고 되돌림
  const S = clsS(), K = S.kids, R = clsRules(K, S), bad0 = clsBad(K, R), n0 = Object.keys(bad0).length; if (!clsCanUndo(K, o)) return ask("그 뒤에 그 학생들이 또 옮겨져서 되돌릴 수 없어요.", "확인", null);
  const by = id => K.find(k => k.id === id), brk = () => [["sep", "분리"], ["tog", "묶기"]].flatMap(([g, w]) => (S[g] || []).map((ids, gi) => { const t = ids.map(id => by(id)?.to).filter(Boolean); return (g === "sep" ? new Set(t).size < t.length : new Set(t).size > 1) ? `${w} ${gi + 1} 조건(${ids.map(id => by(id)?.name).filter(Boolean).join("·")} ${g === "sep" ? "분리" : "같은 반"})` : ""; })).filter(Boolean);
  const b0 = new Set(brk()); o.moves.forEach(([id, from]) => by(id).to = from); const nw = brk().filter(x => !b0.has(x)), bad = clsBad(K, R);
  const other = !nw.length && Object.keys(bad).length > n0 ? [...new Set(Object.entries(bad).filter(([id]) => !bad0[id]).flatMap(([id, s]) => [...s].map(w => by(id).name + " → " + w)))] : [];
  if ((nw.length || other.length) && !(await ask(`${nw.length ? nw.join(", ") : other.join(", ")}을(를) 어기게 됩니다. 되돌릴까요?`, "되돌리기", "취소"))) { o.moves.forEach(([id, , to]) => by(id).to = to); return clsDraw(); }
  clsLogAdd("되돌림: " + o.moves.map(([id, f, t]) => `${by(id).name}(${clsBN(t)}→${clsBN(f)})`).join(", "), o.moves.map(([id, f, t]) => [id, t, f]), o.at);
  clsFl = new Set(o.moves.map(m => m[0])); clsSave(); clsDraw(); clsFl = new Set(); clsNotes(true);
}
const clsMore = new Set(), clsCnt = {}; // 의견·기록: 오래된 순, 최근 5개만 + '이전 N개 더 보기', 새 글이 오면 맨 아래(최신)로
function clsTail(box, A) { const k = box.id, n = A.length, h = n > 5 && !clsMore.has(k) ? n - 5 : 0;
  box.replaceChildren(...(h ? [el("button", { type: "button", class: "more", onclick: () => { clsMore.add(k); clsTail(box, A); } }, `▲ 이전 ${h}개 더 보기`)] : []), ...A.slice(h)); if (clsCnt[k] !== n) { clsCnt[k] = n; box.scrollTop = box.scrollHeight; } }
async function clsNotes(now) { // 공유 중이면 반편성 표 아래에 선생님들 의견·수정 기록 (오래된 것부터)
  const sh = clsS().share; $("cls-nb").hidden = !sh; if (!sh || (!now && Date.now() - clsNAt < 60000)) return; clsNAt = Date.now();
  const lb = (clsS().log || []).length; if (await clsEdits()) { clsDraw(); clsFl = new Set(); clsToast((clsS().log || []).slice(lb).map(o => [o.who, o.text, o.at])); }
  const G0 = clsS().log || [], G = G0.filter(o => !o.of && !G0.some(x => x.of === o.at)); clsTail($("cls-log"), G.length ? // 되돌린 것은 원래 줄·되돌림 줄 둘 다 기록에서 뺌
    G.map(o => el("div", { class: "cn" }, el("b", {}, o.who), el("small", {}, " " + new Date(o.at).toLocaleString("ko")), G.some(x => x.of === o.at) ? el("span", { class: "undone" }, "되돌림") : !o.of && clsCanUndo(clsS().kids, o) ? el("button", { type: "button", class: "undo", onclick: () => clsUndo(o) }, "↶ 되돌리기") : null, el("div", {}, o.text))) : [el("p", { class: "tip" }, sh.edit ? "아직 바꾼 것이 없어요." : "다른 선생님은 보기·의견만 할 수 있어요. 내가 바꾼 것도 여기에 남아요.")]);
  const L = $("cls-nl"); if (!L.firstChild) L.textContent = "의견을 불러오는 중…";
  try { const key = await clsKey(sh.pw, sh.salt), N = await Promise.all((await clsNet.notes(sh.id)).map(async d => ({ at: d.at, ...await clsOpen(key, d).catch(() => ({ who: "?", text: "(읽을 수 없는 의견)" })) })));
    $("cls-nt").textContent = `의견 ${N.length} · 기록 ${(G0 => G0.filter(o => !o.of && !G0.some(x => x.of === o.at)).length)(clsS().log || [])}`;
    clsTail(L, N.length ? N.sort((x, y) => x.at - y.at).map(o => el("div", { class: "cn" }, el("b", {}, o.who || "선생님"), el("small", {}, " " + new Date(o.at).toLocaleString("ko")), el("div", {}, o.text))) : [el("p", { class: "tip" }, "아직 의견이 없어요. 링크를 받은 선생님이 의견을 올리면 여기에 모여요.")]);
  } catch (e) { L.textContent = "의견을 불러오지 못했어요. (" + (e.code || e.message) + ")"; }
}
// ── 링크로 명단 받기: 담임 선생님마다 자기 반만 고치는 링크(ask.html?c=걷기&s=반 칸). 공유 암호로 잠가 서버(clsAsk/{id}, 반마다 s/{sid})에. 칸은 걷는 선생님만 만들 수 있어 한 반에 한 장
//   S.ask = { id, salt, pw, see(서로 보기), crit(기준 글), cls: [{ name, sid }] }
const CLS_CRIT = "유니콘: 따로 챙기지 않아도 스스로 잘하고 친구까지 돕는 학생 (한 반에 1~2명쯤)\nVIP: 거의 날마다 따로 지도해야 하는 학생\nVVIP: 학부모 민원·상담이 잦아 특별히 신경 써야 하는 경우";
const clsTok = () => jb64(crypto.getRandomValues(new Uint8Array(15))).replace(/[+/]/g, c => c === "+" ? "-" : "_");
const clsAskNet = {
  put: (id, d) => clsDemo ? clsLS("cls-ask:" + id, d) : jfb.setDoc(jfb.doc(jfb.db, "clsAsk", id), d),
  get: async id => clsDemo ? clsLS("cls-ask:" + id) : (await jfb.getDoc(jfb.doc(jfb.db, "clsAsk", id))).data(),
  putS: (id, sid, d) => clsDemo ? clsLS(`cls-asks:${id}:${sid}`, d) : jfb.setDoc(jfb.doc(jfb.db, "clsAsk", id, "s", sid), d),
  getS: async (id, sid) => clsDemo ? clsLS(`cls-asks:${id}:${sid}`) : (await jfb.getDoc(jfb.doc(jfb.db, "clsAsk", id, "s", sid))).data(),
  delS: (id, sid) => clsDemo ? clsLS(`cls-asks:${id}:${sid}`, null) : jfb.deleteDoc(jfb.doc(jfb.db, "clsAsk", id, "s", sid)),
  del: id => clsDemo ? clsLS("cls-ask:" + id, null) : jfb.deleteDoc(jfb.doc(jfb.db, "clsAsk", id))
};
const clsAskPut = async A => clsAskNet.put(A.id, { owner: clsDemo ? "demo" : jUser.uid, salt: A.salt, at: Date.now(), ...await clsSeal(await clsKey(A.pw, A.salt), { see: !!A.see, crit: A.crit, cls: A.cls.map(c => A.see ? { name: c.name, sid: c.sid } : { name: c.name }) }) }); // 서로 보기를 끄면 다른 반 칸 주소를 안 알려 줌
const clsAskNew = async (A, name) => { const sid = clsTok(); await clsAskNet.putS(A.id, sid, { at: 0, ...await clsSeal(await clsKey(A.pw, A.salt), { name, rows: [] }) }); A.cls.push({ name, sid }); };
const clsAskAll = async A => { const key = await clsKey(A.pw, A.salt); return Promise.all(A.cls.map(async c => { const d = await clsAskNet.getS(A.id, c.sid); if (!d) throw new Error("nosheet"); return { ...c, at: d.at, ...await clsOpen(key, d), name: c.name }; })); };
const clsAskNames = t => [...new Set(t.split(/[,\n]/).map(s => s.trim()).filter(Boolean).map(s => clsFN(s)))];
const clsAskErr = e => !clsDemo && !jUser ? "링크를 만든 구글 계정으로 로그인해 주세요." : /permission/.test(e.code) ? "서버가 허락하지 않았어요. 링크를 만든 구글 계정으로 로그인했는지 확인해 주세요." : "서버에 연결하지 못했어요. 인터넷을 확인해 주세요. (" + (e.code || e.message) + ")";
function clsAskPop(a) {
  const S = clsS(), B = (t, f, c) => el("button", { type: "button", class: c || "", onclick: f }, t);
  if (!clsDemo && !jUser) return ask("링크로 명단 받기는 구글 로그인을 해야 할 수 있어요. (명단을 쓰는 담임 선생님들은 로그인하지 않아도 돼요)", "로그인", "취소", a).then(y => y && jLogin());
  const crit = v => el("textarea", { rows: 4, maxlength: 1000 }, v), chk = v => el("input", { type: "checkbox", ...(v ? { checked: "" } : {}) });
  if (!S.ask) {
    const nm = el("textarea", { rows: 2, required: "" }, "1반, 2반, 3반, 4반"), pw = el("input", { type: "text", minlength: 4, required: "", placeholder: "4글자 이상", autocomplete: "off" }), cr = crit(CLS_CRIT), see = chk(true), m = el("p", { class: "tip", style: "color:#e03131" }); let busy = false;
    return pop(a, "링크로 명단 받기", "link", [el("p", { class: "tip" }, "반마다 링크가 하나씩 생겨요. 담임 선생님은 로그인 없이 자기 반 표에만 쓸 수 있어요."),
      el("label", {}, "지금 반 이름 (쉼표로 나눠요. 예: 가람반, 누리반)", nm), el("label", { class: "cls-pw" }, "암호 ", pw), el("label", {}, "기준 글 (담임 선생님 화면 맨 위에 보여요. 동학년에 맞게 고쳐 주세요)", cr),
      el("label", { class: "tip" }, see, " 다른 반 표도 서로 볼 수 있게 (고치기는 자기 반만) — 유니콘·VIP 기준을 맞추기 좋아요"), m], () => {
      const N = clsAskNames(nm.value); if (busy) return false; if (!N.length || N.length > 30) { m.textContent = "반 이름을 1~30개 적어 주세요."; return false; }
      busy = true; m.textContent = "만드는 중…"; const A = { id: clsTok(), salt: jb64(crypto.getRandomValues(new Uint8Array(16))), pw: pw.value.trim().normalize("NFC"), see: see.checked, crit: cr.value.trim(), cls: [] };
      (async () => { try { await clsAskPut(A); for (const n of N) await clsAskNew(A, n); await clsAskPut(A); S.ask = A; clsSave(); clsAskPop(a); } catch (e) { busy = false; m.textContent = clsAskErr(e); } })(); return false;
    }, { save: "링크 만들기", cls: "cls-sh cls-askp" });
  }
  const A = S.ask, list = el("div", { class: "cls-al" }, "불러오는 중…"), m = el("p", { class: "tip", style: "color:#e03131" }), url = c => new URL(`ask.html?c=${A.id}&s=${c.sid}` + (clsDemo ? "&demo" : ""), location.href).href;
  const show = async now => { try { const L = await clsAskSync(now === true) || await clsAskAll(A), K = clsS().kids, M = clsS().ask?.cls || [];
    list.replaceChildren(...L.map(c => { const inn = M.find(x => x.sid === c.sid)?.in === c.at, ex = inn ? clsAskDiff(K, c, c.rows).extra : [];
      return el("div", {}, el("b", {}, c.name), el("span", { class: inn ? "ok" : "" }, inn ? `✓ 들어왔어요 · ${c.rows.length}명` : c.rows.length ? `쓰는 중 · ${c.rows.length}명 (곧 들어와요)` : "아직 안 썼어요"),
        ex.length ? B(`표에 없는 ${ex.length}명 빼기`, async () => { if (await ask(`${c.name}에 따로 넣은 학생 중 받은 표에 없는 학생이에요.\n${ex.map(k => k.name).join(", ")}\n명단에서 뺄까요?`, "빼기", "그대로 두기")) { const S = clsS(); S.kids = S.kids.filter(k => !ex.includes(k)); clsSave(); clsDraw(); show(); } }) : null,
        B("링크 복사", e => navigator.clipboard.writeText(`${c.name} 선생님 반편성 기초자료 입력 링크입니다.\n${url(c)}\n암호는 ${A.pw} 입니다. 입력 내용은 자동 저장됩니다.`).then(() => e.target.textContent = "복사됨 ✓")), el("a", { href: url(c), target: "_blank", rel: "noopener", title: "그 반 표를 새 탭에서 열어 바로 고쳐요 (암호 필요)" }, "열어서 고치기")); })); return L; } catch (e) { m.textContent = clsAskErr(e); } };
  clsAskShow = show;
  const cr = crit(A.crit), see = chk(A.see), add = el("input", { type: "text", maxlength: 12, placeholder: "예: 5반" }), put = async f => { m.textContent = ""; try { await f(); await clsAskPut(A); } catch (e) { m.textContent = clsAskErr(e); } clsSave(); };
  cr.onchange = () => { A.crit = cr.value.trim(); put(() => {}); }; see.onchange = () => { A.see = see.checked; put(() => {}); };
  pop(a, "링크로 명단 받기", "link", [el("ol", { class: "cls-asko" }, el("li", {}, "반마다 ", el("b", {}, "링크 복사"), "를 눌러 그 반 선생님께만 보내요. 안내 글과 암호 ", el("b", { class: "pw" }, A.pw), " 도 함께 복사돼요"), el("li", {}, "선생님이 쓰는 대로 명단에 ", el("b", {}, "저절로 들어와요"), ". 나중에 고쳐도 저절로 바뀌어요 (이 화면이 열려 있을 때)"), el("li", {}, "반을 나눈 뒤에도 링크는 열려 있어요. 빈칸(생년월일 등)을 나중에 채워도 저절로 들어와요"), el("li", {}, "링크는 닫지 않아도 돼요. 받은 내용을 서버에서 지우고 싶을 때만 맨 아래 ", el("b", {}, "'링크 닫기'"), "를 눌러요 (🗑 모두 지우기를 하면 저절로 닫혀요)")), list,
    el("div", { class: "cls-link" }, add, B("반 더하기", () => { const n = clsAskNames(add.value)[0]; if (!n || A.cls.some(c => c.name === n)) return m.textContent = "새 반 이름을 적어 주세요."; add.value = ""; put(() => clsAskNew(A, n)).then(() => show()); })),
    el("details", {}, el("summary", {}, "기준 글 · 서로 보기 바꾸기"), cr, el("label", { class: "tip" }, see, " 다른 반 표도 서로 볼 수 있게 (고치기는 자기 반만)")), m], () => false, { noSave: true, cls: "cls-sh cls-askp", onClose: () => clsAskShow = null, foot: el("span", { class: "cls-foot" },
      B("링크 닫기", async () => { const L = await show(true); if (!L) return; const fin = clsS().share?.final, no = L.filter(c => !c.rows.length).map(c => c.name); // 끝내기 바로 전에 한 번 더 가져옴
        if (!await ask((no.length ? `⚠ 아직 안 쓴 반: ${no.join(", ")}\n\n` : "") + (fin ? "⚠ 확정한 뒤에 고친 것은 명단에 안 들어와요.\n\n" : "") + "들어온 명단: " + (L.filter(c => c.rows.length).map(c => `${c.name} ${c.rows.length}명`).join(", ") || "없음") + "\n\n" + "링크를 닫을까요? 각 반 선생님들께 보낸 링크는 더 열리지 않고, 링크에 쓴 내용은 비워져요.\n반편성 화면에는 명단이 그대로 남아요.\n(닫으면 이 현황 창도 다시 열 수 없어요. 꼭 닫지 않아도 돼요)", "링크 닫기", "취소")) return;
        try { for (const c of A.cls) await clsAskNet.delS(A.id, c.sid); await clsAskNet.del(A.id); delete clsS().ask; clsSave(); document.querySelector(".pop-wrap")?.remove(); clsDraw();  } catch (e) { m.textContent = "지우지 못했어요. " + clsAskErr(e); } })) });
  show();
}
// 받은 표(c)를 지금 명단과 견주기: 같은 반의 같은 번호·이름 → (한 명뿐인) 같은 이름 → 같은 줄(rid)에서 이름을 마저 쓰거나 고친 것을 같은 학생으로 봐서 나눈 반·묶음을 지킴
//   prev = 지난번에 넣은 그 반 표: 담임이 그 뒤로 바꾼 칸만 고쳐서, 내가 여기서 고친 것은 지킴. 지난 표에 있다가 없어진 학생만 빠짐(out), 엑셀 등으로 넣은 나머지는 그대로(extra)
const clsAskLike = (a, b) => [...a].some((x, i) => x === b[i]); // 김하 → 김하늘, 긴하늘 → 김하늘 (아예 다른 이름이면 다른 학생)
const clsAskSame = (L, r) => r.rid && L.find(k => k.rid === r.rid && clsAskLike(k.name, r.name)) || L.find(k => k.name === r.name && k.no === r.no) || (x => x.length === 1 ? x[0] : null)(L.filter(k => k.name === r.name));
function clsAskDiff(K, c, prev = []) {
  const F = ["no", "name", "sex", "lv", "multi", "spec", "vip", "pvip", "uni", "twin", "birth", "memo", "rid"], from = clsFrom(c.name), left = new Set(K.filter(k => clsFN(k.from) === clsFN(from))), hit = new Map(), R = c.rows.map(r => ({ ...r, from }));
  R.forEach(r => { const k = [...left].find(k => k.name === r.name && k.no === r.no); if (k) { hit.set(r, k); left.delete(k); } });
  R.forEach(r => { if (hit.has(r)) return; const s = [...left].filter(k => k.name === r.name); if (s.length === 1 && R.filter(x => x.name === r.name && !hit.has(x)).length === 1) { hit.set(r, s[0]); left.delete(s[0]); } });
  R.forEach(r => { if (hit.has(r) || !r.rid) return; const k = [...left].find(k => k.rid === r.rid && clsAskLike(k.name, r.name)); if (k) { hit.set(r, k); left.delete(k); } });
  const up = [...hit].map(([r, k]) => { const p = clsAskSame(prev, k); return [k, F.filter(f => (r[f] || "") !== (k[f] || "") && (p ? (r[f] || "") !== (p[f] || "") : r[f])).map(f => [f, r[f] || ""])]; }).filter(([, v]) => v.length);
  const out = [...left].filter(k => clsAskSame(prev, k)); return { nw: R.filter(r => !hit.has(r)), up, out, extra: [...left].filter(k => !out.includes(k)) };
}
let clsASy = false, clsAskShow = null; // clsAskShow: 열려 있는 '링크로 명단 받기' 창 다시 그리기
async function clsAskSync(now) { // 담임이 쓴 표를 명단에 저절로 넣음 (지난번과 달라졌을 때만). 한창 쓰는 중이면 15초 쉴 때까지 기다림 (now: 바로)
  const A = clsS().ask; if (!A || clsASy) return; clsASy = true;
  try { const L = await clsAskAll(A), S = clsS(), T = []; let ch = false; if (S.ask?.id !== A.id || S.share?.final) return L; // 확정한 뒤에는 명단이 바뀌지 않게
    L.forEach(c => { const m = S.ask.cls.find(x => x.sid === c.sid); if (!m || !c.rows.length || c.at === m.in) return; const ago = Date.now() - c.at; if (!now && ago >= 0 && ago < 15000) return;
      const { nw, up, out } = clsAskDiff(S.kids, c, m.rows); up.forEach(([k, v]) => v.forEach(([f, x]) => k[f] = x)); S.kids = S.kids.filter(k => !out.includes(k)).concat(nw.map((r, i) => ({ ...r, id: r.rid ? "a" + r.rid : uid() + i }))); // 새 학생 id = 링크 줄(rid)에서: 공유 화면이 먼저 보여 준 학생과 같은 id라 거기서 옮긴 것도 이어짐
      if (!m.in || ((nw.length || up.length || out.length) && S.kids.some(k => k.to))) T.push([c.name, m.in ? `명단을 고쳤어요` + (nw.length ? ` · 새로 ${nw.length}명` : "") + (up.length ? ` · 고침 ${up.length}명` : "") + (out.length ? ` · 빠짐 ${out.map(k => k.name).join(", ")}` : "") : `명단이 들어왔어요 (${c.rows.length}명)`, c.at]); m.in = c.at; m.rows = c.rows; ch = true; });
    if (ch) { clsSave(); clsDraw(); clsToast(T); } return L;
  } finally { clsASy = false; }
}
const clsAskTick = () => { if (document.hidden || clsWait() || !$("cls-cols")?.offsetParent || !clsS().ask || clsSel.length || document.querySelector(".ring") || document.activeElement?.matches("#p-cls input")) return; const p = document.querySelector(".pop"); if (p?.classList.contains("cls-askp")) clsAskShow?.(); else if (!p) clsAskSync().catch(() => {}); };
if (/[?&]test\b/.test(location.search)) { const K = [{ id: 1, from: "1", no: "1", name: "가", vip: "O", lv: "상" }, { id: 2, from: "1", no: "2", name: "나" }, { id: 3, from: "2", no: "1", name: "다" }, { id: 4, from: "1", no: "9", name: "엑셀" }], d = clsAskDiff(K, { name: "1반", rows: [{ no: "3", name: "가", lv: "하" }, { no: "2", name: "라" }] }, [{ no: "1", name: "가", lv: "하" }, { no: "2", name: "나" }]);
  console.assert(d.nw.length === 1 && d.up.length === 1 && d.up[0][1].join() === "no,3" && d.out.length === 1 && d.out[0].id === 2 && d.extra.length === 1 && d.extra[0].id === 4, "링크로 명단 받기 점검", d);
  const e = clsAskDiff([{ id: 1, from: "1", no: "1", name: "김하", rid: "a" }], { name: "1반", rows: [{ no: "1", name: "김하늘", rid: "a" }] }, [{ no: "1", name: "김하", rid: "a" }]); console.assert(e.up.length === 1 && !e.nw.length && !e.out.length, "쓰다 만 이름 점검", e); } // 내가 고친 학습(상)·VIP는 그대로
function clsInit() { // 화면을 넣고 단추를 이음 (화면마다 한 번)
$("p-cls").innerHTML = CLS_HTML;
setInterval(clsHere, 20000); document.addEventListener("visibilitychange", clsHere); setTimeout(clsHere, 3000);
setInterval(clsAskTick, 20000); document.addEventListener("visibilitychange", clsAskTick); setTimeout(clsAskTick, 3000);
setInterval(() => !$("p-cls").hidden && !document.hidden && clsNotes(), 30000); // 다른 선생님이 고친 것·의견을 1분마다
$("cls-qx").onclick = e => { e.stopPropagation(); e.currentTarget.closest(".cls-q").classList.remove("pin"); document.activeElement?.blur(); try { localStorage.setItem("cls-qpin", "1"); } catch (x) {} };
$("cls-up").onclick = () => $("cls-file").click();
$("cls-file").onchange = async () => {
  const fs = [...$("cls-file").files]; $("cls-file").value = ""; let L = [];
  try { const X = await xlsxLib(); for (const f of fs) { const wb = X.read(await f.arrayBuffer()); for (const sn of wb.SheetNames) L.push(...clsRows(X.utils.sheet_to_json(wb.Sheets[sn], { header: 1, raw: false, dateNF: "yyyy-mm-dd", defval: "" }), wb.SheetNames.length > 1 ? sn : f.name.replace(/\.\w+$/, ""))); } }
  catch (e) { return ask("파일을 읽지 못했어요. 인터넷 연결과 파일을 확인해 주세요.", "확인", null); }
  ask(L.length ? `${clsAdd(L)}명을 새로 넣었어요. (이미 있는 학생은 빈칸만 채움)` + clsMiss(L) : "'이름' 칸이 있는 줄을 찾지 못했어요. '엑셀 양식'을 받아 채워 주세요.", "확인", null);
};
$("cls-paste").onclick = ev => { const x = el("textarea", { rows: 10, style: "width:min(520px,80vw)", placeholder: "엑셀에서 머리줄(반·번호·이름·성별·학습·다문화·특수·VIP·VVIP(학부모)·쌍둥이·비고)까지 복사해 붙여 넣어요" });
  pop(ev.currentTarget, "명단 붙여 넣기", "memo", [x], () => { const L = clsRows(x.value.split(/\r?\n/).map(r => r.split("\t")), ""); if (!L.length) { x.focus(); return false; } setTimeout(() => ask(`${clsAdd(L)}명을 넣었어요.` + clsMiss(L), "확인", null)); }, { cancel: "취소", save: "넣기" }); };
$("cls-form").onclick = async () => { try { const X = await xlsxLib(), wb = X.utils.book_new(); X.utils.book_append_sheet(wb, X.utils.aoa_to_sheet([["반*", "번호*", "이름*", "생년월일*", "성별*", "학습*(상/중/하)", "다문화(한국어 상/중/하)", "특수(경/중)", "VIP(학생)", "VVIP(학부모)", "유니콘", "쌍둥이", "비고"], [1, 1, "예) 김하나", "2019-03-05", "여", "중", "중", "", "", "", "", "김두나", ""]]), "명단");
  X.utils.book_append_sheet(wb, X.utils.aoa_to_sheet([["칸", "적는 법 (‘예)’로 시작하는 줄은 읽지 않아요)"], ["* 필수", "반 · 번호 · 이름 · 생년월일 · 성별 · 학습은 꼭 채워요. 나머지는 해당할 때만"], ["반 · 번호", "지금 반과 번호 (숫자)"], ["생년월일", "예: 2019-03-05 (나누기에는 안 쓰고, 내보낸 엑셀에 그대로 나와요)"], ["성별", "남 또는 여"], ["학습", "상 · 중 · 하"], ["다문화", "칸을 누르면 상·중·하 목록이 나와요. 다문화 학생이면 한국어 능력 — 하: 인사말 정도 · 중: 일상 의사소통 가능 · 상: 수업 참여 가능 (모르면 O = 중). 한국어가 어려울수록 무겁게 세어 반마다 고르게"], ["특수", "경증이면 경, 중증이면 중 (모르면 O = 경증). 중증은 경증 두 명처럼 세고, 감산도 두 배"],
    ["VIP(학생)", "학생 본인의 생활지도가 특히 어려우면 O (1점) · O 대신 특성(예: 다혈질, 예민, 충동성)을 적어도 VIP로 세고, 화면에서 마우스를 올리면 보여요"], ["VVIP(학부모)", "학부모 대응(민원 등)이 특히 어려우면 O (2점) · O 대신 특성(예: 잦은 민원)을 적어도 돼요 · 화면에는 VV로 보여요"], ["", "학생과 학부모 둘 다면 둘 다 O (3점). 반마다 점수 합이 고르게 나뉘어요"], ["유니콘", "정말 말 잘 듣는 학생이면 O · 반마다 고르게 나뉘어요"],
    ["쌍둥이", "쌍둥이끼리 서로의 이름(또는 쌍마다 다른 같은 글자, 예: A)"], ["비고", "자유롭게 (나누기에는 안 쓰임)"]]), "안내"); clsXlSave(X, wb, "반편성 명단 양식.xlsx", [["F2:F1000", "상,중,하"], ["G2:G1000", "상,중,하"], ["E2:E1000", "남,여"], ["H2:H1000", "경,중"]]); } catch (e) { ask("엑셀 양식을 만들지 못했어요. 인터넷 연결을 확인해 주세요.", "확인", null); } };
$("cls-n").onchange = () => { const S = clsS(); S.n = Math.max(2, Math.min(20, parseInt($("cls-n").value, 10) || 4)); const ov = (S.sep || []).findIndex(ids => ids.length > S.n); if (ov >= 0) ask(clsOverMsg(ov, S.sep[ov].length, S.n), "확인", null); clsSave(); clsDraw(); };
$("cls-cut").onchange = () => { clsS().cut = Math.max(0, Math.min(10, parseInt($("cls-cut").value, 10) || 0)); clsSave(); clsDraw(); };
$("cls-go").onclick = async ev => {
  const S = clsS(), K = S.kids; if (!K.length) return ask("먼저 명단을 넣어 주세요.", "확인", null);
  const ov = (S.sep || []).map((ids, gi) => [gi, ids.length]).filter(([, l]) => l > +S.n); // 반 개수보다 많은 분리 묶음
  if (ov.length && !await ask(ov.map(([gi, l]) => clsOverMsg(gi, l, +S.n).split("\n")[0]).join("\n") + `\n${S.n}명까지만 서로 다른 반으로 보낼 수 있어서, 나누면 누군가는 같은 반이 돼요.\n그래도 나눌까요?`, "그래도 나누기", "취소", ev.currentTarget)) return;
  if (K.some(k => k.to) && !await ask("다시 나눌까요? 손으로 옮긴 것도 새로 정해져요.", "다시 나누기", "취소", ev.currentTarget)) return;
  const R = clsRules(K, S), to = clsSplit(K, +S.n, R, +S.cut || 0); K.forEach(k => k.to = to[k.id]); S.base = to; clsSave(); clsDraw(); // base: 처음 결과 (되돌리기용)
  const b = Object.keys(clsBad(K, R)).length; if (b) ask(`조건을 다 지킬 수 없어 ${b}명이 빨갛게 표시됐어요. 끌어서 옮겨 주세요.`, "확인", null);
};
$("cls-back").replaceChildren(ico("undo"), "처음으로 되돌리기");
$("cls-back").onclick = async ev => { const S = clsS(), sh = S.share, a = ev.currentTarget; // 공유 중이면 공유 암호를 한 번 더 (실수로 누른 것 막기)
  if (!sh) return await ask("손으로 바꾼 것을 모두 버리고 나누기 바로 뒤 결과로 돌아갈까요?", "되돌리기", "취소", a) && clsBack();
  const pw = el("input", { type: "text", required: "", autocomplete: "off", placeholder: "공유 암호" }), m = el("p", { class: "tip", style: "color:#e03131" });
  pop(a, "처음으로 되돌리기", "undo", [el("p", {}, "손으로 바꾼 것을 모두 버리고 나누기 바로 뒤 결과로 돌아가요. 공유 중이라 선생님들 화면도 바뀌어요."), el("label", {}, "공유 암호 한 번 더 ", pw), m],
    () => { if (pw.value.trim().normalize("NFC") !== String(sh.pw).normalize("NFC")) { m.textContent = "공유 암호가 맞지 않아요."; return false; } clsBack(); }, { save: "되돌리기" }); };
// 내보낼 때 함께 넣을 정보: [칸, 이름(PDF 머리), PDF 칸 너비]
const CLS_INF = [["sex", "성별", 1.6], ["birth", "생년월일", 3.2], ["from", "이전 반", 2.2], ["lv", "학습", 1.6], ["multi", "다문화", 2], ["spec", "특수", 1.6], ["vip", "VIP", 1.6], ["pvip", "VVIP(학부모)", 2.2], ["uni", "유니콘", 1.8], ["twin", "쌍둥이", 2.6], ["memo", "비고", 5]];
const clsInf = (k, f) => f === "birth" ? clsBirth(k.birth) : f === "from" ? `${k.from}-${k.no}` : k[f] ?? "";
function clsOutPick(kind, go) { // 엑셀(x)·PDF(p) 내보내기 전에 정보 고르기 (고른 것은 이 브라우저에 기억)
  const S = clsS(), n = +S.n; if (!S.kids.some(k => k.to > 0 && k.to <= n)) return ask("먼저 '나누기'를 해 주세요.", "확인", null);
  const key = "cls-out2-" + kind; let on = null; try { on = JSON.parse(localStorage.getItem(key)); } catch (e) {} on ||= kind === "x" ? CLS_INF.map(x => x[0]) : ["sex", "birth"];
  const C = CLS_INF.map(([f, t]) => { const c = el("input", { type: "checkbox", ...(on.includes(f) ? { checked: "" } : {}) }); return [f, c, el("label", {}, c, " " + (f === "from" ? "이전 반·번호" : t))]; }), all = v => C.forEach(([, c]) => c.checked = v);
  pop(null, kind === "x" ? "엑셀로 내보내기" : "명단 PDF", kind === "x" ? "sheet" : "print", [el("p", { class: "tip" }, kind === "x" ? "전체 시트 + 반마다 시트로 나눠요. 새 번호·이름은 늘 들어가요. 함께 넣을 정보를 골라요." : "새 번호·이름은 늘 들어가요. 함께 넣을 정보를 골라요."),
    el("div", { class: "cls-ckb" }, el("button", { type: "button", onclick: () => all(false) }, "명단만"), el("button", { type: "button", onclick: () => all(true) }, "모두 고르기")), el("div", { class: "cls-cks" }, ...C.map(x => x[2])),
    el("p", { class: "tip" }, kind === "x" ? "VIP·특수 같은 정보는 꼭 필요한 분께만 보내 주세요." : "정보를 많이 넣을수록 한 장에 들어가는 반이 줄어요. 인쇄 창에서 'PDF로 저장'")],
    () => { const F = C.filter(([, c]) => c.checked).map(([f]) => f); try { localStorage.setItem(key, JSON.stringify(F)); } catch (e) {} setTimeout(() => go(F)); }, { save: kind === "x" ? "엑셀 받기" : "PDF 만들기", cancel: "취소", cls: "cls-outp" });
}
$("cls-out").onclick = () => clsOutPick("x", clsXl);
$("cls-pdf").onclick = () => clsOutPick("p", clsPdf);
async function clsXl(F) {
  const S = clsS(), n = +S.n, L = S.kids.filter(k => k.to > 0 && k.to <= n); if (!L.length) return;
  try { const X = await xlsxLib(), wb = X.utils.book_new(), head = ["새 반", "새 번호", "이름", ...F.flatMap(f => f === "from" ? ["지금 반", "지금 번호"] : [CLS_INF.find(x => x[0] === f)[1]])];
    const rows = c => L.filter(k => k.to === c).sort((a, b) => a.name.localeCompare(b.name, "ko")).map((k, i) => [clsBN(c), i + 1, k.name, ...F.flatMap(f => f === "from" ? [k.from, k.no] : [clsInf(k, f)])]);
    X.utils.book_append_sheet(wb, X.utils.aoa_to_sheet([head, ...Array.from({ length: n }, (_, i) => rows(i + 1)).flat()]), "전체");
    for (let c = 1; c <= n; c++) X.utils.book_append_sheet(wb, X.utils.aoa_to_sheet([head, ...rows(c)]), clsBN(c));
    X.writeFile(wb, "반편성.xlsx"); } catch (e) { ask("엑셀을 만들지 못했어요. 인터넷 연결을 확인해 주세요.", "확인", null); }
};
async function clsPdf(F) { // 반 명단 PDF: 번호·이름 + 고른 정보(F)
  const S = clsS(), n = +S.n, L = S.kids.filter(k => k.to > 0 && k.to <= n); if (!L.length) return;
  const I = F.map(f => CLS_INF.find(x => x[0] === f)), U = 4.5 + I.reduce((s, x) => s + x[2], 0); // U: 칸 너비 합 (번호 1.5 + 이름 3)
  const E = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const by = c => L.filter(k => k.to === c).sort((a, b) => a.name.localeCompare(b.name, "ko")), mx = Math.max(...Array.from({ length: n }, (_, i) => by(i + 1).length));
  // 가로 A4(281×194mm)에 반을 최대한 많이: 쪽 수가 가장 적고, 그중 글씨가 가장 큰 배치 (가로 c칸 × 세로 b줄, 칸 사이 4·3mm). 줄 높이 2.8mm·반 폭 31mm까지 줄임
  const W = 281, H = 194, wd = c => (W - 4 * (c - 1)) / c, fit = (c, b) => Math.min(6, ((H - 3 * (b - 1)) / b - 14) / ((mx + 1) * 1.08), wd(c) / (U * 1.085)), mw = Math.max(31, U * 3.75); let best = null;
  for (let per = n; per >= 1 && !best; per--) for (let c = 1; c <= Math.min(per, 9); c++) { const b = Math.ceil(per / c), h = fit(c, b); if (h >= 2.8 && wd(c) >= mw && (!best || h > best.h)) best = { per, c, b, h }; }
  best ||= { per: 1, c: 1, b: 1, h: Math.max(2.5, fit(1, 1)) }; const P = Math.ceil(n / best.per), per = Math.ceil(n / P), c0 = Math.min(best.c, per), h = best.h; // 쪽마다 고르게
  const blk = c => { const K = by(c), m = K.filter(k => k.sex === "남").length;
    return `<div class="b"><h1>${clsBN(c)} <small>${K.length}명 (남 ${m} · 여 ${K.filter(k => k.sex === "여").length})</small></h1><table><colgroup>${[1.5, 3, ...I.map(x => x[2])].map(w => `<col style="width:${(w / U * 100).toFixed(1)}%">`).join("")}</colgroup><tr><th>번호</th><th>이름</th>${I.map(x => `<th>${E(x[1])}</th>`).join("")}</tr>${K.map((k, i) => `<tr><td>${i + 1}</td><td>${E(k.name)}</td>${F.map(f => `<td>${E(clsInf(k, f))}</td>`).join("")}</tr>`).join("")}</table></div>`; };
  const pages = Array.from({ length: P }, (_, p) => `<section>${Array.from({ length: Math.min(per, n - p * per) }, (_, i) => blk(p * per + i + 1)).join("")}</section>`);
  const html = `<!doctype html><meta charset=utf-8><title>반편성 명단</title><style>@page{size:A4 landscape;margin:8mm}body{font-family:sans-serif;margin:0}section{display:grid;grid-template-columns:repeat(${c0},1fr);gap:3mm 4mm;align-items:start;break-after:page}section:last-child{break-after:auto}h1{font-size:${(h * 0.85).toFixed(2)}mm;margin:0 0 1mm;white-space:nowrap}small{font-size:.75em;font-weight:normal;color:#555}table{width:100%;border-collapse:collapse;font-size:${(h * 0.6).toFixed(2)}mm}table{table-layout:fixed}th,td{border:1px solid #999;padding:0 .5mm;height:${h.toFixed(2)}mm;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}th{background:#eee}</style>${pages.join("")}`;
  const fr = el("iframe", { style: "position:fixed;width:0;height:0;border:0;right:0;bottom:0" }); document.body.append(fr);
  fr.contentDocument.open(); fr.contentDocument.write(html); fr.contentDocument.close();
  await new Promise(r => setTimeout(r, 400)); fr.contentWindow.focus(); fr.contentWindow.print(); await new Promise(r => setTimeout(r, 300)); fr.remove();
};
$("cls-form").before(clsMenu("명단 넣기", "download", [["cls-form", "download", "엑셀 양식 받기", "반·번호·이름·성별·학습… 칸이 있는 빈 양식 (적는 법 안내 시트 포함)"], ["cls-up", "sheet", "엑셀 넣기", "반마다 명단 엑셀을 여러 개 한꺼번에 골라도 돼요"], ["cls-paste", "copy", "붙여 넣기", "엑셀·구글 시트에서 표를 복사해 바로 붙여 넣어요"], ["cls-ask", "link", "링크로 명단 받기", "담임 선생님마다 링크를 드려 자기 반 명단을 쓰게 해요"]]));
$("cls-share").after(clsMenu("파일 추출", "fileout", [["cls-out", "sheet", "엑셀", "전체 시트 + 반마다 시트 · 넣을 정보(생년월일·다문화 등)를 골라요"], ["cls-pdf", "print", "명단 PDF", "가로 한 장에 반을 최대한 많이 · 명단만 또는 정보도 골라 넣어요"]]));
$("cls-clear").append(ico("trash")); $("cls-share").prepend(ico("share"));
$("cls-nb").addEventListener("toggle", () => document.querySelectorAll("#cls-nb .cls-notes").forEach(b => b.scrollTop = b.scrollHeight)); // 펼치면 최신(맨 아래)부터
$("cls-nr").onclick = e => { e.preventDefault(); clsNotes(true); }; // 접힌 줄 안 단추: 펼치지 않고 새로 고침
$("cls-share").onclick = ev => { const S = clsS(), a = ev.currentTarget;
  if (!S.kids.some(k => k.to)) return ask("먼저 '나누기'를 해 주세요.", "확인", null, a);
  if (S.share) return clsSharePop(a);
  if (!clsDemo && !jUser) return ask(CLS_LOGIN, "로그인", "취소", a).then(y => y && jLogin());
  const pw = el("input", { type: "text", minlength: 4, required: "", placeholder: "4글자 이상", autocomplete: "off" }), pw2 = el("input", { type: "text", required: "", placeholder: "같은 암호를 한 번 더", autocomplete: "off" }), pm = el("p", { class: "tip", style: "color:#e03131" }); let edit = false;
  const who = el("input", { type: "text", required: "", maxlength: 30, placeholder: "예: 4-2 김선생", value: localStorage.getItem("cls-who") || "" });
  pop(a, "동학년 선생님과 공유", "link", [clsModeDD(false, v => edit = v),
    el("label", { class: "cls-pw" }, "내 이름 ", who), el("label", { class: "cls-pw" }, "공유 암호 ", pw), el("label", { class: "cls-pw" }, "암호 확인 ", pw2), pm,
    el("p", { class: "tip" }, "링크와 암호를 아는 선생님은 로그인 없이 볼 수 있어요. 자세한 것은 ⓘ"),
    el("p", { class: "tip", style: "color:#e8590c" }, "🔑 암호는 따로 적어 두세요 (잊으면 공유 단추에서 다시 봐요)")], () => { if (pw2.value.trim().normalize("NFC") !== pw.value.trim().normalize("NFC")) { pm.textContent = "두 암호가 달라요. 다시 확인해 주세요."; pw2.focus(); return false; } clsUp(a, pw.value.trim().normalize("NFC"), edit, who.value.trim()); }, { save: "공유하기" });
};
$("cls-askst").onclick = e => clsAskPop(e.currentTarget);
$("cls-ask").onclick = () => clsAskPop($("cls-ask").parentNode.querySelector(".cls-mnb"));
$("cls-login").onclick = () => jLogin();
$("cls-clear").onclick = async ev => { const A = clsS().ask; if (clsGuest() && clsS().share) return ask("공유 중이에요. 먼저 공유 → '공유 끝내기'를 눌러 공유본을 지운 뒤 비워 주세요.", "확인", null, ev.currentTarget); if (await ask("반편성 명단과 결과, 분리·묶기를 모두 지울까요?" + (A ? "\n담임 선생님들께 보낸 '링크로 명단 받기' 링크도 닫혀요." : ""), "지우기", "취소", ev.currentTarget)) {
  if (A) try { for (const c of A.cls) await clsAskNet.delS(A.id, c.sid); await clsAskNet.del(A.id); delete clsS().ask; } catch (e) { return ask("링크를 닫지 못해 지우지 않았어요. 인터넷 연결을 확인해 주세요.", "확인", null); } // 다 지울 때 명단 받기 링크도 (서버에 남지 않게)
  Object.assign(clsS(), { kids: [], sep: [], tog: [], base: null }); clsGuest() ? localStorage.removeItem("ban-guest") : clsSave(); clsDraw(); } };
}
