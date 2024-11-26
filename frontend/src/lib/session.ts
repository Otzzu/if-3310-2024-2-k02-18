import { SelfBodyRes } from "@/api";

export async function setUser(user?: SelfBodyRes["body"] | null) {
  if (user === undefined) {
    localStorage.removeItem("user");
  } else if (user === null) {
    localStorage.setItem("user", "null");
  } else {
    localStorage.setItem("user", JSON.stringify(user));
  }
}
