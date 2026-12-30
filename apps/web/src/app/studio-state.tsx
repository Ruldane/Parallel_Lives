import { createContext, use, useMemo, useState, type ReactNode } from "react";
import { SAMPLE, storyById } from "../domain/catalog";
import type { Personal, Story } from "../domain/types";

type Studio = {
  personal: Personal;
  setPersonal: (change: Partial<Personal>) => void;
  story: Story;
  /** Private key when the story was written by the agent or through MCP. */
  storyKey: string | null;
  choose: (id: number) => void;
  adopt: (story: Story, key: string, personal: Personal) => void;
};

const Context = createContext<Studio | null>(null);

/** Everything lives in memory. Closing the tab forgets the names and the memories. */
export function StudioProvider({ children }: { children: ReactNode }) {
  const [personal, setAll] = useState<Personal>(SAMPLE);
  const [chosen, setChosen] = useState<{ story: Story; key: string | null }>(() => ({
    story: storyById(1),
    key: null,
  }));
  const studio = useMemo<Studio>(
    () => ({
      personal,
      setPersonal: (change) => setAll((old) => ({ ...old, ...change })),
      story: chosen.story,
      storyKey: chosen.key,
      choose: (id) => setChosen({ story: storyById(id), key: null }),
      adopt: (story, key, details) => {
        setAll(details);
        setChosen({ story, key });
      },
    }),
    [personal, chosen],
  );
  return <Context value={studio}>{children}</Context>;
}

export function useStudio(): Studio {
  const studio = use(Context);
  if (!studio) throw new Error("useStudio needs StudioProvider");
  return studio;
}
