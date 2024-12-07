import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { formatInTimeZone } from "date-fns-tz";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTime(isoString: string) {
  const date = new Date(isoString);
  const timeZone = "Asia/Jakarta";

  return formatInTimeZone(date, timeZone, "h:mm a");
}

export function formatDateTime(dateString: string) {
  const timeZone = "Asia/Jakarta";
  const date = new Date(dateString);
  return formatInTimeZone(date, timeZone, "MMM dd, yyyy hh:mm a");
}
