// 교사일지 합치기: 휴대폰·컴퓨터(일지·보드)가 서로의 일지를 통째로 덮어 한쪽에서 쓴 일정이 사라지던 것 막기
// jMerge(이 기기, 서버, 지난번에 맞춘 서버) → 합친 일지 (모두 JSON 글자). 지난번과 비교해 한쪽만 바꾼 것은 그쪽을, 둘 다 바꾸면 이 기기 것을
// 일정·기록·상담처럼 id가 있는 목록은 하나씩: 한쪽에서 새로 쓴 것은 남고, 한쪽에서 지운 것은 지워짐. journal.html과 index.html이 같이 씀 (고치면 두 곳 ?v= 올리기)
function jMerge(mineJ, srvJ, baseJ) {
  try {
    if (!srvJ || mineJ === srvJ) return mineJ; if (!mineJ) return srvJ;
    const same = (a, b) => JSON.stringify(a) === JSON.stringify(b), isObj = v => v && typeof v === "object" && !Array.isArray(v);
    const idList = v => Array.isArray(v) && v.every(x => isObj(x) && x.id != null);
    const m3 = (m, s, b) => {
      if (same(m, s) || same(s, b)) return m; if (same(m, b)) return s;
      if (idList(m) && idList(s) && (b === undefined || idList(b))) {
        const B = new Map((b || []).map(x => [x.id, x])), S = new Map(s.map(x => [x.id, x])), M = new Set(m.map(x => x.id)), out = [];
        for (const x of m) { const bx = B.get(x.id), sx = S.get(x.id); if (sx) out.push(same(x, bx) ? sx : x); else if (!bx || !same(x, bx)) out.push(x); } // 서버에서 지웠고 여기서 안 고쳤으면 지움
        for (const x of s) if (!M.has(x.id)) { const bx = B.get(x.id); if (!bx || !same(x, bx)) out.push(x); } // 서버에만 있는 것: 여기서 지운 게 아니면 넣음
        return out;
      }
      if (isObj(m) && isObj(s) && (b === undefined || isObj(b))) {
        const o = {};
        for (const k of new Set([...Object.keys(m), ...Object.keys(s)])) { const v = m3(m[k], s[k], b?.[k]); if (v !== undefined) o[k] = v; }
        return o;
      }
      return m; // 둘 다 바꿈: 이 기기 것
    };
    return JSON.stringify(m3(JSON.parse(mineJ), JSON.parse(srvJ), baseJ ? JSON.parse(baseJ) : undefined));
  } catch (e) { return mineJ; }
}
