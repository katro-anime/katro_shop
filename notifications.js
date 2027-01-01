(() => {
  if (window.__katroNotificationsLoaded) return;
  window.__katroNotificationsLoaded = true;

  const SUPABASE_URL = "https://uwmrzvsygeoequscpinx.supabase.co";
  const SUPABASE_KEY = "sb_publishable_26b3KZpWkLqltiLTyTSpIg_gTgexDts";
  const FIREBASE_CONFIG = {
    apiKey: "AIzaSyDdaJPkxRjarswYTtKmVNDzvBud59ZGzXo",
    authDomain: "katro-shop.firebaseapp.com",
    projectId: "katro-shop",
    storageBucket: "katro-shop.firebasestorage.app",
    messagingSenderId: "39247941420",
    appId: "1:39247941420:web:de66d3ce695b518f0ea689"
  };
  const FCM_VAPID_KEY = "BEsJ80ew5cQe0pRfQrMUlKfAD2WpyIOQjlk_kHguTY6kH1YfDaEecy7LyEFQQCbXW2MIm8z1sglPYvYfKJqsP4o";

  if (!window.supabase?.createClient) return;
  const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

  const style = document.createElement("style");
  style.textContent = `
    #katro-notify-root{position:fixed;top:82px;right:14px;z-index:8500;direction:rtl;font-family:Cairo,Tahoma,Arial,sans-serif}
    #katro-notify-bell{width:46px;height:46px;border:1px solid #dbeafe;border-radius:15px;background:#fff;color:#168bff;box-shadow:0 4px 16px #17203320;font-size:23px;cursor:pointer;position:relative}
    #katro-notify-count{position:absolute;top:-7px;left:-7px;min-width:19px;height:19px;padding:0 5px;border-radius:20px;background:#ef4444;color:#fff;font:700 11px Arial;display:none;align-items:center;justify-content:center}
    #katro-notify-panel{display:none;position:absolute;top:55px;right:0;width:min(350px,calc(100vw - 28px));max-height:min(480px,75vh);overflow:auto;background:#fff;border:1px solid #e5eaf1;border-radius:16px;box-shadow:0 12px 35px #17203330}
    #katro-notify-panel.open{display:block}
    .katro-n-head{padding:14px;border-bottom:1px solid #edf0f5;display:flex;justify-content:space-between;align-items:center;font-weight:900;color:#172033}
    .katro-n-head button{border:0;background:#edf6ff;color:#168bff;border-radius:8px;padding:7px 9px;font:700 11px Cairo;cursor:pointer}
    .katro-n-push{padding:12px 14px;border-bottom:1px solid #edf0f5;background:#f8fbff}
    .katro-n-push button{width:100%;border:0;border-radius:10px;background:#168bff;color:white;padding:11px;font:800 12px Cairo;cursor:pointer}
    .katro-n-push button:disabled{opacity:.6}
    .katro-n-push small{display:block;color:#64748b;font-size:10px;line-height:1.7;margin-top:7px}
    .katro-n-item{padding:12px 14px;border-bottom:1px solid #f0f2f6;cursor:pointer}
    .katro-n-item.unread{background:#f2f8ff}
    .katro-n-item strong{display:block;font-size:13px;color:#172033;margin-bottom:4px}
    .katro-n-item p{font-size:12px;color:#64748b;line-height:1.7;margin:0}
    .katro-n-item small{display:block;color:#94a3b8;font-size:10px;margin-top:6px}
    .katro-n-empty{padding:25px 12px;text-align:center;color:#94a3b8;font-size:12px}
  `;
  document.head.appendChild(style);

  const root = document.createElement("div");
  root.id = "katro-notify-root";
  root.innerHTML = `
    <button id="katro-notify-bell" type="button" aria-label="الإشعارات">🔔<span id="katro-notify-count">0</span></button>
    <div id="katro-notify-panel">
      <div class="katro-n-head"><span>الإشعارات</span><button id="katro-notify-readall" type="button">تعليم الكل كمقروء</button></div>
      <div class="katro-n-push"><button id="katro-push-enable" type="button">تفعيل إشعارات الهاتف</button><small id="katro-push-help">فعّل الإشعارات لتصلك تنبيهات الطلبات وشحن المحفظة على هذا الجهاز.</small></div>
      <div id="katro-notify-list"><div class="katro-n-empty">جاري التحميل...</div></div>
    </div>`;
  document.body.appendChild(root);

  const bell = root.querySelector("#katro-notify-bell");
  const panel = root.querySelector("#katro-notify-panel");
  const list = root.querySelector("#katro-notify-list");
  const count = root.querySelector("#katro-notify-count");
  const pushButton = root.querySelector("#katro-push-enable");
  const pushHelp = root.querySelector("#katro-push-help");
  let userId = null;
  let channel = null;
  let messaging = null;

  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const formatDate = value => { try { return new Date(value).toLocaleString("ar"); } catch (_) { return ""; } };

  async function loadNotifications() {
    if (!userId) return;
    const { data, error } = await client.from("notifications")
      .select("id,title,message,notification_type,related_id,is_read,created_at")
      .eq("recipient_id", userId).order("created_at", {ascending:false}).limit(30);
    if (error) {
      list.innerHTML = '<div class="katro-n-empty">تعذر تحميل الإشعارات حالياً</div>';
      console.error("KATRO notifications:", error);
      return;
    }
    const rows = data || [];
    const unread = rows.filter(x => !x.is_read).length;
    count.textContent = unread > 99 ? "99+" : String(unread);
    count.style.display = unread ? "flex" : "none";
    if (!rows.length) {
      list.innerHTML = '<div class="katro-n-empty">لا توجد إشعارات حتى الآن</div>';
      return;
    }
    list.innerHTML = rows.map(n => `
      <div class="katro-n-item ${n.is_read ? "" : "unread"}" data-id="${escapeHtml(n.id)}">
        <strong>${escapeHtml(n.title)}</strong><p>${escapeHtml(n.message)}</p>
        <small>${escapeHtml(formatDate(n.created_at))}</small>
      </div>`).join("");
    list.querySelectorAll(".katro-n-item").forEach(item => {
      item.addEventListener("click", async () => {
        const {error: updateError} = await client.from("notifications").update({is_read:true,read_at:new Date().toISOString()})
          .eq("id", item.dataset.id).eq("recipient_id", userId);
        if (!updateError) await loadNotifications();
      });
    });
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = () => reject(new Error("تعذر تحميل مكتبة Firebase"));
      document.head.appendChild(script);
    });
  }

  async function setupFirebaseMessaging() {
    if (!("serviceWorker" in navigator) || !("Notification" in window)) {
      pushButton.disabled = true;
      pushHelp.textContent = "هذا المتصفح لا يدعم إشعارات الويب.";
      return;
    }
    try {
      if (!window.firebase) await loadScript("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
      if (!window.firebase.messaging) await loadScript("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");
      const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(FIREBASE_CONFIG);
      messaging = firebase.messaging(app);
      if (Notification.permission === "granted") {
        pushHelp.textContent = "يمكنك تفعيل أو تحديث اشتراك الإشعارات لهذا الجهاز.";
      } else if (Notification.permission === "denied") {
        pushHelp.textContent = "تم حظر الإشعارات لهذا الموقع. اسمح بها من إعدادات المتصفح أولاً.";
        pushButton.textContent = "الإشعارات محظورة";
      }
    } catch (error) {
      console.error("KATRO Firebase Messaging:", error);
      pushButton.disabled = true;
      pushHelp.textContent = "تعذر تجهيز خدمة الإشعارات. تحقق من اتصال الإنترنت.";
    }
  }

  async function enablePush() {
    if (!userId) {
      pushHelp.textContent = "سجّل الدخول أولاً لتفعيل إشعارات حسابك.";
      return;
    }
    if (!messaging) await setupFirebaseMessaging();
    if (!messaging) return;
    pushButton.disabled = true;
    pushButton.textContent = "جارٍ التفعيل...";
    try {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") throw new Error("لم يتم السماح بالإشعارات. اسمح بها من نافذة المتصفح.");
      const registration = await navigator.serviceWorker.register("/katro_shop/firebase-messaging-sw.js", {scope:"/katro_shop/"});
      await navigator.serviceWorker.ready;
      const token = await messaging.getToken({vapidKey:FCM_VAPID_KEY,serviceWorkerRegistration:registration});
      if (!token) throw new Error("لم يصدر Firebase رمزاً لهذا الجهاز.");
      const {data:existing,error:findError} = await client.from("push_subscriptions").select("id,user_id").eq("fcm_token",token).maybeSingle();
      if (findError) throw findError;
      if (existing && existing.user_id !== userId) {
        const {error:updateError} = await client.from("push_subscriptions").update({user_id:userId,device_name:navigator.userAgent,updated_at:new Date().toISOString()}).eq("id",existing.id);
        if (updateError) throw updateError;
      } else if (existing) {
        const {error:updateError} = await client.from("push_subscriptions").update({device_name:navigator.userAgent,updated_at:new Date().toISOString()}).eq("id",existing.id);
        if (updateError) throw updateError;
      } else {
        const {error:insertError} = await client.from("push_subscriptions").insert({user_id:userId,fcm_token:token,device_name:navigator.userAgent});
        if (insertError) throw insertError;
      }
      pushButton.textContent = "تم تفعيل إشعارات هذا الجهاز ✓";
      pushHelp.textContent = "تم تسجيل هذا الجهاز. سيصل الإشعار الفعلي بعد إكمال إعداد الإرسال الآمن من الخادم.";
    } catch (error) {
      console.error("KATRO push activation:",error);
      pushButton.disabled = false;
      pushButton.textContent = "إعادة محاولة تفعيل الإشعارات";
      pushHelp.textContent = error.message || "تعذر تفعيل الإشعارات.";
    }
  }

  bell.addEventListener("click", async () => {
    panel.classList.toggle("open");
    if (panel.classList.contains("open")) {
      await loadNotifications();
      if (userId) await setupFirebaseMessaging();
    }
  });
  pushButton.addEventListener("click", enablePush);
  root.querySelector("#katro-notify-readall").addEventListener("click", async () => {
    if (!userId) return;
    const {error} = await client.from("notifications").update({is_read:true,read_at:new Date().toISOString()})
      .eq("recipient_id",userId).eq("is_read",false);
    if (!error) await loadNotifications();
  });
  document.addEventListener("click", e => { if (!root.contains(e.target)) panel.classList.remove("open"); });

  async function start() {
    const {data:{session}} = await client.auth.getSession();
    if (!session?.user) { root.remove(); return; }
    userId = session.user.id;
    await loadNotifications();
    channel = client.channel("katro-notifications-" + userId)
      .on("postgres_changes", {event:"INSERT",schema:"public",table:"notifications",filter:"recipient_id=eq."+userId}, () => loadNotifications())
      .subscribe();
  }
  start();
  window.addEventListener("beforeunload", () => { if (channel) client.removeChannel(channel); });
})();