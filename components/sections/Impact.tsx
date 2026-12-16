import { SegmentSlider } from "./SegmentSlider";
import { CountUp } from "@/components/ui/CountUp";
import { Pill } from "@/components/ui/Pill";
import { stats } from "@/lib/content";

export function Impact() {
  return (
    <section className="alt">
      <div className="wrap imp">
        <div>
          <Pill dot={false}>Built for modern hiring teams</Pill>
          <h2>
            Adapt to <br />
            <span className="cyan">Intelligent Hiring</span>
          </h2>
          <p>
            When technical roles demand specific skills and experience, traditional resume screening isn&apos;t enough.
            HRTray helps your team quickly identify candidates who genuinely fit the role not just candidates who match a
            few keywords.
          </p>
          <div className="stats">
            {stats.map((stat) => (
              <div key={stat.label}>
                <CountUp value={stat.value} suffix={stat.suffix} />
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <SegmentSlider />
      </div>
    </section>
  );
}
