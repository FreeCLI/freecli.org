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
                  <A href="/plush">Plush</A>
                  <A href="/prohelp">ProHelp</A>
                  <A href="/tools">Tools</A>
                  <div class="nav-dropdown">
                    <A class="nav-dropdown-trigger" href="/specs">
                      CLI Specs
                      <span class="nav-caret" aria-hidden="true">▾</span>
                    </A>
                    <div class="nav-dropdown-menu" role="menu">
                      <A href="/specs" role="menuitem">
                        CLI Specifications
                        <span class="nav-item-sub">Overview &amp; compliance options</span>
                      </A>
                      <A href="/specs#basic" role="menuitem">
                        FreeCLI Basic
                        <span class="nav-item-sub">FC-B · portable subset</span>
                      </A>
                      <A href="/specs#extended" role="menuitem">
                        FreeCLI Extended
                        <span class="nav-item-sub">FC-E · superset of Basic</span>
                      </A>
                      <A href="/specs#frontier" role="menuitem">
                        FreeCLI Frontier
                        <span class="nav-item-sub">FC-F · superset of Extended</span>
                      </A>
                      <div class="nav-dropdown-sep" />
                      <A href="/certify" role="menuitem">
                        Get Certified
                        <span class="nav-item-sub">Automated validator &amp; badges</span>
                      </A>
                      <A href="/submit" role="menuitem">
                        Submit a Release
                        <span class="nav-item-sub">Web, OIDC, or webhook</span>
                      </A>
                      <A href="/projects" role="menuitem">
                        Certified Projects
                        <span class="nav-item-sub">Verified directory</span>
                      </A>
                    </div>
                  </div>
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
                    viewBox="0 0 256 256"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z" />
                  </svg>
                  <svg
                    class="icon-moon"
                    viewBox="0 0 256 256"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M240,96a8,8,0,0,1-8,8H216v16a8,8,0,0,1-16,0V104H184a8,8,0,0,1,0-16h16V72a8,8,0,0,1,16,0V88h16A8,8,0,0,1,240,96ZM144,56h8v8a8,8,0,0,0,16,0V56h8a8,8,0,0,0,0-16h-8V32a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16Zm72.77,97a8,8,0,0,1,1.43,8A96,96,0,1,1,95.07,37.8a8,8,0,0,1,10.6,9.06A88.07,88.07,0,0,0,209.14,150.33,8,8,0,0,1,216.77,153Zm-19.39,14.88c-1.79.09-3.59.14-5.38.14A104.11,104.11,0,0,1,88,64c0-1.79,0-3.59.14-5.38A80,80,0,1,0,197.38,167.86Z" />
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
