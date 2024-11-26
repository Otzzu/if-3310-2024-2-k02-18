import { ApiClient } from "@/api";

export const client = new ApiClient({
  WITH_CREDENTIALS: true,
  BASE: "http://localhost:3000",
  CREDENTIALS: "include"
});
