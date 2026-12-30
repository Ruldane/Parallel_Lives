import { useRoute } from "./router";

const LINKS = [
  { page: "library", href: "#/bibliotheque", label: "Bibliothèque" },
  { page: "write", href: "#/ecrire", label: "Écrire une histoire" },
] as const;

/** An invited reader sees the name of the project and nothing to click by mistake. */
export function Header({ quiet }: { quiet: boolean }) {
  const { page } = useRoute();
  if (quiet) return <header className="header quiet">Parallel Lives</header>;
  const links = LINKS.filter((link) => !__OFFLINE__ || link.page !== "write");
  return (
    <header className="header">
      <a className="wordmark" href="#/">
        Parallel Lives
      </a>
      <nav aria-label="Principal">
        {links.map((link) => (
          <a key={link.page} href={link.href} aria-current={page === link.page ? "page" : undefined}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
