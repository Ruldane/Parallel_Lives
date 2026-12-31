import { COLLECTIONS } from "../../domain/catalog";

type Props = {
  query: string;
  onQuery: (query: string) => void;
  collection: number | null;
  onCollection: (collection: number | null) => void;
  place: number;
  onPlace: (place: number) => void;
  count: number;
};

function sayCount(count: number): string {
  if (count === 0) return "Aucune histoire";
  return count === 1 ? "1 histoire" : `${count} histoires`;
}

export function Filters({ query, onQuery, collection, onCollection, place, onPlace, count }: Props) {
  return (
    <div className="filters">
      <label>
        <span>Chercher un titre ou un détail</span>
        <input type="search" value={query} onChange={(event) => onQuery(event.target.value)} />
      </label>
      <label>
        <span>Collection</span>
        <select
          value={collection ?? ""}
          onChange={(event) => onCollection(event.target.value === "" ? null : Number(event.target.value))}
        >
          <option value="">Toutes</option>
          {COLLECTIONS.map((name, index) => (
            <option key={name} value={index}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <label className="walk">
        <span>Passer devant le mur</span>
        <input
          type="range"
          min={0}
          max={100}
          value={place}
          aria-valuetext={place < 40 ? "À gauche" : place > 60 ? "À droite" : "Au milieu"}
          onChange={(event) => onPlace(Number(event.target.value))}
        />
      </label>
      <p role="status">{sayCount(count)}</p>
    </div>
  );
}
