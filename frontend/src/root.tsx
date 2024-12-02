import { useEffect } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import { registerSW } from "virtual:pwa-register";
import stylesheet from "./index.css?url";
import stylesheetTextEditor from "./TextEditor.css?url";
import { Route } from "./+types/root";
import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { client, queryClient } from "./lib/client";
import { useAuth } from "./hooks/useAuth";
import { setupNotification } from "./lib/push";

export const links: Route.LinksFunction = () => [
  { rel: "stylesheet", href: stylesheet },
  { rel: "stylesheet", href: stylesheetTextEditor },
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
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />

        <Meta />
        <Links />
      </head>
      <body id="root" suppressHydrationWarning>
        <QueryClientProvider client={queryClient}>
          {children}
        </QueryClientProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const { setUser } = useAuth();
  const query = useQuery({
    queryKey: ["self"],
    queryFn: client.users.self.bind(client.users),
    retry: false,
    staleTime: 1 * 60 * 60,
  });

  useEffect(() => {
    if (query.data?.body) {
      setUser(query.data.body);
      setupNotification().then((a) => console.log(a));
    }

    if (query.isError) {
      console.log("err");
      setUser(null);
    }
  }, [query.data?.body, query.isError]);

  if (query.isLoading) {
    return <></>;
  }

  return <Outlet />;
}
