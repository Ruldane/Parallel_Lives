import type { CSSProperties } from "react";
import { AgentPage } from "../features/agent/AgentPage";
import { StoryPage } from "../features/agent/StoryPage";
import { GiftPage } from "../features/gift/GiftPage";
import { ReadingPage } from "../features/gift/ReadingPage";
import { TogetherPage } from "../features/gift/TogetherPage";
import { Library } from "../features/library/Library";
import { PreviewPage } from "../features/reader/PreviewPage";
import { Studio } from "../features/studio/Studio";
import { Header } from "./Header";
import { useRoute, type Route } from "./router";
import { SeamProvider, useSeam } from "./seam";
import "./shell.css";

function Screen({ route }: { route: Route }) {
  if (route.page === "library") return <Library />;
  if (route.page === "preview") return <PreviewPage />;
  if (__OFFLINE__) return <Studio />;
  if (route.page === "write") return <AgentPage />;
  if (route.page === "story") return <StoryPage key={route.token} storyKey={route.token} />;
  if (route.page === "gift") return <GiftPage key={route.token} token={route.token} />;
  if (route.page === "read") return <ReadingPage key={route.token} token={route.token} />;
  if (route.page === "together") return <TogetherPage key={route.token} token={route.token} />;
  return <Studio />;
}

function Shell() {
  const route = useRoute();
  const { seam } = useSeam();
  const style = { "--seam": `${seam.at}%` } as CSSProperties;
  const invited = route.page === "read" || route.page === "together";
  return (
    <div className={`fold seam-${seam.kind}`} style={style} data-seam={seam.at}>
      <Header quiet={invited} />
      <main>
        <Screen route={route} />
      </main>
    </div>
  );
}

export function App() {
  return (
    <SeamProvider>
      <Shell />
    </SeamProvider>
  );
}
