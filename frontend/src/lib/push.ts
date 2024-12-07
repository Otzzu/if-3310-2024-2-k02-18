import { PushSubscriptionBodyReq } from "@/api";
import { client } from "./client";

let _subs: PushSubscriptionBodyReq | null = null;

export async function setupNotification() {
  // console.log("notif", Notification);
  if (typeof Notification !== "undefined") {
    try {
      const permission = await Notification.requestPermission();
      // console.log(permission);
      if (permission === "granted") {
        const registration = await navigator.serviceWorker.ready;
        // console.log(registration, import.meta.env);

        const subscription = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: import.meta.env.VITE_VAPID_KEYS,
        });

        // console.log("push", subscription);
        const json = subscription.toJSON() as PushSubscriptionBodyReq;
        if (
          typeof json.endpoint === "string" &&
          typeof json.keys === "object"
        ) {
          client.push.registerPush({
            requestBody: json,
          });
        }
        _subs = json;
        return _subs;
      }
    } catch (e) {
      // no permission
      return null;
    }
  } else {
    // not supported
    return null;
  }
}
