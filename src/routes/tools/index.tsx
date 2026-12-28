import { Meta, Title } from "@solidjs/meta";
import { A } from "@solidjs/router";
import { For } from "solid-js";
import { FLAGSHIP_PRODUCTS, TOOL_PRODUCTS } from "~/lib/products";

export default function ToolsIndexPage() {
  return (
    <main class="home-shell">
      <Title>Tools &amp; Products · FreeCLI</Title>
      <Meta
        name="description"
        content="All FreeCLI flagship products, specifications, libraries, and companion CLI utilities."
      />

      <div class="grid-frame">
        <div class="breadcrumb">
          <A href="/">FreeCLI</A>
          <span>/</span>
          <span>Tools &amp; Products</span>
        </div>

        <section class="grid-band product-hero band-dotted-bg">
          <p class="eyebrow hue-amber">FreeCLI Catalog</p>
          <h1>Products, Libraries &amp; Tooling</h1>
          <p class="hero-lede" style={{ "max-width": "46rem" }}>
            Explore every internal FreeCLI project—from flagship tools like{" "}
            <A href="/plush">Plush Shell</A> and <A href="/prohelp">ProHelp</A> to architecture
            specs, host frameworks, and cross-shell utilities.
          </p>
        </section>

        {/* Flagships */}
        <section class="grid-band">
          <div class="band-header">
            <p class="eyebrow hue-violet">01 / Flagships</p>
            <h2>Core platforms</h2>
          </div>
          <div class="grid-cols-2">
            <For each={FLAGSHIP_PRODUCTS}>
              {(item) => (
                <div class="split-cell">
                  <div>
                    <div class="spec-detail-meta" style={{ "margin-bottom": "0.65rem" }}>
                      <span class={`tier-tag hue-${item.hue}`}>
                        {item.category} · {item.version}
                      </span>
                    </div>
                    <h3>{item.name}</h3>
                    <p>{item.summary}</p>
                  </div>
                  <div class="showcase-links">
                    <A href={item.href}>Open product page &rarr;</A>
                    <a href={item.repoUrl}>GitHub &rarr;</a>
                    <A href={item.certPath}>Certification &rarr;</A>
                  </div>
                </div>
              )}
            </For>
          </div>
        </section>

        {/* Companion Tools */}
        <section class="grid-band">
          <div class="band-header">
            <p class="eyebrow hue-cyan">02 / Companion Projects</p>
            <h2>Specifications, frameworks, and utilities</h2>
          </div>
          <div class="tools-grid">
            <For each={TOOL_PRODUCTS}>
              {(tool) => (
                <div class="tool-cell">
                  <div class="tool-head" style={{ "justify-content": "space-between", width: "100%" }}>
                    <span class="tool-title">
                      <A href={`/tools/${tool.slug}`}>{tool.name}</A>
                    </span>
                    <span
                      class={`hue-${tool.hue}`}
                      style={{
                        "font-family": '"IBM Plex Mono", monospace',
                        "font-size": "0.68rem",
                        "font-weight": "600",
                      }}
                    >
                      {tool.category}
                    </span>
                  </div>
                  <p>{tool.tagline}</p>
                  <div class="showcase-links" style={{ "margin-top": "auto", "padding-top": "0.5rem" }}>
                    <A href={`/tools/${tool.slug}`}>Details &rarr;</A>
                  </div>
                </div>
              )}
            </For>
          </div>
        </section>
      </div>
    </main>
  );
}
