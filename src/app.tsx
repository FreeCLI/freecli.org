import { MetaProvider, Title } from "@solidjs/meta";
import { A, Router } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import { Suspense } from "solid-js";
import "./app.css";

export default function App() {
  return (
    <Router
      root={(props) => (
        <MetaProvider>
          <Title>FreeCLI</Title>
          <button
            type="button"
            class="theme-toggle"
            data-theme-toggle
            aria-label="Switch color theme"
          >
            <svg
              class="icon-sun"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
            </svg>
            <svg
              class="icon-moon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <path d="M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5z" />
            </svg>
          </button>

          <nav class="topnav" aria-label="Site">
            <A class="brand" href="/">
              <img src="/assets/logo-mark-plate.svg" width="32" height="32" alt="" />
              FreeCLI
            </A>
            <div class="links">
              <A href="/certify">Certify</A>
              <A href="/submit">Submit</A>
              <A href="/projects">Projects</A>
              <a href="/news/">News</a>
              <a href="https://docs.freecli.org/">Docs</a>
              <a href="https://github.com/FreeCLI">GitHub</a>
            </div>
          </nav>

          <Suspense>{props.children}</Suspense>

          <footer class="site-footer" aria-label="Site footer">
            <p class="footer-related-label">Related projects</p>
            <p class="footer-related-links">
              <a href="https://devcentr.org">DevCentr</a>
              {" · "}
              <a href="https://hci-nerdz.github.io/">HCI Nerdz</a>
              {" · "}
              <a href="https://dlang-supplemental.github.io/">dlang-supplemental</a>
            </p>
          </footer>
        </MetaProvider>
      )}
    >
      <FileRoutes />
    </Router>
  );
}
