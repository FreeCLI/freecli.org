// @refresh reload
import { createHandler, StartServer } from "@solidjs/start/server";

const themeInitScript = `(function(){var s=null;try{s=localStorage.getItem("freecli-theme")}catch(e){}var dark=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.setAttribute("data-theme",dark?"dark":"light");})();`;

export default createHandler(() => (
  <StartServer
    document={({ assets, children, scripts }) => (
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <script innerHTML={themeInitScript} />
          <link rel="icon" href="/assets/logo-mark-plate.svg" type="image/svg+xml" />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />
          <link
            href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;700&family=IBM+Plex+Sans:wght@400;600;700&display=swap"
            rel="stylesheet"
          />
          <link rel="stylesheet" href="/assets/site.css?v=themed-svg-1" />
          <link rel="alternate" type="application/rss+xml" title="FreeCLI News" href="/news/feed.xml" />
          {assets}
        </head>
        <body>
          <div id="app">{children}</div>
          {scripts}
          <script src="/assets/theme.js?v=3a337e3" defer />
        </body>
      </html>
    )}
  />
));
