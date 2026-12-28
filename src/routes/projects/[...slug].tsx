import { Title } from "@solidjs/meta";
import { A, createAsync, query, useParams } from "@solidjs/router";
import { createSignal, For, Show } from "solid-js";
import { getProject } from "~/lib/registry-store";

const getProjectBySlug = query(async (slug: string) => {
  "use server";
  return await getProject(slug);
}, "certified-project");

export default function ProjectDetail() {
  const params = useParams();
  const project = createAsync(() => getProjectBySlug(params.slug || ""));
  const [newRepoUrl, setNewRepoUrl] = createSignal("");
  const [transferMsg, setTransferMsg] = createSignal<string | null>(null);

  const handleTransfer = async (e: Event) => {
    e.preventDefault();
    setTransferMsg(null);
    const res = await fetch("/api/projects/transfer", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ currentSlug: params.slug, newRepoUrl: newRepoUrl() }),
    });
    const data = await res.json();
    setTransferMsg(res.ok ? `Moved to ${data.reportUrl}` : data.error || "Transfer failed.");
  };

  return (
    <main class="portal">
      <Title>{project()?.displayName ?? "Project"} · FreeCLI</Title>
      <Show
        when={project()}
        fallback={
          <div class="card">
            <h1>Project not found</h1>
            <p class="muted">
              No conformance record exists for <code>{params.slug}</code>.
            </p>
            <A href="/submit">Submit it now &rarr;</A>
          </div>
        }
      >
        {(p) => {
          const latest = () => p().submissions[0];
          const badgeUrl = () => `/api/badge/${p().slug}.svg`;
          return (
            <>
              <header>
                <div class="row-gap">
                  <span class={`badge ${latest()?.report.highestTier ?? ""}`}>
                    {latest()?.report.badgeLabel ?? "Unverified"}
                  </span>
                  <Show when={latest()?.quarantined}>
                    <span class="badge err">QUARANTINED</span>
                  </Show>
                  <span class="muted">{latest()?.version}</span>
                </div>
                <h1 style={{ "margin-top": "0.5rem" }}>{p().displayName}</h1>
                <p class="muted">
                  Repository: <a href={p().repoUrl}>{p().repoUrl}</a>
                </p>
                <img src={badgeUrl()} alt={`FreeCLI badge for ${p().displayName}`} />
                <pre>{`![FreeCLI](https://freecli.org${badgeUrl()})`}</pre>
              </header>

              <Show when={latest()}>
                {(sub) => (
                  <>
                    <section class="card" style={{ "margin-top": "1.5rem" }}>
                      <h2>Spec Compatibility &amp; Derived Shell Matrix</h2>
                      <p class="muted">
                        Security review: <code>{sub().securityReview.provider}</code> /{" "}
                        <code>{sub().securityReview.verdict}</code> ({sub().securityReview.status})
                      </p>
                      <For each={sub().report.specs}>
                        {(sp) => (
                          <div style={{ "margin-top": "1.25rem" }}>
                            <h3>
                              {sp.title} {sp.version}{" "}
                              <span class={`badge ${sp.passed ? sp.spec : "warn"}`}>
                                {sp.passed ? "PASS" : "NOT MET"}
                              </span>
                            </h3>
                            <table>
                              <thead>
                                <tr>
                                  <th>Shell / Terminal</th>
                                  <th>Status</th>
                                  <th>Notes</th>
                                </tr>
                              </thead>
                              <tbody>
                                <For each={sp.derivedShells}>
                                  {(row) => (
                                    <tr>
                                      <td>{row.target}</td>
                                      <td>{row.status}</td>
                                      <td class="muted">{row.notes}</td>
                                    </tr>
                                  )}
                                </For>
                              </tbody>
                            </table>
                          </div>
                        )}
                      </For>
                    </section>

                    <section class="card" style={{ "margin-top": "1.5rem" }}>
                      <h2>Recorded Version History</h2>
                      <table>
                        <thead>
                          <tr>
                            <th>Version</th>
                            <th>Tier</th>
                            <th>Source</th>
                            <th>Date</th>
                          </tr>
                        </thead>
                        <tbody>
                          <For each={p().submissions}>
                            {(entry) => (
                              <tr>
                                <td>
                                  <code>{entry.version}</code>
                                </td>
                                <td>{entry.report.badgeLabel}</td>
                                <td>{entry.source}</td>
                                <td class="muted">{entry.submittedAt.slice(0, 10)}</td>
                              </tr>
                            )}
                          </For>
                        </tbody>
                      </table>
                    </section>
                  </>
                )}
              </Show>

              <section class="card" style={{ "margin-top": "1.5rem" }}>
                <h2>Move / Transfer Repository Path</h2>
                <p class="muted">
                  Requires signing in with a <strong>DevCentr Account</strong>{" "}
                  (<code>DEVCENTR_AUTH_*</code>).
                </p>
                <form onSubmit={handleTransfer}>
                  <label for="newRepoUrl">New Repository URL</label>
                  <input
                    id="newRepoUrl"
                    type="url"
                    required
                    placeholder="https://github.com/NewOrg/new-repo"
                    value={newRepoUrl()}
                    onInput={(e) => setNewRepoUrl(e.currentTarget.value)}
                  />
                  <button type="submit">Update Path (DevCentr Auth)</button>
                </form>
                <Show when={transferMsg()}>
                  <p class="muted" style={{ "margin-top": "0.75rem" }}>
                    {transferMsg()}
                  </p>
                </Show>
              </section>
            </>
          );
        }}
      </Show>
    </main>
  );
}
