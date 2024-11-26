import { useEffect } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import { registerSW } from "virtual:pwa-register";
import stylesheet from "./index.css?url";
import { Route } from "./+types/root";
import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { client, queryClient } from "./lib/client";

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
  const query = useQuery({
    queryKey: ["self"],
    queryFn: client.users.self.bind(client.users),
    enabled: false,
  });
  useEffect(() => {
    query.refetch();
  }, []);

  // useEffect(() => {
  //   console.log(query.isError, query.isSuccess, query.status);

  //   if (query.isSuccess) {
  //     setUser(query.data?.body);
  //   } else {
  //     setUser(undefined);
  //   }
  // }, [query.data]);
  

  return <Outlet />;
}
