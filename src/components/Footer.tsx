import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { BRAND, NAV_LINKS } from "@/lib/brand";

export function Footer() {
  return (
    <footer className="border-t-4 border-cd-yellow bg-cd-ink text-white">
      <div className="container grid gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <Logo tone="light" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            {BRAND.tagline}. We help local vendors grow through wholesale purchasing at {BRAND.location}.
          </p>
        </div>

        <div>
          <h4 className="font-display text-lg tracking-wide text-cd-yellow">Explore</h4>
          <ul className="mt-4 space-y-2">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm text-white/75 transition-colors hover:text-cd-yellow">
                  {l.label}
                </Link>
              </li>
            ))}
              <li>
              <Link to="/apply" className="text-sm font-bold text-cd-yellow hover:underline">
                Apply to Become a Vendor →
              </Link>
            </li>
            <li>
              <Link to="/admin" className="text-xs text-white/30 transition-colors hover:text-white/50">
                Admin
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg tracking-wide text-cd-yellow">Get in touch</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-cd-yellow" />
              <a href={`mailto:${BRAND.email}`} className="text-white/80 hover:text-white">
                {BRAND.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-cd-yellow" />
              <a href={BRAND.phoneHref} className="text-white/80 hover:text-white">
                {BRAND.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="h-4 w-4 shrink-0 text-cd-yellow" />
              <span className="text-white/80">{BRAND.location}</span>
            </li>
            <li className="flex items-center gap-3">
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.313 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <a
                href={BRAND.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-cd-yellow"
              >
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p className="font-condensed text-sm tracking-widest text-white/60">
            QUALITY PRODUCTS · LIMITED SUPPLY · LIMITED TIME
          </p>
        </div>
      </div>


    </footer>
  );
}
