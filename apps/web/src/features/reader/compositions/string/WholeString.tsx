import { PITCH } from "../../../../art/note";
import { NotePicture } from "./NotePicture";
import { useRoom } from "./useRoom";
import "./string.css";

const LAST = PITCH["un peu bas"] ?? 0;

/** The whole note, seen for the first time in the common ending: two keys were turning it. */
export function WholeString() {
  const room = useRoom(LAST);
  return (
    <div className="joined string-pair string">
      <NotePicture side="A" room={room} detune={LAST} />
      <NotePicture side="B" room={room} detune={LAST} />
    </div>
  );
}
