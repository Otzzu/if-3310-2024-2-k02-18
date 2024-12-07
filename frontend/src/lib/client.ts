import { QueryClient } from "@tanstack/react-query";
import { ApiClient } from "@/api";

export const client = new ApiClient({
  WITH_CREDENTIALS: true,
  BASE: import.meta.env.VITE_BASE_BE_URL ||"http://localhost:3000",
  CREDENTIALS: "include",
});

export const queryClient = new QueryClient();
