import { Title } from "@solidjs/meta";
import { A } from "@solidjs/router";
import { HttpStatusCode } from "@solidjs/start";

export default function NotFound() {
  return (
    <main class="portal">
      <Title>Not Found · FreeCLI</Title>
      <HttpStatusCode code={404} />
      <h1>Page Not Found</h1>
      <p class="portal-lede">
        The requested page does not exist. Try <A href="/">Home</A>,{" "}
        <A href="/certify">Certification</A>, <A href="/projects">Projects</A>, or{" "}
        <a href="/news/">News</a>.
      </p>
    </main>
  );
}
