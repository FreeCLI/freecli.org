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
          <header class="site-header">
            <nav class="topnav" aria-label="Site">
              <A class="brand" href="/">
                <img class="logo-on-light" src="/assets/logo-mark.svg" width="36" height="21" alt="" />
                <img class="logo-on-dark" src="/assets/logo-mark-on-dark.svg" width="36" height="21" alt="" />
                <span class="fc-wordmark" aria-label="FreeCLI">
                  <span class="fc-b">{"{"}</span>
                  <span class="fc-f">F</span>
                  <span class="fc-r">r</span>
                  <span class="fc-e1">e</span>
                  <span class="fc-e2">e</span>
                  <span class="fc-c">C</span>
                  <span class="fc-l">L</span>
                  <span class="fc-i">I</span>
                  <span class="fc-b">{"}"}</span>
                </span>
              </A>
              <div class="nav-right">
                <div class="links">
                  <A href="/certify">Get Certified</A>
                  <A href="/submit">Submit</A>
                  <A href="/projects">Projects</A>
                  <a href="/news/">News</a>
                  <a href="https://docs.freecli.org/">Docs</a>
                  <a href="https://github.com/FreeCLI">GitHub</a>
                </div>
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
              </div>
            </nav>
          </header>

          <Suspense>{props.children}</Suspense>

          <footer class="site-footer" aria-label="Site footer">
            <div class="footer-inner">
              <div class="footer-brand-row">
                <img class="logo-on-light" src="/assets/logo-mark.svg" width="28" height="16" alt="" />
                <img class="logo-on-dark" src="/assets/logo-mark-on-dark.svg" width="28" height="16" alt="" />
                <span class="footer-wordmark">FreeCLI</span>
              </div>
              <div>
                <p class="footer-related-label">Related projects</p>
                <p class="footer-related-links">
                  <a href="https://devcentr.org">DevCentr</a>
                  {" · "}
                  <a href="https://hci-nerdz.github.io/">HCI Nerdz</a>
                  {" · "}
                  <a href="https://dlang-supplemental.github.io/">dlang-supplemental</a>
                </p>
              </div>
            </div>
          </footer>
        </MetaProvider>
      )}
    >
      <FileRoutes />
    </Router>
  );
}
