declare let self: ServiceWorkerGlobalScope;

self.addEventListener("push", (e) => {
  if (
    typeof Notification === "undefined" ||
    Notification.permission !== "granted" ||
    !e.data
  ) {
    return;
  }
  try {
    const message = e.data.json();
    e.waitUntil(
      self.registration.showNotification(message.title, {
        icon: "/icon-foreground.png",
        badge: "/logo-nobg-256x256.png",
        ...message.options,
      })
    );
  } catch (err) {
    console.error(err);
  }
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const rootUrl = new URL("/", location.href);
  if (e.notification.data && e.notification.data.url) {
    rootUrl.pathname = e.notification.data.url;
  }
  const url = rootUrl.href;
  e.waitUntil(
    self.clients.matchAll().then((clients) => {
      for (const client of clients) {
        if (
          client.url === url &&
          "focus" in client &&
          typeof client.focus === "function"
        ) {
          return client.focus();
        }
      }

      return self.clients.openWindow(url);
    })
  );
});
