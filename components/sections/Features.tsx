import type { CSSProperties } from "react";
import { FeatureIcon } from "./FeatureIcon";
import { Pill } from "@/components/ui/Pill";
import { RevealOnView } from "@/components/ui/RevealOnView";
import { Tags } from "@/components/ui/Tags";
import { poweredBy } from "@/lib/content";
import type { Feature } from "@/types";

/** Cards slide in from the far right: 1.6s animation + 140ms stagger x 4 + 300ms buffer. */
const REVEAL_MS = 1600 + 140 * 4 + 300;

/** Keeps the last word on one line so hyphenated words ("Plug-in") never split across lines. */
function NoBreakLastWord({ text }: { text: string }) {
  const i = text.lastIndexOf(" ");
  if (i === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, i + 1)}
      <span className="whitespace-nowrap">{text.slice(i + 1)}</span>
    </>
  );
}

export function Features({ features }: { features: Feature[] }) {
  return (
    <section id="features" className="feat">
      <div className="c wrap">
        <Pill>Features</Pill>
        <h2>
          Everything you need to hire, <br />
          in <span className="cyan">one place</span>
        </h2>
        <p>From the first resume to the signed offer letter, HRTray handles the heavy lifting.</p>
      </div>
      <div className="wrap">
        <RevealOnView id="fx" className="fx" threshold={0.2} duration={REVEAL_MS}>
          {features.map((feature, i) => (
            <article key={feature.id} className="fxc" style={{ "--i": i } as CSSProperties}>
              <div className="fxi">
                <FeatureIcon id={feature.id} />
              </div>
              <span className="fxf">{feature.audience}</span>
              <h3>
                <NoBreakLastWord text={feature.title} />
              </h3>
              <p>{feature.description}</p>
              <Tags items={feature.tags} />
            </article>
          ))}
        </RevealOnView>
        <div className="tech">
          <span>Powered by</span>
          {poweredBy.map((item) => (
            <b key={item}>{item}</b>
          ))}
        </div>
      </div>
    </section>
  );
}
