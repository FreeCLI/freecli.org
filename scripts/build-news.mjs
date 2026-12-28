import { readdir, readFile, writeFile, mkdir } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { load } from "@asciidoctor/core"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, "..")
const postsDir = path.join(root, "news", "posts")
const outDir = path.join(root, "news")

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
}

const themeToggle = `<button type="button" class="theme-toggle" data-theme-toggle aria-label="Switch color theme">
      <svg class="icon-sun" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
        <path d="M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z" />
      </svg>
      <svg class="icon-moon" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
        <path d="M240,96a8,8,0,0,1-8,8H216v16a8,8,0,0,1-16,0V104H184a8,8,0,0,1,0-16h16V72a8,8,0,0,1,16,0V88h16A8,8,0,0,1,240,96ZM144,56h8v8a8,8,0,0,0,16,0V56h8a8,8,0,0,0,0-16h-8V32a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16Zm72.77,97a8,8,0,0,1,1.43,8A96,96,0,1,1,95.07,37.8a8,8,0,0,1,10.6,9.06A88.07,88.07,0,0,0,209.14,150.33,8,8,0,0,1,216.77,153Zm-19.39,14.88c-1.79.09-3.59.14-5.38.14A104.11,104.11,0,0,1,88,64c0-1.79,0-3.59.14-5.38A80,80,0,1,0,197.38,167.86Z" />
      </svg>
    </button>`

function layout({ title, description, active, body, rootPrefix = "../" }) {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <script>
      (function () {
        var s = null;
        try { s = localStorage.getItem("freecli-theme"); } catch (e) {}
        var dark = s ? s === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
        document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
      })();
    </script>
    <link rel="icon" href="${rootPrefix}assets/logo-mark-plate.svg" type="image/svg+xml" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;700&family=IBM+Plex+Sans:wght@400;600;700&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="${rootPrefix}assets/site.css?v=themed-svg-1" />
  </head>
  <body>
    <header class="site-header">
      <nav class="topnav" aria-label="Site">
        <a class="brand" href="/">
          <img class="logo-on-light" src="${rootPrefix}assets/logo-mark.svg" width="36" height="21" alt="" />
          <img class="logo-on-dark" src="${rootPrefix}assets/logo-mark-on-dark.svg" width="36" height="21" alt="" />
          <span class="fc-wordmark" aria-label="FreeCLI"><span class="fc-b">{</span><span class="fc-f">F</span><span class="fc-r">r</span><span class="fc-e1">e</span><span class="fc-e2">e</span><span class="fc-c">C</span><span class="fc-l">L</span><span class="fc-i">I</span><span class="fc-b">}</span></span>
        </a>
        <div class="nav-right">
          <div class="links">
            <a href="/plush">Plush</a>
            <a href="/prohelp">ProHelp</a>
            <a href="/tools">Tools</a>
            <div class="nav-dropdown">
              <a class="nav-dropdown-trigger" href="/specs">
                CLI Specs
                <span class="nav-caret" aria-hidden="true">▾</span>
              </a>
              <div class="nav-dropdown-menu" role="menu">
                <a href="/specs" role="menuitem">
                  CLI Specifications
                  <span class="nav-item-sub">Overview &amp; compliance options</span>
                </a>
                <a href="/specs#basic" role="menuitem">
                  FreeCLI Basic
                  <span class="nav-item-sub">FC-B · portable subset</span>
                </a>
                <a href="/specs#extended" role="menuitem">
                  FreeCLI Extended
                  <span class="nav-item-sub">FC-E · superset of Basic</span>
                </a>
                <a href="/specs#frontier" role="menuitem">
                  FreeCLI Frontier
                  <span class="nav-item-sub">FC-F · superset of Extended</span>
                </a>
                <div class="nav-dropdown-sep" />
                <a href="/certify" role="menuitem">
                  Get Certified
                  <span class="nav-item-sub">Automated validator &amp; badges</span>
                </a>
                <a href="/submit" role="menuitem">
                  Submit a Release
                  <span class="nav-item-sub">Web, OIDC, or webhook</span>
                </a>
                <a href="/projects" role="menuitem">
                  Certified Projects
                  <span class="nav-item-sub">Verified directory</span>
                </a>
              </div>
            </div>
            <a href="${rootPrefix}news/"${active === "news" ? ' aria-current="page"' : ""}>News</a>
            <a href="https://docs.freecli.org/">Docs</a>
            <a href="https://github.com/FreeCLI">GitHub</a>
          </div>
          ${themeToggle}
        </div>
      </nav>
    </header>
    ${body}
    <footer class="site-footer" aria-label="Site footer">
      <div class="footer-inner">
        <div class="footer-brand-row">
          <img class="logo-on-light" src="${rootPrefix}assets/logo-mark.svg" width="28" height="16" alt="" />
          <img class="logo-on-dark" src="${rootPrefix}assets/logo-mark-on-dark.svg" width="28" height="16" alt="" />
          <span class="footer-wordmark">FreeCLI</span>
        </div>
        <div>
          <p class="footer-related-label">Related projects</p>
          <p class="footer-related-links">
            <a href="https://devcentr.org">DevCentr</a>
            ·
            <a href="https://hci-nerdz.github.io/">HCI Nerdz</a>
            ·
            <a href="https://dlang-supplemental.github.io/">dlang-supplemental</a>
          </p>
        </div>
      </div>
    </footer>
    <script src="${rootPrefix}assets/theme.js?v=3a337e3" defer></script>
    <script src="${rootPrefix}assets/themed-svg.js?v=1" type="module"></script>
  </body>
</html>
`
}

async function parsePost(filePath, source) {
  const doc = await load(source, {
    safe: "safe",
    attributes: {
      showtitle: false,
      "sectanchors": true,
    },
  })
  const base = path.basename(filePath, ".adoc")
  const dateMatch = base.match(/^(\d{4}-\d{2}-\d{2})-(.+)$/)
  const date = doc.getAttribute("revdate") || (dateMatch ? dateMatch[1] : "")
  const slug = dateMatch ? dateMatch[2] : base
  const title = doc.getTitle() || slug
  const summary = doc.getAttribute("description") || doc.getAttribute("summary") || ""
  const html = await doc.convert()
  return { date, slug, title, summary, html, filePath }
}

function formatDate(iso) {
  if (!iso) return ""
  const d = new Date(`${iso}T00:00:00Z`)
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  })
}

async function main() {
  await mkdir(outDir, { recursive: true })
  const files = (await readdir(postsDir))
    .filter((f) => f.endsWith(".adoc"))
    .sort()
    .reverse()

  const posts = []
  for (const file of files) {
    const filePath = path.join(postsDir, file)
    const source = await readFile(filePath, "utf8")
    posts.push(await parsePost(filePath, source))
  }

  posts.sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.slug).localeCompare(String(a.slug)))

  for (const post of posts) {
    const body = `
    <main class="page article">
      <a class="back" href="./">← News</a>
      <header>
        <time datetime="${escapeHtml(post.date)}">${escapeHtml(formatDate(post.date))}</time>
        <h1>${escapeHtml(post.title)}</h1>
        ${post.summary ? `<p class="summary">${escapeHtml(post.summary)}</p>` : ""}
      </header>
      <div class="body">
        ${post.html}
      </div>
    </main>`
    const page = layout({
      title: `${post.title} · FreeCLI`,
      description: post.summary || post.title,
      active: "news",
      body,
      rootPrefix: "../",
    })
    await writeFile(path.join(outDir, `${post.slug}.html`), page, "utf8")
  }

  const feedItems = posts
    .map(
      (post) => `
        <li>
          <time datetime="${escapeHtml(post.date)}">${escapeHtml(formatDate(post.date))}</time>
          <a class="title" href="./${escapeHtml(post.slug)}.html">${escapeHtml(post.title)}</a>
          ${post.summary ? `<p>${escapeHtml(post.summary)}</p>` : ""}
        </li>`,
    )
    .join("\n")

  const indexBody = `
    <main class="page">
      <h1>News</h1>
      <p class="lede">
        Updates on CLI standards, companion tools, and shell architecture.
      </p>
      <ol class="feed">
        ${feedItems}
      </ol>
    </main>`

  await writeFile(
    path.join(outDir, "index.html"),
    layout({
      title: "News · FreeCLI",
      description: "FreeCLI news and blog posts.",
      active: "news",
      body: indexBody,
      rootPrefix: "../",
    }),
    "utf8",
  )

  // RSS
  const rssItems = posts
    .map((post) => {
      const link = `https://freecli.org/news/${post.slug}.html`
      return `    <item>
      <title>${escapeHtml(post.title)}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <pubDate>${new Date(`${post.date}T12:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeHtml(post.summary || post.title)}</description>
    </item>`
    })
    .join("\n")

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>FreeCLI News</title>
    <link>https://freecli.org/news/</link>
    <description>Standards, tooling, and the evolution of FreeCLI.</description>
${rssItems}
  </channel>
</rss>
`
  await writeFile(path.join(outDir, "feed.xml"), rss, "utf8")

  const siteOrigin = "https://freecli.org"
  const toolSlugs = [
    "shell-architecture",
    "shell-framework",
    "open-terminal",
    "about",
    "info",
    "nu-require",
    "nu-emit",
    "project-map",
    "config-lifecycle",
    "terminal-gui-prompts",
  ]
  const sitemapUrls = [
    `${siteOrigin}/`,
    `${siteOrigin}/plush`,
    `${siteOrigin}/prohelp`,
    `${siteOrigin}/specs`,
    `${siteOrigin}/tools`,
    ...toolSlugs.map((slug) => `${siteOrigin}/tools/${slug}`),
    `${siteOrigin}/certify`,
    `${siteOrigin}/submit`,
    `${siteOrigin}/projects`,
    `${siteOrigin}/news/`,
    ...posts.map((post) => `${siteOrigin}/news/${post.slug}.html`),
  ]
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map((loc) => `  <url>\n    <loc>${loc}</loc>\n  </url>`).join("\n")}
</urlset>
`
  await writeFile(path.join(root, "sitemap.xml"), sitemap, "utf8")
  await writeFile(
    path.join(root, "robots.txt"),
    `User-agent: *\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n`,
    "utf8",
  )

  console.log(`Built ${posts.length} news post(s) → news/`)
  console.log(`Wrote robots.txt + sitemap.xml (${sitemapUrls.length} URLs)`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
