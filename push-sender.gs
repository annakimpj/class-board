// 교사일지 휴대폰 알림 보내기 (Google Apps Script) — 개발자 계정에서 한 번만 설정하면 모든 선생님 휴대폰에 알림이 감
// ※ Firebase Cloud Functions(functions/ 폴더)로 옮겼으면 이 스크립트의 트리거는 지워요 (둘 다 돌면 알림이 두 번 감)
// 1분마다: Firestore push/{선생님} 중 알람 시각(due)이 된 것을 찾아 Firebase 메시징(FCM)으로 그 선생님 휴대폰들에 보내고, 보낸 알람은 지움
// 설정 (처음 한 번):
//  1) script.new 에 이 파일 전체를 붙여 넣고 저장
//  2) Firebase 콘솔 → 프로젝트 설정 → 서비스 계정 → '새 비공개 키 생성' → 받은 JSON 파일 내용 전체를 복사
//     Apps Script 왼쪽 ⚙ 프로젝트 설정 → 스크립트 속성 → 속성 'SA', 값에 붙여 넣기 (이 키는 절대 다른 곳에 올리지 말 것)
//  3) 위 함수 고르는 곳에서 setup 을 고르고 ▶ 실행 → 권한 허용 (1분마다 도는 트리거가 생김)
//  4) 잘 되는지: test 를 실행하면 등록된 휴대폰 모두에 시험 알림
const PROJECT = "class-board-aeed0", FS = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents`;
function setup() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger("tick").timeBased().everyMinutes(1).create();
}
function auth_() { // 서비스 계정 → 접근 토큰 (50분 보관)
  const c = CacheService.getScriptCache(), hit = c.get("tok"); if (hit) return hit;
  const sa = JSON.parse(PropertiesService.getScriptProperties().getProperty("SA")), now = Math.floor(Date.now() / 1000);
  const b64 = o => Utilities.base64EncodeWebSafe(typeof o === "string" ? o : JSON.stringify(o)).replace(/=+$/, "");
  const head = b64({ alg: "RS256", typ: "JWT" }) + "." + b64({ iss: sa.client_email, scope: "https://www.googleapis.com/auth/datastore https://www.googleapis.com/auth/firebase.messaging", aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 });
  const jwt = head + "." + Utilities.base64EncodeWebSafe(Utilities.computeRsaSha256Signature(head, sa.private_key)).replace(/=+$/, "");
  const tok = JSON.parse(UrlFetchApp.fetch("https://oauth2.googleapis.com/token", { method: "post", payload: { grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: jwt } }).getContentText()).access_token;
  c.put("tok", tok, 3000); return tok;
}
const val_ = v => !v ? null : "nullValue" in v ? null : "integerValue" in v ? +v.integerValue : "doubleValue" in v ? +v.doubleValue : "stringValue" in v ? v.stringValue : "booleanValue" in v ? v.booleanValue
  : "arrayValue" in v ? (v.arrayValue.values || []).map(val_) : "mapValue" in v ? Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, val_(x)])) : null;
const enc_ = x => x === null || x === undefined ? { nullValue: null } : typeof x === "number" ? (Number.isInteger(x) ? { integerValue: String(x) } : { doubleValue: x }) : typeof x === "string" ? { stringValue: x }
  : Array.isArray(x) ? { arrayValue: { values: x.map(enc_) } } : { mapValue: { fields: Object.fromEntries(Object.entries(x).map(([k, y]) => [k, enc_(y)])) } };
function msg_(tok, to, a) { // 한 휴대폰에 보낼 요청 (fetchAll로 한꺼번에 보냄)
  return { url: `https://fcm.googleapis.com/v1/projects/${PROJECT}/messages:send`, method: "post", contentType: "application/json", muteHttpExceptions: true, headers: { Authorization: "Bearer " + tok },
    payload: JSON.stringify({ message: { token: to, data: { title: a.title || "교사일지", body: a.body || "", tag: a.tag || "", silent: a.silent || "", url: "journal.html" }, webpush: { headers: { Urgency: "high", TTL: "900" } } } }) };
}
const goneRes_ = r => r.getResponseCode() === 404 || /UNREGISTERED/.test(r.getContentText()); // 없어진 휴대폰 주소
function send_(tok, to, a) { return !goneRes_(UrlFetchApp.fetch(msg_(tok, to, a).url, msg_(tok, to, a))); }
function tick() { // 1분마다. 같은 분에 알림이 몰려도(아침 8시 등) 한꺼번에 동시에 보냄
  const tok = auth_(), now = Date.now(), H = { Authorization: "Bearer " + tok };
  const q = { structuredQuery: { from: [{ collectionId: "push" }], where: { fieldFilter: { field: { fieldPath: "due" }, op: "LESS_THAN_OR_EQUAL", value: { integerValue: String(now) } } }, limit: 300 } };
  const rows = JSON.parse(UrlFetchApp.fetch(FS + ":runQuery", { method: "post", contentType: "application/json", headers: H, payload: JSON.stringify(q) }).getContentText()).filter(r => r.document);
  const docs = rows.map(r => { const f = val_({ mapValue: { fields: r.document.fields || {} } }); return { doc: r.document, alarms: f.alarms || [], tokens: f.tokens || {}, gone: new Set() }; });
  const sends = []; // [문서, 토큰 해시, 요청]
  for (const d of docs) for (const a of d.alarms) if (a.at <= now && now - a.at < 10 * 60000) for (const [h, x] of Object.entries(d.tokens)) sends.push([d, h, msg_(tok, x.t, a)]); // 10분 넘게 늦은 알람은 버림
  for (let i = 0; i < sends.length; i += 100) { const part = sends.slice(i, i + 100); UrlFetchApp.fetchAll(part.map(s => s[2])).forEach((r, j) => { if (goneRes_(r)) part[j][0].gone.add(part[j][1]); }); }
  UrlFetchApp.fetchAll(docs.map(d => { // 보낸 알람 지우기. 그사이 선생님이 일정을 고쳤으면(시각이 바뀜) 안 덮음
    const left = d.alarms.filter(a => a.at > now); d.gone.forEach(h => delete d.tokens[h]);
    return { url: `https://firestore.googleapis.com/v1/${d.doc.name}?updateMask.fieldPaths=alarms&updateMask.fieldPaths=due&updateMask.fieldPaths=tokens&currentDocument.updateTime=${encodeURIComponent(d.doc.updateTime)}`,
      method: "patch", contentType: "application/json", headers: H, muteHttpExceptions: true, payload: JSON.stringify({ fields: { alarms: enc_(left), due: enc_(left[0] ? left[0].at : null), tokens: enc_(d.tokens) } }) };
  }));
}
function test() { // 등록된 모든 휴대폰에 시험 알림
  const tok = auth_(), rows = JSON.parse(UrlFetchApp.fetch(FS + "/push?pageSize=300", { headers: { Authorization: "Bearer " + tok } }).getContentText()).documents || [];
  let n = 0; rows.forEach(d => Object.values(val_({ mapValue: { fields: d.fields } }).tokens || {}).forEach(x => { send_(tok, x.t, { title: "⏰ 시험 알림", body: "교사일지 알림이 잘 와요!" }); n++; }));
  Logger.log(n + "대에 보냈어요");
}
