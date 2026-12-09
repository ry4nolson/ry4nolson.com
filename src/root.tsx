import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteError,
} from "react-router";
import { Header } from "~/components/Header";
import { Footer } from "~/components/Footer";
import "~/index.css";

export function links() {
  return [
    { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
    { rel: "alternate", type: "application/rss+xml", title: "Ryan Olson's blog", href: "/rss.xml" },
    { rel: "preconnect", href: "https://fonts.googleapis.com" },
    { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
    {
      rel: "stylesheet",
      href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Space+Mono:wght@400;700&display=swap",
    },
  ];
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#fff4ea" />
        <Meta />
        <Links />
      </head>
      <body className="flex min-h-full flex-col antialiased">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  const is404 = isRouteErrorResponse(error) && error.status === 404;

  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-10">
          <p className="kicker text-o-dark">{is404 ? "404" : "error"}</p>
          <h1 className="wall mt-4 text-7xl sm:text-[120px]">
            {is404 ? (
              <>
                nothing on <span className="text-o">this shelf.</span>
              </>
            ) : (
              <>
                well, that <span className="text-o">broke.</span>
              </>
            )}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink/75">
            {is404 ? "Either you typed it wrong or I moved it. Probably me." : "Something went sideways on my end. Try again in a sec."}
          </p>
          <Link to="/" className="btn mt-10">
            back to everything
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
