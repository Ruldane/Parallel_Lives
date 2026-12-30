import { useId, useState } from "react";
import { Button } from "./Button";

/** The software never sends a link. The buyer copies it. */
export function CopyLink({ label, link }: { label: string; link: string }) {
  const id = useId();
  const [said, setSaid] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setSaid("Lien copié.");
    } catch {
      setSaid("La copie est bloquée. Sélectionnez le lien et copiez-le.");
    }
  };
  return (
    <div className="copy">
      <label htmlFor={id}>{label}</label>
      <div className="copy-row">
        <input id={id} readOnly value={link} onFocus={(event) => event.target.select()} />
        <Button onClick={copy}>Copier</Button>
      </div>
      <span role="status">{said}</span>
    </div>
  );
}
