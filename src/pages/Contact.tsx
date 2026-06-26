import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ArrowRight, Send } from "lucide-react";
import { Layout } from "@/components/Layout";
import { BRAND, CONTACT_IMAGE } from "@/lib/brand";
import { useToast } from "@/hooks/use-toast";

const inputClass =
  "w-full rounded-xl border-2 border-cd-ink bg-white px-4 py-3 text-cd-ink outline-none transition-shadow placeholder:text-cd-ink/40 focus:shadow-hard-sm";

export default function Contact() {
  const { toast } = useToast();
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      toast({ title: "Add a few details", description: "Please add your name, email, and a message." });
      return;
    }
    toast({
      title: "Message sent! 🎉",
      description: "Thanks for reaching out — the Count Down team will get back to you soon.",
    });
    setName("");
    setEmail("");
    setMessage("");
  };

  const CONTACTS = [
    { icon: Mail, label: "Email", value: BRAND.email, href: `mailto:${BRAND.email}` },
    { icon: Phone, label: "Phone", value: BRAND.phone, href: BRAND.phoneHref },
    { icon: MapPin, label: "Location", value: BRAND.location, href: undefined },
  ];

  return (
    <Layout>
      <section className="border-b-4 border-cd-ink bg-cd-ink py-14 text-white">
        <div className="container grid items-center gap-8 px-4 lg:grid-cols-[1fr_auto]">
          <div className="text-center lg:text-left">
            <span className="font-condensed text-xl tracking-[0.3em] text-cd-yellow">GET IN TOUCH</span>
            <h1 className="mt-3 font-display text-5xl leading-[0.95] md:text-6xl">
              Let's <span className="text-cd-yellow">connect.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-white/70 lg:mx-0">
              Questions about becoming a vendor, your products, or Count Down? We'd love to hear from you.
            </p>
          </div>
          <img src={CONTACT_IMAGE} alt="Contact Count Down" className="mx-auto w-40 lg:w-48" />
        </div>
      </section>

      <section className="container grid gap-10 px-4 py-16 lg:grid-cols-2">
        {/* CONTACT INFO */}
        <div>
          <h2 className="font-display text-3xl text-cd-ink">Reach the team</h2>
          <div className="mt-6 space-y-4">
            {CONTACTS.map((c) => {
              const inner = (
                <>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-2 border-cd-ink bg-cd-yellow">
                    <c.icon className="h-6 w-6 text-cd-ink" strokeWidth={2.4} />
                  </span>
                  <span>
                    <span className="block text-xs font-extrabold uppercase tracking-widest text-cd-ink/50">
                      {c.label}
                    </span>
                    <span className="font-bold text-cd-ink">{c.value}</span>
                  </span>
                </>
              );
              return c.href ? (
                <a
                  key={c.label}
                  href={c.href}
                  className="flex items-center gap-4 rounded-2xl border-2 border-cd-ink bg-white p-4 shadow-hard-sm transition-transform hover:-translate-y-1"
                >
                  {inner}
                </a>
              ) : (
                <div
                  key={c.label}
                  className="flex items-center gap-4 rounded-2xl border-2 border-cd-ink bg-white p-4 shadow-hard-sm"
                >
                  {inner}
                </div>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border-2 border-cd-ink bg-cd-yellow p-6 shadow-hard-sm">
            <h3 className="font-display text-2xl text-cd-ink">Ready to grow with us?</h3>
            <p className="mt-1 text-cd-ink/75">The fastest way to work with Count Down is to apply.</p>
            <Link
              to="/apply"
              className="group mt-4 inline-flex items-center gap-2 rounded-full border-2 border-cd-ink bg-cd-ink px-6 py-3 font-extrabold uppercase tracking-wide text-white transition-transform hover:-translate-y-0.5"
            >
              Apply now
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* CONTACT FORM */}
        <form
          onSubmit={onSubmit}
          className="space-y-5 rounded-[2rem] border-2 border-cd-ink bg-white p-6 shadow-hard-sm sm:p-8"
        >
          <h2 className="font-display text-3xl text-cd-ink">Send a message</h2>
          <label className="block">
            <span className="mb-1.5 block text-sm font-extrabold uppercase tracking-wide text-cd-ink">Name</span>
            <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-extrabold uppercase tracking-wide text-cd-ink">Email</span>
            <input
              type="email"
              className={inputClass}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-extrabold uppercase tracking-wide text-cd-ink">Message</span>
            <textarea
              className={`${inputClass} min-h-32 resize-y`}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="How can we help?"
            />
          </label>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-cd-ink bg-cd-yellow px-8 py-4 font-display text-2xl text-cd-ink shadow-hard transition-transform hover:-translate-y-1 active:translate-y-0"
          >
            <Send className="h-5 w-5" />
            Send Message
          </button>
        </form>
      </section>
    </Layout>
  );
}
