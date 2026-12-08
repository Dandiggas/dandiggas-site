import { FollowRow } from "./FollowRow";
import { Subscribe } from "./Subscribe";
import { Reveal } from "@/components/motion/Reveal";

/** The "Keep up" band before the footer on /tech and /now. */
export function KeepUpBand() {
  return (
    <Reveal as="section" className="keep" id="subscribe" aria-label="Keep up">
      <div className="wrap">
        <div>
          <h3>Keep up</h3>
          <p className="small">A new post most weeks. Follow whichever way you already read.</p>
          <FollowRow items={["rssFeed", "x", "linkedin", "github"]} />
        </div>
        <Subscribe note="One email per post. Unsubscribe any time." />
      </div>
    </Reveal>
  );
}
