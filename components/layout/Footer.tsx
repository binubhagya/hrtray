import Link from "next/link";
import { FooterLogoButton } from "./FooterLogoButton";
import { ContactLink } from "@/components/ui/ModalTriggers";
import { navLinks } from "@/lib/content";
import { site } from "@/lib/site";
import { socialIconPaths } from "@/lib/social-icons";

const socials = [
  { key: "facebook", className: "fbk", label: "Facebook", href: site.social.facebook },
  { key: "linkedin", className: "lnk", label: "LinkedIn", href: site.social.linkedin },
  { key: "x", className: "xtw", label: "X (formerly Twitter)", href: site.social.x },
  { key: "instagram", className: "ing", label: "Instagram", href: site.social.instagram },
] as const;

export function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="fg">
          <div>
            <FooterLogoButton />
            <p className="max-w-xs text-[14px] opacity-75">
              Autonomous talent matching and intelligent hiring for engineering-led organizations.
            </p>
            <p className="pwr">Powered by {site.poweredBy}.</p>
          </div>
          <div>
            <h2 className="fh">LINKS</h2>
            {navLinks.map((link) =>
              link.opensContact ? (
                <ContactLink key={link.id}>{link.label}</ContactLink>
              ) : (
                <Link key={link.id} href={link.href}>
                  {link.label}
                </Link>
              ),
            )}
          </div>
          <div>
            <h2 className="fh">COMPLIANCE</h2>
            {/* TODO(integration): the original links these to "#"; add the real EULA / Privacy Policy pages or URLs. */}
            <a href="#">EULA</a>
            <a href="#">Privacy Policy</a>
          </div>
          <div>
            <h2 className="fh">LET&apos;S CONNECT</h2>
            <div className="social">
              {socials.map(({ key, className, label, href }) => (
                <a key={key} className={className} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path d={socialIconPaths[key]} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="fbar">
        <div className="wrap fb">
          <span>© 2026 {site.legalName} All rights reserved. </span>
        </div>
      </div>
    </footer>
  );
}
