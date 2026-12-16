import type { CSSProperties } from "react";
import { Pill } from "@/components/ui/Pill";
import { RevealOnView } from "@/components/ui/RevealOnView";
import { Tags } from "@/components/ui/Tags";
import type { Step } from "@/types";

export function HowItWorks({ steps }: { steps: Step[] }) {
  return (
    <section id="how">
      <div className="wrap">
        <div className="how c">
          <Pill>How it Works</Pill>
          <h2>
            Find the best candidates in <span className="cyan">3 steps !</span>
          </h2>
          <p>
            HRTray connects role requirements, candidate experience and AI-powered matching to help your team move from
            applications to qualified candidates in minutes.
          </p>
          <RevealOnView id="hs" className="hs" threshold={0.25} duration={2000}>
            {steps.map((step, i) => (
              <div key={step.title} style={{ "--i": i } as CSSProperties}>
                <span className="wm" data-num={i + 1} aria-hidden="true" />
                <div className="sh">
                  <span className="num" aria-hidden="true">
                    {i + 1}
                  </span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <Tags items={[step.note]} />
              </div>
            ))}
          </RevealOnView>
        </div>
      </div>
    </section>
  );
}
