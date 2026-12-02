// 교사일지 휴대폰 알림 (홈 화면 앱): 일지를 닫아 둬도 알람 시간에 서버(Apps Script → Firebase 메시징)가 보낸 알림을 띄움
self.addEventListener("push", e => {
  let d = {}; try { d = e.data.json(); } catch (er) {}
  const m = d.data || d.notification || d;
  e.waitUntil(self.registration.showNotification(m.title || "교사일지", { body: m.body || "", icon: "icon-j-192.png?v=2", badge: "icon-j-192.png?v=2", tag: m.tag || undefined, silent: m.silent === "1", data: { url: m.url || "journal.html" } }));
});
self.addEventListener("notificationclick", e => { // 누르면 열려 있는 일지로, 없으면 새로 염
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(L => { const c = L.find(x => x.url.includes("journal.html")); return c ? c.focus() : clients.openWindow(e.notification.data?.url || "journal.html"); }));
});
