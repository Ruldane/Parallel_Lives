/** The same story format and the same checks, driven from the person's own terminal. */
export function FromTerminal() {
  return (
    <section className="terminal">
      <h2>Écrire depuis votre terminal</h2>
      <p className="lead">
        Le serveur MCP donne les mêmes outils à Claude Code et à Codex. Votre session écrit, Parallel Lives
        contrôle.
      </p>
      <dl>
        <dt>Claude Code</dt>
        <dd>
          <code>claude mcp add --transport http parallel-lives http://127.0.0.1:4372/mcp</code>
        </dd>
        <dt>Codex</dt>
        <dd>
          <code>codex mcp add parallel-lives --url http://127.0.0.1:4372/mcp</code>
        </dd>
      </dl>
    </section>
  );
}
