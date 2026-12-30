import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { api, type StoryPageData } from "../../api/client";
import { explain } from "../../api/messages";
import { go, privateLink } from "../../app/router";
import { HIDDEN, usePlaceSeam } from "../../app/seam";
import { useStudio } from "../../app/studio-state";
import { Cover } from "../../art/Cover";
import { card } from "../../domain/render";
import { SIDES } from "../../domain/types";
import { Button } from "../../ui/Button";
import { CopyLink } from "../../ui/CopyLink";
import "./agent.css";
import { Progress } from "./Progress";

function Finished({ page, storyKey }: { page: StoryPageData; storyKey: string }) {
  const { adopt } = useStudio();
  const { story, personal } = page;
  if (!story) return null;
  const open = (path: string) => {
    adopt(story, storyKey, personal);
    go(path);
  };
  return (
    <div className="finished">
      <div className="covers">
        {SIDES.map((side) => (
          <Cover key={side} story={card(story)} side={side} name={side === "A" ? personal.a : personal.b} />
        ))}
      </div>
      <div>
        <p className="lead">{story.event}</p>
        <div className="actions">
          <Button look="strong" onClick={() => open("apercu")}>
            Lire les deux livres
          </Button>
          <Button onClick={() => open("")}>En faire un cadeau</Button>
        </div>
      </div>
    </div>
  );
}

function RemoveStory({ storyKey }: { storyKey: string }) {
  const [asking, setAsking] = useState(false);
  const remove = useMutation({ mutationFn: () => api.deleteStory(storyKey), onSuccess: () => go("ecrire") });
  if (!asking)
    return (
      <Button look="link" onClick={() => setAsking(true)}>
        Supprimer cette histoire
      </Button>
    );
  return (
    <div className="actions">
      <Button look="danger" busy={remove.isPending} onClick={() => remove.mutate()}>
        Supprimer définitivement
      </Button>
      <Button onClick={() => setAsking(false)}>Garder l’histoire</Button>
    </div>
  );
}

function active(page: StoryPageData | undefined): boolean {
  return page?.job?.status === "queued" || page?.job?.status === "running";
}

function title(page: StoryPageData): string {
  if (page.story) return page.story.title;
  if (active(page)) return "Les deux livres s’écrivent";
  return page.job ? "L’écriture s’est arrêtée" : "Histoire en cours d’écriture";
}

export function StoryPage({ storyKey }: { storyKey: string }) {
  usePlaceSeam(HIDDEN);
  const queries = useQueryClient();
  const page = useQuery({
    queryKey: ["story", storyKey],
    queryFn: () => api.story(storyKey),
    refetchInterval: ({ state }) => (active(state.data) ? 1500 : false),
  });
  const relaunch = useMutation({
    mutationFn: () => api.relaunch(storyKey),
    onSuccess: (next) => queries.setQueryData(["story", storyKey], next),
  });
  if (page.error) return <p className="sheet alert">{explain(page.error)}</p>;
  if (!page.data) return <p className="sheet">Ouverture de l’histoire</p>;
  return (
    <div className="sheet">
      <h1 className="big">{title(page.data)}</h1>
      <Finished page={page.data} storyKey={storyKey} />
      {page.data.job && (
        <Progress job={page.data.job} onRelaunch={() => relaunch.mutate()} busy={relaunch.isPending} />
      )}
      {relaunch.error && <p className="alert">{explain(relaunch.error)}</p>}
      <CopyLink label="Le lien privé de cette histoire" link={privateLink("histoire", storyKey)} />
      {!active(page.data) && <RemoveStory storyKey={storyKey} />}
    </div>
  );
}
