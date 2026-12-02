// ───── QR 만들기: 넣은 글을 바로 QR로 (인터넷 없이 이 컴퓨터에서 만듦)
// 바이트 모드, 오류 정정 M, 1~25버전. 반환: 칸 배열(true = 검정), 너무 길면 null
function qrMake(text) {
  const data = [...new TextEncoder().encode(text)];
  const ECC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28];
  const NB = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21];
  const raw = v => { let r = (16 * v + 128) * v + 64; if (v >= 2) { const a = Math.floor(v / 7) + 2; r -= (25 * a - 10) * a - 55; if (v >= 7) r -= 36; } return r; };
  let ver = 1, cap = 0;
  for (; ver <= 25; ver++) { cap = Math.floor(raw(ver) / 8) - ECC[ver] * NB[ver]; if (4 + (ver < 10 ? 8 : 16) + data.length * 8 <= cap * 8) break; }
  if (ver > 25) return null;
  // 글 → 비트 → 바이트
  const bits = [], put = (v, n) => { for (let i = n - 1; i >= 0; i--) bits.push(v >>> i & 1); };
  put(4, 4); put(data.length, ver < 10 ? 8 : 16); data.forEach(b => put(b, 8));
  put(0, Math.min(4, cap * 8 - bits.length)); put(0, (8 - bits.length % 8) % 8);
  for (let pad = 0xEC; bits.length < cap * 8; pad ^= 0xEC ^ 0x11) put(pad, 8);
  const cw = [];
  for (let i = 0; i < bits.length; i += 8) cw.push(parseInt(bits.slice(i, i + 8).join(""), 2));
  // 리드-솔로몬 오류 정정 + 블록 섞기
  const mul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z; };
  const deg = ECC[ver], div = Array(deg).fill(0);
  div[deg - 1] = 1;
  for (let i = 0, root = 1; i < deg; i++, root = mul(root, 2)) for (let j = 0; j < deg; j++) { div[j] = mul(div[j], root); if (j + 1 < deg) div[j] ^= div[j + 1]; }
  const rem = d => { const r = Array(deg).fill(0); for (const b of d) { const f = b ^ r.shift(); r.push(0); div.forEach((c, i) => r[i] ^= mul(c, f)); } return r; };
  const nb = NB[ver], total = Math.floor(raw(ver) / 8), nShort = nb - total % nb, sLen = Math.floor(total / nb), blocks = [];
  for (let i = 0, k = 0; i < nb; i++) { const d = cw.slice(k, k += sLen - deg + (i < nShort ? 0 : 1)), e = rem(d); if (i < nShort) d.push(0); blocks.push(d.concat(e)); }
  const all = [];
  for (let i = 0; i < blocks[0].length; i++) blocks.forEach((b, j) => { if (i !== sLen - deg || j >= nShort) all.push(b[i]); });
  // 칸 그리기: 찾기 무늬·타이밍·정렬 무늬·버전 → 데이터 → 마스크
  const n = ver * 4 + 17, M = Array.from({ length: n }, () => Array(n).fill(false)), F = M.map(r => r.map(() => false));
  const set = (x, y, v) => { M[y][x] = v; F[y][x] = true; };
  for (let i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [n - 4, 3], [3, n - 4]])
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const x = cx + dx, y = cy + dy, d = Math.max(Math.abs(dx), Math.abs(dy)); if (x >= 0 && x < n && y >= 0 && y < n) set(x, y, d !== 2 && d !== 4); }
  if (ver > 1) {
    const na = Math.floor(ver / 7) + 2, step = Math.ceil((ver * 4 + 4) / (na * 2 - 2)) * 2, pos = [6];
    for (let q = n - 7; pos.length < na; q -= step) pos.splice(1, 0, q);
    pos.forEach((a, i) => pos.forEach((b, j) => {
      if (i === 0 && j === 0 || i === 0 && j === na - 1 || i === na - 1 && j === 0) return;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(a + dx, b + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }));
  }
  const fmt = mask => { // 오류 정정 M(00) + 마스크 번호
    let r = mask; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
    const b = (mask << 10 | r) ^ 0x5412, g = i => (b >>> i & 1) === 1;
    for (let i = 0; i <= 5; i++) set(8, i, g(i));
    set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8));
    for (let i = 9; i < 15; i++) set(14 - i, 8, g(i));
    for (let i = 0; i < 8; i++) set(n - 1 - i, 8, g(i));
    for (let i = 8; i < 15; i++) set(8, n - 15 + i, g(i));
    set(8, n - 8, true);
  };
  if (ver >= 7) {
    let r = ver; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25);
    const b = ver << 12 | r;
    for (let i = 0; i < 18; i++) { const v = (b >>> i & 1) === 1, a = n - 11 + i % 3, c = Math.floor(i / 3); set(a, c, v); set(c, a, v); }
  }
  fmt(0);
  for (let right = n - 1, i = 0; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let v = 0; v < n; v++) for (let j = 0; j < 2; j++) {
      const x = right - j, y = ((right + 1) & 2) === 0 ? n - 1 - v : v;
      if (!F[y][x] && i < all.length * 8) { M[y][x] = (all[i >>> 3] >>> (7 - (i & 7)) & 1) === 1; i++; }
    }
  }
  const MASK = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, x => x % 3 === 0, (x, y) => (x + y) % 3 === 0, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
    (x, y) => x * y % 2 + x * y % 3 === 0, (x, y) => (x * y % 2 + x * y % 3) % 2 === 0, (x, y) => ((x + y) % 2 + x * y % 3) % 2 === 0];
  const flip = m => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!F[y][x] && MASK[m](x, y)) M[y][x] = !M[y][x]; };
  const penalty = () => { // 읽기 어려운 무늬가 적은 마스크를 고름
    let pen = 0, dark = 0;
    for (let y = 0; y < n; y++) for (const l of [M[y].map(v => +v).join(""), M.map(r => +r[y]).join("")]) {
      for (const run of l.match(/0+|1+/g)) if (run.length >= 5) pen += run.length - 2;
      pen += 40 * (l.match(/(?=10111010000|00001011101)/g) || []).length;
    }
    for (let y = 0; y < n - 1; y++) for (let x = 0; x < n - 1; x++) { const c = M[y][x]; if (c === M[y][x + 1] && c === M[y + 1][x] && c === M[y + 1][x + 1]) pen += 3; }
    M.forEach(r => r.forEach(v => dark += v));
    return pen + 10 * Math.floor(Math.abs(dark * 20 - n * n * 10) / (n * n));
  };
  let best = 0, low = Infinity;
  for (let m = 0; m < 8; m++) { flip(m); fmt(m); const pn = penalty(); if (pn < low) { low = pn; best = m; } flip(m); }
  flip(best); fmt(best);
  return M;
}
