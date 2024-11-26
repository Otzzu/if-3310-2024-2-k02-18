import { useEffect } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import { registerSW } from "virtual:pwa-register";
import stylesheet from "./index.css?url";
import { Route } from "./+types/root";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/cient";

export const links: Route.LinksFunction = () => [
  { rel: "stylesheet", href: stylesheet },
];

export function Layout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    registerSW({ immediate: true });
  }, []);
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        {/* <script src="/registerSW.js"></script> */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body id="root" suppressHydrationWarning>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
