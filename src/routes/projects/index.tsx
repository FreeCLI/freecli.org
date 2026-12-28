import { Title } from "@solidjs/meta";
import { A, createAsync, query } from "@solidjs/router";
import { For, Show } from "solid-js";
import { listProjects } from "~/lib/registry-store";

const getDirectory = query(async () => {
  "use server";
  return await listProjects(false);
}, "certified-directory");

export default function ProjectsDirectory() {
  const projects = createAsync(() => getDirectory());

  return (
    <main class="portal">
      <Title>Certified Projects · FreeCLI</Title>
      <div class="row-gap" style={{ "justify-content": "space-between" }}>
        <h1>Certified Projects</h1>
        <A class="btn" href="/submit">
          Submit Project
        </A>
      </div>
      <p class="portal-lede">
        Public directory of non-quarantined submissions, showing each project&rsquo;s highest
        verified FreeCLI tier.
      </p>

      <Show
        when={projects()?.length}
        fallback={
          <div class="card" style={{ "margin-top": "1.5rem" }}>
            <p class="muted">No projects have been recorded yet.</p>
            <A href="/submit">Submit the first project &rarr;</A>
          </div>
        }
      >
        <div class="tier-grid">
          <For each={projects()}>
            {(p) => {
              const latest = () => p.submissions[0];
              return (
                <article class="card">
                  <div class="row-gap">
                    <span class={`badge ${latest()?.report.highestTier ?? ""}`}>
                      {latest()?.report.badgeLabel ?? "Unverified"}
                    </span>
                    <span class="muted">{latest()?.version}</span>
                  </div>
                  <h2 style={{ "margin-top": "0.6rem", "font-size": "1.1rem" }}>
                    <A href={`/projects/${p.slug}`}>{p.displayName}</A>
                  </h2>
                  <p class="muted">{p.slug}</p>
                </article>
              );
            }}
          </For>
        </div>
      </Show>
    </main>
  );
}
