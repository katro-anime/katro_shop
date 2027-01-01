importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDdaJPkxRjarswYTtKmVNDzvBud59ZGzXo",
  authDomain: "katro-shop.firebaseapp.com",
  projectId: "katro-shop",
  storageBucket: "katro-shop.firebasestorage.app",
  messagingSenderId: "39247941420",
  appId: "1:39247941420:web:de66d3ce695b518f0ea689"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(payload => {
  const title = payload.notification?.title || payload.data?.title || "KATRO SHOP";
  const options = {
    body: payload.notification?.body || payload.data?.body || "لديك إشعار جديد.",
    icon: "/katro_shop/1.jpg",
    badge: "/katro_shop/1.jpg",
    data: { url: payload.data?.url || "/katro_shop/" }
  };
  self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const target = new URL(event.notification.data?.url || "/katro_shop/", self.location.origin).href;
  event.waitUntil((async () => {
    const windows = await clients.matchAll({type:"window", includeUncontrolled:true});
    for (const client of windows) {
      if (client.url.startsWith(self.location.origin + "/katro_shop/")) {
        await client.focus();
        if ("navigate" in client) await client.navigate(target);
        return;
      }
    }
    await clients.openWindow(target);
  })());
});