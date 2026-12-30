import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { api } from "../../api/client";
import { explain } from "../../api/messages";
import { Button } from "../../ui/Button";

export function DeleteGift({ token, onDeleted }: { token: string; onDeleted: () => void }) {
  const [asking, setAsking] = useState(false);
  const remove = useMutation({ mutationFn: () => api.deleteGift(token), onSuccess: onDeleted });
  if (!asking)
    return (
      <Button look="link" onClick={() => setAsking(true)}>
        Supprimer ce cadeau
      </Button>
    );
  return (
    <div className="ending">
      <p>
        Les deux liens cesseront de fonctionner et les textes seront effacés. Cette action est définitive.
      </p>
      <div className="actions">
        <Button look="danger" busy={remove.isPending} onClick={() => remove.mutate()}>
          Supprimer définitivement
        </Button>
        <Button onClick={() => setAsking(false)}>Garder le cadeau</Button>
      </div>
      {remove.error && <p role="alert">{explain(remove.error)}</p>}
    </div>
  );
}
