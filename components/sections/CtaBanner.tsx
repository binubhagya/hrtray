import { ContactButton } from "@/components/ui/ModalTriggers";
import { bannerHighlights } from "@/lib/content";

export function CtaBanner() {
  return (
    <div className="wrap">
      <div className="ban">
        <h2>AI that empowers your team to make smarter decisions</h2>
        <div className="highlight">
          {bannerHighlights.map((item) => (
            <span key={item} className="small mono px-[15px] tracking-[.12em] text-[#131b2e]">
              {item}
            </span>
          ))}
        </div>
        <ContactButton className="btn">Connect with Us</ContactButton>
      </div>
    </div>
  );
}
