// 교사일지 휴대폰 알림 (홈 화면 앱): 일지를 닫아 둬도 알람 시간에 서버(Apps Script → Firebase 메시징)가 보낸 알림을 띄움
self.addEventListener("push", e => {
  let d = {}; try { d = e.data.json(); } catch (er) {}
  const m = d.data || d.notification || d;
  e.waitUntil(local(m.tag).then(x => self.registration.showNotification(x?.title || m.title || "교사일지", { body: x?.body || m.body || "교사일지를 열어 확인해요", icon: "icon-j-192.png?v=3", badge: "icon-j-192.png?v=3", tag: m.tag || undefined, silent: m.silent === "1", data: { url: m.url || "journal.html" } })));
});
// 일정 이름은 서버에 안 올리고 이 기기에만 (journal.html pushSched가 IndexedDB jpush에 씀)
const local = tag => new Promise(ok => { if (!tag) return ok(null); try { const o = indexedDB.open("jpush", 1); o.onupgradeneeded = () => o.result.createObjectStore("m"); o.onerror = () => ok(null);
  o.onsuccess = () => { try { const q = o.result.transaction("m").objectStore("m").get("all"); q.onsuccess = () => { o.result.close(); ok(q.result?.[tag] || null); }; q.onerror = () => ok(null); } catch (er) { ok(null); } }; } catch (er) { ok(null); } });
self.addEventListener("notificationclick", e => { // 누르면 열려 있는 일지로, 없으면 새로 염
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(L => { const c = L.find(x => x.url.includes("journal.html")); return c ? c.focus() : clients.openWindow(e.notification.data?.url || "journal.html"); }));
});
