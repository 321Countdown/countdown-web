import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { NAV_LINKS } from "@/lib/brand";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState<boolean>(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 border-b-4 border-cd-ink bg-white/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between px-4 md:h-[72px]">
        <Link to="/" aria-label="Count Down home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-bold uppercase tracking-wide transition-colors",
                  active ? "bg-cd-ink text-white" : "text-cd-ink hover:bg-cd-yellow",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/apply"
            className="hidden rounded-full border-2 border-cd-ink bg-cd-yellow px-5 py-2 text-sm font-extrabold uppercase tracking-wide text-cd-ink shadow-hard-sm transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:inline-block"
          >
            Apply Now
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border-2 border-cd-ink lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t-2 border-cd-ink bg-white px-4 pb-5 pt-2 lg:hidden">
          {NAV_LINKS.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "block rounded-xl px-4 py-3 text-base font-bold uppercase tracking-wide",
                  active ? "bg-cd-ink text-white" : "text-cd-ink hover:bg-cd-yellow/60",
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            to="/apply"
            className="mt-2 block rounded-xl border-2 border-cd-ink bg-cd-yellow px-4 py-3 text-center text-base font-extrabold uppercase tracking-wide text-cd-ink"
          >
            Apply to Become a Vendor
          </Link>
        </nav>
      )}
    </header>
  );
}
