// 교사일지 휴대폰 알림 보내기 (Firebase Cloud Functions, Apps Script push-sender.gs를 대신함)
// 1분마다 push/{선생님} 중 알람 시각(due)이 된 것을 찾아 그 선생님 휴대폰들에 보내고, 보낸 알람은 지움
// 올리기: 저장소 폴더에서  firebase deploy --only functions   (Blaze 요금제 필요. 무료 한도 안에서 돌아감)
const { onSchedule } = require("firebase-functions/v2/scheduler");
const admin = require("firebase-admin");
admin.initializeApp();
const GONE = /registration-token-not-registered|invalid-registration-token/; // 없어진 휴대폰 주소

exports.pushTick = onSchedule({ schedule: "every 1 minutes", region: "asia-northeast3", timeZone: "Asia/Seoul", memory: "256MiB", maxInstances: 1, retryCount: 0 }, async () => {
  const db = admin.firestore(), now = Date.now();
  const snap = await db.collection("push").where("due", "<=", now).limit(500).get();
  await Promise.all(snap.docs.map(async doc => {
    const d = doc.data(), alarms = d.alarms || [], tokens = Object.entries(d.tokens || {}), gone = new Set();
    const due = alarms.filter(a => a.at <= now && now - a.at < 10 * 60000), left = alarms.filter(a => a.at > now); // 10분 넘게 늦은 알람은 버림
    const msgs = due.flatMap(a => tokens.map(([h, x]) => ({ h, m: { token: x.t, data: { title: a.title || "교사일지", body: a.body || "", tag: a.tag || "", silent: a.silent || "", url: "journal.html" }, webpush: { headers: { Urgency: "high", TTL: "900" } } } })));
    for (let i = 0; i < msgs.length; i += 500) {
      const part = msgs.slice(i, i + 500), r = await admin.messaging().sendEach(part.map(x => x.m));
      r.responses.forEach((x, j) => { if (!x.success && GONE.test(x.error?.code || "")) gone.add(part[j].h); });
    }
    const upd = { alarms: left, due: left[0]?.at ?? null };
    gone.forEach(h => { upd[`tokens.${h}`] = admin.firestore.FieldValue.delete(); });
    await doc.ref.update(upd, { lastUpdateTime: doc.updateTime }).catch(() => {}); // 그사이 선생님이 일정을 고쳤으면 안 덮음
  }));
});
