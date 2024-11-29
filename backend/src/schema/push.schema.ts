import { z } from "zod";

export const PushSubscriptionSchema = z
  .object({
    endpoint: z.string().url(),
    keys: z.object({
      p256dh: z.string(),
      auth: z.string(),
    }),
  })
  .openapi("PushSubscriptionBodyReq");

export const PushLogoutSchema = z
  .object({
    endpoint: z.string().url(),
  })
  .openapi("PushLogoutBodyRe");
