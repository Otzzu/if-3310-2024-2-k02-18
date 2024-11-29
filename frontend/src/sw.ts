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
    console.log("mess", message);
    e.waitUntil(
      self.registration.showNotification(message.title, {
        icon: "/favicon.svg",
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
  // console.log("url", url, e.notification);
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
