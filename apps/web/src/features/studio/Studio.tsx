import { OPEN, usePlaceSeam } from "../../app/seam";
import { GiftPanel } from "../gift/GiftPanel";
import { Letter } from "./Letter";
import { Opening } from "./Opening";
import { SameMinute } from "./SameMinute";
import { Viewpoint } from "./Viewpoint";
import "./studio.css";

export function Studio() {
  usePlaceSeam(OPEN);
  return (
    <>
      <Viewpoint />
      <Opening />
      <SameMinute />
      <section className="desk" id="cadeau">
        <Letter />
        <GiftPanel />
      </section>
    </>
  );
}
