import { useDeferredValue, useMemo, useState } from "react";
import { go } from "../../app/router";
import { HIDDEN, usePlaceSeam } from "../../app/seam";
import { useStudio } from "../../app/studio-state";
import { COLLECTIONS, isComplete, STORIES } from "../../domain/catalog";
import { fold } from "../../domain/text";
import type { Story } from "../../domain/types";
import { MeaningSearch } from "./MeaningSearch";
import { PairOfSpines } from "./PairOfSpines";
import "./library.css";

function search(query: string, collection: number | null): Story[] {
  const words = fold(query).split(" ").filter(Boolean);
  return STORIES.filter((story) => {
    if (collection !== null && story.collection !== collection) return false;
    const text = fold(`${story.title} ${story.event} ${COLLECTIONS[story.collection]}`);
    return words.every((word) => text.includes(word));
  });
}

const NOVELLAS = new Intl.ListFormat("fr").format(STORIES.filter(isComplete).map((story) => story.title));

/** Pairs of spines on a shelf. A click puts the two books back on the desk. */
export function Library() {
  usePlaceSeam(HIDDEN);
  const { choose, story: chosen, storyKey } = useStudio();
  const [query, setQuery] = useState("");
  const [collection, setCollection] = useState<number | null>(null);
  const deferred = useDeferredValue(query);
  const found = useMemo(() => search(deferred, collection), [deferred, collection]);
  const open = (id: number) => {
    choose(id);
    go("");
  };
  return (
    <div className="library">
      <h1>Chaque moment a deux livres</h1>
      <p className="lead">
        Nouvelles complètes : {NOVELLAS}. Les autres histoires sont des extraits d’une scène, prêts à être
        développés.
      </p>
      <div className="filters">
        <label>
          <span>Chercher un titre ou un détail</span>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <label>
          <span>Collection</span>
          <select
            value={collection ?? ""}
            onChange={(event) => setCollection(event.target.value === "" ? null : Number(event.target.value))}
          >
            <option value="">Toutes</option>
            {COLLECTIONS.map((name, index) => (
              <option key={name} value={index}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <p role="status">
          {found.length === 0
            ? "Aucune histoire"
            : found.length === 1
              ? "1 histoire"
              : `${found.length} histoires`}
        </p>
      </div>
      {!__OFFLINE__ && deferred.trim().length > 1 && (
        <MeaningSearch key={deferred} query={deferred} onOpen={open} />
      )}
      <ul className="shelf">
        {found.map((story) => (
          <PairOfSpines
            key={story.id}
            story={story}
            complete={isComplete(story)}
            current={!storyKey && story.id === chosen.id}
            onOpen={() => story.id && open(story.id)}
          />
        ))}
      </ul>
      {found.length === 0 && (
        <p className="lead">
          Aucun titre ne contient ces mots. Essayez un lieu, un objet ou une seule lettre de moins.
        </p>
      )}
    </div>
  );
}
