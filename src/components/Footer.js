import { navLinks, site, services } from "@/lib/content";
import { getWhatsAppDisplay, getWhatsAppUrl } from "@/lib/whatsapp";

export default function Footer() {
  const whatsapp = getWhatsAppUrl();
  const display = getWhatsAppDisplay();

  return (
    <footer className="border-t border-[var(--color-line)] bg-[var(--color-forest-deep)] text-[var(--color-paper)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div className="min-w-0">
          <p className="font-display text-2xl text-[var(--color-brass)]">{site.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
            {site.tagline} Thesis, dissertation and research paper assistance for scholars who need
            work that survives committees and journals.
          </p>
        </div>

        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-brass)]">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="/privacy" className="hover:text-white">
                Privacy
              </a>
            </li>
          </ul>
        </div>

        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-brass)]">
            Core services
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {services.slice(0, 5).map((service) => (
              <li key={service.title}>{service.title}</li>
            ))}
          </ul>
          <div className="mt-6 space-y-2 text-sm">
            {whatsapp && display ? (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-[var(--color-brass)] hover:text-white"
              >
                WhatsApp {display}
              </a>
            ) : null}
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-[var(--color-brass)] hover:text-white"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <p className="uppercase tracking-[0.12em]">{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
