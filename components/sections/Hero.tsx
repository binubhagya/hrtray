import { HeroSlideshow } from "./HeroSlideshow";
import { Pill } from "@/components/ui/Pill";
import { TrialButton, VideoLink } from "@/components/ui/ModalTriggers";

export function Hero() {
  return (
    <div className="hero">
      <div className="hero-bg" aria-hidden="true">
        <video autoPlay muted loop playsInline preload="auto" poster="/images/hero-office-poster.jpg" tabIndex={-1}>
          <source src="/video/hero-office.mp4" type="video/mp4" />
        </video>
      </div>
      <Pill>AI-powered talent matching</Pill>
      <h1>
        The right hire is just
        <br />
        <span className="cyan">3 steps</span> away
      </h1>
      <p className="sub wrap">
        HRTray uses AI to understand your roles, screen candidates and surface the people who best match what you&apos;re
        looking for so your team can spend less time reviewing resumes and more time making great hires.
      </p>
      <div className="cta">
        <TrialButton className="btn cy">Start Free Trial</TrialButton>
        <VideoLink className="btn w">
          <span className="play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="12" height="12">
              <path
                d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"
                fill="currentColor"
              />
            </svg>
          </span>
          Play Video
        </VideoLink>
      </div>
      <div className="wrap hero-show">
        <HeroSlideshow />
      </div>
    </div>
  );
}
