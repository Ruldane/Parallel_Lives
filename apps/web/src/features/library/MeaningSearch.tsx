import { useMutation } from "@tanstack/react-query";
import { api } from "../../api/client";
import { explain } from "../../api/messages";
import { storyById } from "../../domain/catalog";
import { Button } from "../../ui/Button";

/** Optional search by meaning. The local model reads the query and the 50 public summaries only. */
export function MeaningSearch({ query, onOpen }: { query: string; onOpen: (id: number) => void }) {
  const search = useMutation({ mutationFn: () => api.discover(query) });
  return (
    <div className="meaning">
      <Button look="link" busy={search.isPending} onClick={() => search.mutate()}>
        Chercher aussi par le sens
      </Button>
      {search.error && <p role="alert">{explain(search.error)}</p>}
      {search.data && (
        <p role="status">
          Les plus proches :{" "}
          {search.data.map(({ id }) => (
            <Button key={id} look="link" onClick={() => onOpen(id)}>
              {storyById(id).title}
            </Button>
          ))}
        </p>
      )}
    </div>
  );
}
