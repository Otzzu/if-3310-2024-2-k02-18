declare let self: ServiceWorkerGlobalScope;

self.addEventListener("push", (e) => {
  if (
    typeof Notification === "undefined" ||
    Notification.permission !== "granted" ||
    !e.data
  ) {
    return;
  }

  let isOk = true;

  fetch(
    `${
      import.meta.env.VITE_BASE_BE_URL || "http://localhost:3000"
    }/api/user/self`,
    {
      credentials: "include",
      method: "GET",
    }
  )
    .then((res) => {
      if (!res.ok) {
        isOk = false;
      }
    })
    .catch((err) => {
      // console.log("errsw", err);
      isOk = false;
    });

  if (!isOk) {
    return;
  }
  try {
    const message = e.data.json();

    // console.log("mess", message);
    e.waitUntil(
      self.clients.matchAll({ includeUncontrolled: true }).then((clients) => {
        // console.log("c", clients[0]);
        const isTabFocused = clients.some((client) => {
          const clientUrl = new URL(client.url);

          const clientPath = clientUrl.pathname;
          // console.log("path ", clientPath);
          return (
            (client as Client & { visibilityState: string }).visibilityState ===
              "visible" && clientPath === message.options.data.url
          );
        });

        if (isTabFocused) {
          return;
        }

        return self.registration.showNotification(message.title, {
          icon: "/favicon.svg",
          ...message.options,
        });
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
