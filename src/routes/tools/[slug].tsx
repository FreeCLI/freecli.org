import { Meta, Title } from "@solidjs/meta";
import { A, useParams } from "@solidjs/router";
import { HttpStatusCode } from "@solidjs/start";
import { For, Show } from "solid-js";
import { getToolBySlug, TOOL_PRODUCTS } from "~/lib/products";
import { FREECLI_SPECS } from "~/lib/specs";

export default function ToolDetailPage() {
  const params = useParams<{ slug: string }>();
  const tool = () => getToolBySlug(params.slug);

  return (
    <Show
      when={tool()}
      fallback={
        <main class="home-shell">
          <Title>Tool Not Found · FreeCLI</Title>
          <HttpStatusCode code={404} />
          <div class="grid-frame">
            <section class="grid-band product-hero">
              <p class="eyebrow hue-coral">404</p>
              <h1>Tool not found</h1>
              <p class="hero-lede">
                No product page exists for <code>{params.slug}</code>. Browse the{" "}
                <A href="/tools">FreeCLI tools catalog</A> instead.
              </p>
            </section>
          </div>
        </main>
      }
    >
      {(t) => (
        <main class="home-shell">
          <Title>{t().name} · FreeCLI</Title>
          <Meta name="description" content={t().tagline} />

          <div class="grid-frame">
            <div class="breadcrumb">
              <A href="/">FreeCLI</A>
              <span>/</span>
              <A href="/tools">Tools</A>
              <span>/</span>
              <span>{t().name}</span>
            </div>

            <section class="grid-band product-hero band-dotted-bg">
              <div class="spec-detail-meta" style={{ "margin-bottom": "1rem" }}>
                <span class={`tier-tag hue-${t().hue}`}>{t().category}</span>
                <For each={t().relatedSpecs}>
                  {(specId) => (
                    <A class="tier-tag" href={`/specs#${specId}`} style={{ "text-decoration": "none" }}>
                      {FREECLI_SPECS[specId].shortCode}
                    </A>
                  )}
                </For>
              </div>
              <h1>{t().name}</h1>
              <p class="hero-lede" style={{ "max-width": "48rem" }}>
                {t().summary}
              </p>
              <div class="cta">
                <a class="primary" href={t().repoUrl}>
                  View on GitHub
                </a>
                <a class="secondary" href={t().docsUrl}>
                  Documentation
                </a>
                <Show when={t().certPath}>
                  {(cp) => (
                    <A class="secondary" href={cp()}>
                      Certification Record
                    </A>
                  )}
                </Show>
              </div>
            </section>

            <section class="grid-band spec-detail-grid">
              <div class="spec-detail-copy">
                <p class={`eyebrow hue-${t().hue}`}>Why it exists</p>
                <p>{t().problem}</p>
                <h2 style={{ margin: "0.75rem 0 0", "font-size": "1.25rem" }}>Key highlights</h2>
                <ul>
                  <For each={t().highlights}>{(item) => <li>{item}</li>}</For>
                </ul>
              </div>

              <div class="spec-table-wrap">
                <p class="spec-table-title">{t().usageTitle}</p>
                <pre class="code-panel">{t().usageSnippet}</pre>
                <p class="spec-table-title" style={{ "margin-top": "1.5rem" }}>
                  Related Specifications
                </p>
                <div class="strip-cta" style={{ display: "flex", "flex-wrap": "wrap", gap: "0.55rem" }}>
                  <For each={t().relatedSpecs}>
                    {(specId) => (
                      <A class="strip-btn secondary" href={`/specs#${specId}`}>
                        {FREECLI_SPECS[specId].title} {FREECLI_SPECS[specId].version} &rarr;
                      </A>
                    )}
                  </For>
                </div>
              </div>
            </section>

            <section class="grid-band">
              <div class="band-action-strip" style={{ "border-top": "none" }}>
                <span class="muted">Explore all {TOOL_PRODUCTS.length} companion projects.</span>
                <div class="strip-cta">
                  <A class="strip-btn secondary" href="/tools">
                    &larr; All tools
                  </A>
                  <A class="strip-btn primary" href="/specs">
                    CLI Specifications
                  </A>
                </div>
              </div>
            </section>
          </div>
        </main>
      )}
    </Show>
  );
}
