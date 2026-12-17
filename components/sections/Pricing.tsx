import { CheckIcon } from "@/components/ui/CheckIcon";
import { Pill } from "@/components/ui/Pill";
import { basicPlan } from "@/lib/content";

export function Pricing() {
  return (
    <section id="pricing">
      <div className="wrap c">
        <Pill>Pricing</Pill>
        <h2>
          Choose the <span className="cyan">hiring power </span>
          <br />
          your team needs
        </h2>
        <p>
          Start with the essentials, scale as your hiring grows, and give your team the tools to screen smarter at every
          stage.
        </p>
        <div className="basic">
          <div className="bl">
            <span className="bpill">{basicPlan.name}</span>
            <div className="bprice">
              <span className="cur" role="img" aria-label={basicPlan.currencyLabel}>
                {basicPlan.currency}
              </span>
              <span className="amt">{basicPlan.amount}</span>
              <span className="sl">{basicPlan.suffix}</span>
            </div>
            <div className="per">{basicPlan.billing}</div>
            <p className="bdesc">{basicPlan.description}</p>
            <a className="btn w" href="https://app.hrtray.com/auth/signin?redirect=subscription&event=create">
              {basicPlan.cta}
            </a>
            <div className="bnote">{basicPlan.note}</div>
          </div>
          <div className="br">
            <h3>{basicPlan.includedHeading}</h3>
            <ul>
              {basicPlan.included.map((item) => (
                <li key={item}>
                  <i>
                    <CheckIcon />
                  </i>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
