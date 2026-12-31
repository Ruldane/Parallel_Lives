import { useDeferredValue, useMemo, useState } from "react";
import { go } from "../../app/router";
import { HIDDEN, usePlaceSeam } from "../../app/seam";
import { useStudio } from "../../app/studio-state";
import { COLLECTIONS, isComplete, STORIES } from "../../domain/catalog";
import { fold } from "../../domain/text";
import type { Story } from "../../domain/types";
import { Filters } from "./Filters";
import { MeaningSearch } from "./MeaningSearch";
import { PairOnWall } from "./PairOnWall";
import { useWalk } from "./useWalk";
import { OnWall } from "./wall";
import "./library.css";

/** The complete novellas hang first. They are larger, and this order leaves no hole in the wall. */
const HUNG = [...STORIES].sort((one, two) => Number(isComplete(two)) - Number(isComplete(one)));

function search(query: string, collection: number | null): Story[] {
  const words = fold(query).split(" ").filter(Boolean);
  return HUNG.filter((story) => {
    if (collection !== null && story.collection !== collection) return false;
    const text = fold(`${story.title} ${story.event} ${COLLECTIONS[story.collection]}`);
    return words.every((word) => text.includes(word));
  });
}

const NOVELLAS = new Intl.ListFormat("fr").format(STORIES.filter(isComplete).map((story) => story.title));

/** A wall of double pictures, one per story. A click puts the two books on the desk. */
export function Library() {
  usePlaceSeam(HIDDEN);
  const { choose, story: chosen, storyKey } = useStudio();
  const [query, setQuery] = useState("");
  const [collection, setCollection] = useState<number | null>(null);
  const { wall, place, walk } = useWalk();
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
        Passez devant le mur : chaque image en cache une autre. Nouvelles complètes : {NOVELLAS}. Les autres
        histoires sont des extraits d’une scène, prêts à être développés.
      </p>
      <Filters
        query={query}
        onQuery={setQuery}
        collection={collection}
        onCollection={setCollection}
        place={place}
        onPlace={walk}
        count={found.length}
      />
      {!__OFFLINE__ && deferred.trim().length > 1 && (
        <MeaningSearch key={deferred} query={deferred} onOpen={open} />
      )}
      <OnWall value={wall}>
        <ul className="wall">
          {found.map((story) => (
            <PairOnWall
              key={story.id}
              story={story}
              complete={isComplete(story)}
              current={!storyKey && story.id === chosen.id}
              onOpen={() => story.id && open(story.id)}
            />
          ))}
        </ul>
      </OnWall>
      {found.length === 0 && (
        <p className="lead">
          Aucun titre ne contient ces mots. Essayez un lieu, un objet ou une seule lettre de moins.
        </p>
      )}
    </div>
  );
}
