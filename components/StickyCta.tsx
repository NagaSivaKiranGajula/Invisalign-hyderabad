import { site, telLink, whatsappLink } from '@/lib/site';

/** Mobile-only fixed action bar — the single biggest conversion lever on paid traffic. */
export default function StickyCta() {
  return (
    <div className="sticky-cta" role="navigation" aria-label="Quick contact">
      <a href={telLink} aria-label={`Call ${site.phoneDisplay}`}>
        Call {site.phoneDisplay}
      </a>
      <a
        href={whatsappLink("Hi, I'd like to know more about Invisalign treatment.", site.whatsappSecondary)}
        target="_blank"
        rel="noopener"
        aria-label={`WhatsApp us ${site.whatsappSecondaryDisplay}`}
      >
        WhatsApp us {site.whatsappSecondaryDisplay}
      </a>
    </div>
  );
}
