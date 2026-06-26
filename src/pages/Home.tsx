import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ExternalLink,
  Users,
  Tag,
  Timer,
  TrendingUp,
  Factory,
  Wrench,
  Sparkles,
  MapPin,
  Rocket,
  Megaphone,
  Briefcase,
  Lightbulb,
  Heart,
  Loader2,
} from "lucide-react";
import { Layout } from "@/components/Layout";
import { Marquee } from "@/components/Marquee";
import { Mascot } from "@/components/Mascot";
import { BRAND, PRODUCT_IMAGES } from "@/lib/brand";

const WHOLESALE_STEPS = [
  { week: "Week 1", qty: "100", label: "cookies" },
  { week: "Week 2", qty: "250", label: "cookies" },
  { week: "Week 3", qty: "1,000", label: "cookies" },
  { week: "Week 5", qty: "1,500", label: "cookies" },
];

const GROWTH_OUTCOMES = [
  { icon: TrendingUp, title: "Build your company", text: "Turn steady wholesale orders into real, repeatable revenue." },
  { icon: Factory, title: "Increase production", text: "Scale your output as Count Down's demand grows week over week." },
  { icon: Users, title: "Hire help", text: "Bring on extra hands so you can keep up with larger orders." },
  { icon: Wrench, title: "Better equipment", text: "Reinvest profits into the tools that make scaling easier." },
];

const LIMITED_SUPPLY = [
  "Limit overstock",
  "Reduce loss of capital",
  "Create urgency",
  "Sell out faster",
  "Reinvest into larger wholesale orders",
];

const DONATION_AMOUNTS = [
  { value: 5, label: "$5", description: "Fuel the mission" },
  { value: 10, label: "$10", description: "Help us grow" },
  { value: 25, label: "$25", description: "Sponsor a shelf" },
  { value: 50, label: "$50", description: "Support logistics" },
  { value: 100, label: "$100", description: "Champion expansion" },
] as const;

const WHY_CHOOSE = [
  {
    icon: Briefcase,
    title: "A dedicated sales team",
    text: "Count Down doesn't just house your products — our sales team actively and strategically sells and markets every product we carry. We put real effort behind getting your goods into customers' hands.",
  },
  {
    icon: Megaphone,
    title: "Strategic marketing built in",
    text: "We market all Count Down products with intention — from in-mall visibility to social presence and word-of-mouth buzz. Your products get more than shelf space; they get a spotlight.",
  },
  {
    icon: Lightbulb,
    title: "Built for entrepreneurs, by entrepreneurs",
    text: "We understand the hustle. Count Down exists to help small business owners scale — we handle the selling and marketing so you can focus on what you do best: making great products.",
  },
];

export default function Home() {
  const [selectedAmount, setSelectedAmount] = useState<number>(10);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const donateAmount = customAmount
    ? Math.round(parseFloat(customAmount) * 100)
    : selectedAmount;

  const handleDonate = async () => {
    setLoading(true);
    try {
      const functionsUrl =
        import.meta.env.VITE_RORK_FUNCTIONS_URL ??
        import.meta.env.EXPO_PUBLIC_RORK_FUNCTIONS_URL ??
        "";

      const res = await fetch(`${functionsUrl}/create-donation-session`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: donateAmount,
          successUrl: `${window.location.origin}/donations/success`,
          cancelUrl: `${window.location.origin}/`,
          donorName: "",
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(
          (data as { error?: string }).error ?? "Failed to create checkout session",
        );
      }

      const data = (await res.json()) as { url: string };
      window.location.href = data.url;
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const isValidAmount = donateAmount >= 100;

  return (
    <Layout>
      {/* HERO */}
      <section className="cd-grid-paper relative overflow-hidden border-b-4 border-cd-ink">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cd-yellow/40 blur-2xl" />
        <div className="container relative grid items-center gap-10 px-4 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-cd-ink bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest">
              <MapPin className="h-3.5 w-3.5 text-cd-yellowDeep" />
              {BRAND.location}
            </span>
            <h1 className="mt-6 font-display text-5xl leading-[0.92] text-cd-ink sm:text-6xl md:text-7xl">
              Great products <br />
              deserve <span className="cd-underline">more eyes.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cd-ink/70">
              Count Down is a curated marketplace built around a simple belief: great products
              deserve more eyes. We help local vendors grow through visibility, community, and
              opportunity — starting with the best baked goods in Augusta Mall, Georgia.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/apply"
                className="group inline-flex items-center gap-2 rounded-full border-2 border-cd-ink bg-cd-yellow px-7 py-3.5 font-extrabold uppercase tracking-wide text-cd-ink shadow-hard transition-transform hover:-translate-y-1 active:translate-y-0"
              >
                Apply to become a vendor
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>

            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute inset-0 -rotate-3 rounded-[2rem] border-4 border-cd-ink bg-cd-yellow" />
            <div className="relative grid place-items-center rounded-[2rem] border-4 border-cd-ink bg-white p-8">
              <Mascot className="w-56 animate-float drop-shadow-xl" animated />
              <p className="mt-2 text-center font-condensed text-2xl tracking-widest text-cd-ink">
                Keep your eyes peeled!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE BANNER */}
      <Marquee
        items={[
          "SUPPORT LOCAL BUSINESSES",
          "RAPID SCALING",
          "WHOLESALE GROWTH",
          "LIMITED SUPPLY",
          "SWEET TREATS",

        ]}
      />

      {/* VALUE PROPS */}
      <section className="container grid gap-6 px-4 py-16 md:grid-cols-3">
        {[
          { icon: Rocket, title: "Rapid Scaling", text: "Our wholesale model supports rapid scaling of small businesses — bigger orders fuel growth fast." },
          { icon: Users, title: "Support Local Businesses", text: "We partner with local vendors and give their products a real storefront and audience." },
          { icon: Timer, title: "Limited Supply. Limited Time.", text: "We stock just enough for demand — creating urgency and selling out fast." },
        ].map((card, i) => (
          <div
            key={card.title}
            className="group rounded-3xl border-2 border-cd-ink bg-white p-7 shadow-hard-sm transition-transform hover:-translate-y-1"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="grid h-14 w-14 place-items-center rounded-2xl border-2 border-cd-ink bg-cd-yellow">
              <card.icon className="h-7 w-7 text-cd-ink" strokeWidth={2.4} />
            </div>
            <h3 className="mt-5 font-display text-2xl text-cd-ink">{card.title}</h3>
            <p className="mt-2 text-cd-ink/65">{card.text}</p>
          </div>
        ))}
      </section>

      {/* WHOLESALE GROWTH MODEL */}
      <section className="border-y-4 border-cd-ink bg-cd-ink py-16 text-white md:py-24">
        <div className="container px-4">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-condensed text-xl tracking-[0.3em] text-cd-yellow">THE GROWTH MODEL</span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">
              As Count Down grows, <span className="text-cd-yellow">your orders grow.</span>
            </h2>
            <p className="mt-4 text-white/70">
              We buy your products wholesale. The more our shoppers love them, the bigger each order gets.
              Here's what that scale-up can look like:
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHOLESALE_STEPS.map((step, i) => (
              <div
                key={step.week}
                className="relative overflow-hidden rounded-3xl border-2 border-cd-yellow/40 bg-white/[0.04] p-6"
              >
                <span className="font-condensed text-lg tracking-widest text-cd-yellow">{step.week}</span>
                <div className="mt-3 flex items-end gap-1.5">
                  <span className="font-display text-5xl leading-none text-white">{step.qty}</span>
                </div>
                <span className="text-sm text-white/60">{step.label} wholesale</span>
                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-cd-yellow"
                    style={{ width: `${[8, 18, 70, 100][i]}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GROWTH_OUTCOMES.map((o) => (
              <div key={o.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <o.icon className="h-7 w-7 text-cd-yellow" strokeWidth={2.2} />
                <h4 className="mt-3 font-bold uppercase tracking-wide">{o.title}</h4>
                <p className="mt-1 text-sm text-white/60">{o.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-white/70">
            This is how small vendors <strong className="text-cd-yellow">expand to fulfill larger orders</strong> —
            one week at a time.
          </p>
        </div>
      </section>

      {/* LIMITED SUPPLY STRATEGY */}
      <section className="container grid items-center gap-12 px-4 py-16 md:py-24 lg:grid-cols-2">
        <div>
          <span className="font-condensed text-xl tracking-[0.3em] text-cd-yellowDeep">THE STRATEGY</span>
          <h2 className="mt-3 font-display text-4xl text-cd-ink md:text-5xl">
            Just enough supply <span className="cd-underline">for the demand.</span>
          </h2>
          <p className="mt-4 text-lg text-cd-ink/70">
            Count Down carries just enough product to meet demand — never more. It's a deliberate
            strategy that protects vendors and fuels reinvestment into bigger wholesale orders.
          </p>
          <ul className="mt-6 space-y-3">
            {LIMITED_SUPPLY.map((point) => (
              <li key={point} className="flex items-center gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cd-yellow">
                  <Sparkles className="h-4 w-4 text-cd-ink" />
                </span>
                <span className="font-semibold text-cd-ink">{point}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <div className="overflow-hidden rounded-[2rem] border-4 border-cd-ink shadow-hard">
            <img
              src={PRODUCT_IMAGES.heroCounter}
              alt="Count Down market display counter at Augusta Mall"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <span className="absolute -bottom-5 -left-5 cd-tape rounded-md border-2 border-cd-ink px-4 py-2 font-display text-xl shadow-hard-sm">
            If it's here, grab it before it's gone!
          </span>
        </div>
      </section>

      {/* WHY CHOOSE COUNT DOWN */}
      <section className="container px-4 py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-condensed text-xl tracking-[0.3em] text-cd-yellowDeep">
            WHY CHOOSE COUNT DOWN
          </span>
          <h2 className="mt-3 font-display text-4xl text-cd-ink md:text-5xl">
            More than a shelf. <span className="cd-underline">A growth partner.</span>
          </h2>
          <p className="mt-4 text-lg text-cd-ink/70">
            Count Down isn't just a place to put your products — we have a sales team
            that strategically sells and markets all Count Down products. We're building
            a platform where entrepreneurs can thrive without worrying about the sales
            side of the business.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {WHY_CHOOSE.map((card, i) => (
            <div
              key={card.title}
              className="group rounded-3xl border-2 border-cd-ink bg-white p-7 shadow-hard-sm transition-transform hover:-translate-y-1"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="grid h-14 w-14 place-items-center rounded-2xl border-2 border-cd-ink bg-cd-ink">
                <card.icon className="h-7 w-7 text-cd-yellow" strokeWidth={2.4} />
              </div>
              <h3 className="mt-5 font-display text-2xl text-cd-ink">{card.title}</h3>
              <p className="mt-2 leading-relaxed text-cd-ink/65">{card.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FACEBOOK ACTIVITY */}
      <section className="container px-4 py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-condensed text-xl tracking-[0.3em] text-cd-yellowDeep">
            FOLLOW ALONG
          </span>
          <h2 className="mt-3 font-display text-4xl text-cd-ink md:text-5xl">
            Catch us on <span className="cd-underline">social media</span>
          </h2>
          <p className="mt-4 text-lg text-cd-ink/70">
            See what's fresh, what's selling, and what's coming next — straight from our feeds.
          </p>
        </div>

        {/* Social Media Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {/* Facebook */}
          <div className="overflow-hidden rounded-[2rem] border-4 border-cd-ink shadow-hard bg-white">
            <div className="flex items-center gap-3 border-b-2 border-cd-ink/10 px-5 py-3">
              <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="#0866FF">
                <path d="M24 12.073c0-6.627-5.373-12-12-12S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.313 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <div>
                <p className="text-sm font-bold text-cd-ink">Facebook</p>
                <p className="text-xs text-cd-ink/50">@Countdown321go</p>
              </div>
            </div>
            <iframe
              src={`https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(BRAND.facebook)}&tabs=timeline&width=400&height=400&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=true`}
              width="400"
              height="400"
              className="w-full"
              style={{ border: "none", overflow: "hidden", minHeight: "400px" }}
              scrolling="no"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              title="Count Down Facebook Feed"
            />
            <div className="border-t-2 border-cd-ink/10 px-5 py-3">
              <a
                href={BRAND.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border-2 border-cd-ink bg-[#0866FF] px-4 py-2 text-sm font-bold text-white shadow-hard-sm transition-transform hover:-translate-y-0.5"
              >
                Follow on Facebook
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Instagram */}
          <div className="overflow-hidden rounded-[2rem] border-4 border-cd-ink shadow-hard bg-white">
            <div className="flex items-center gap-3 border-b-2 border-cd-ink/10 px-5 py-3">
              <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="url(#ig-gradient)">
                <defs>
                  <linearGradient id="ig-gradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#F58529" />
                    <stop offset="30%" stopColor="#DD2A7B" />
                    <stop offset="60%" stopColor="#8134AF" />
                    <stop offset="100%" stopColor="#515BD4" />
                  </linearGradient>
                </defs>
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
              <div>
                <p className="text-sm font-bold text-cd-ink">Instagram</p>
                <p className="text-xs text-cd-ink/50">@countdown321go</p>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-[#F58529]/5 via-[#DD2A7B]/5 to-[#8134AF]/5 px-5 py-10" style={{ minHeight: "400px" }}>
              <svg viewBox="0 0 24 24" className="h-16 w-16" fill="url(#ig-gradient)">
                <defs>
                  <linearGradient id="ig-gradient2" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#F58529" />
                    <stop offset="30%" stopColor="#DD2A7B" />
                    <stop offset="60%" stopColor="#8134AF" />
                    <stop offset="100%" stopColor="#515BD4" />
                  </linearGradient>
                </defs>
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
              <p className="text-sm text-cd-ink/50 text-center">
                Find us on Instagram for daily treats,<br />behind-the-scenes, and more!
              </p>
            </div>
            <div className="border-t-2 border-cd-ink/10 px-5 py-3">
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border-2 border-cd-ink bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] px-4 py-2 text-sm font-bold text-white shadow-hard-sm transition-transform hover:-translate-y-0.5"
              >
                Follow on Instagram
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* TikTok */}
          <div className="overflow-hidden rounded-[2rem] border-4 border-cd-ink shadow-hard bg-white">
            <div className="flex items-center gap-3 border-b-2 border-cd-ink/10 px-5 py-3">
              <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="#000000">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
              </svg>
              <div>
                <p className="text-sm font-bold text-cd-ink">TikTok</p>
                <p className="text-xs text-cd-ink/50">@countdown321go_</p>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-[#00F2EA]/5 via-[#FF0050]/5 to-black/5 px-5 py-10" style={{ minHeight: "400px" }}>
              <svg viewBox="0 0 24 24" className="h-16 w-16" fill="#000000">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
              </svg>
              <p className="text-sm text-cd-ink/50 text-center">
                Catch our viral moments, product drops,<br />and fun behind-the-counter clips!
              </p>
            </div>
            <div className="border-t-2 border-cd-ink/10 px-5 py-3">
              <a
                href={BRAND.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border-2 border-cd-ink bg-black px-4 py-2 text-sm font-bold text-white shadow-hard-sm transition-transform hover:-translate-y-0.5"
              >
                Follow on TikTok
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-cd-ink/50">
          Follow us for updates, new products, and behind-the-scenes at Augusta Mall.
        </p>
      </section>

      {/* DONATION */}
      <section className="container max-w-2xl px-4 py-16 md:py-24">
        <div className="mx-auto text-center">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-cd-ink bg-cd-yellow px-4 py-1.5 font-extrabold text-xs uppercase tracking-widest text-cd-ink">
            <Heart className="h-3.5 w-3.5" />
            Support the mission
          </span>
          <h2 className="mt-4 font-display text-4xl text-cd-ink md:text-5xl">
            Help us{" "}
            <span className="cd-underline">grow.</span>
          </h2>
          <p className="mt-4 text-lg text-cd-ink/70">
            Count Down donations help bring Count Down to a city near you.
            Every dollar fuels expansion, supports local vendors, and brings
            great products to more communities — Lord willing.
          </p>
        </div>

        {/* Preset amounts */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {DONATION_AMOUNTS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => {
                setSelectedAmount(opt.value * 100);
                setCustomAmount("");
              }}
              className={`rounded-2xl border-2 p-4 text-center transition-all ${
                selectedAmount === opt.value * 100 && customAmount === ""
                  ? "border-cd-ink bg-cd-yellow shadow-hard-sm"
                  : "border-cd-ink/20 bg-white hover:border-cd-ink/40"
              }`}
            >
              <div className="font-display text-3xl text-cd-ink">
                {opt.label}
              </div>
              <div className="mt-1 text-xs text-cd-ink/50">{opt.description}</div>
            </button>
          ))}
        </div>

        {/* Custom amount */}
        <div className="mt-4">
          <label className="block text-center font-bold text-sm uppercase tracking-widest text-cd-ink/50">
            Or enter a custom amount
          </label>
          <div className="mx-auto mt-2 flex max-w-xs items-center gap-2">
            <span className="font-display text-2xl text-cd-ink/50">$</span>
            <input
              type="number"
              min="1"
              step="1"
              value={customAmount}
              onChange={(e) => {
                setCustomAmount(e.target.value);
                if (e.target.value) setSelectedAmount(0);
              }}
              placeholder="50"
              className="w-full rounded-xl border-2 border-cd-ink/20 bg-white px-4 py-3 text-center font-display text-2xl text-cd-ink outline-none transition-colors focus:border-cd-ink"
            />
          </div>
        </div>

        {/* Donate button */}
        <div className="mt-8 text-center">
          <button
            onClick={handleDonate}
            disabled={!isValidAmount || loading}
            className="group inline-flex items-center gap-2 rounded-full border-2 border-cd-ink bg-cd-yellow px-10 py-4 font-extrabold uppercase tracking-wide text-cd-ink shadow-hard transition-all hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Redirecting to checkout…
              </>
            ) : (
              <>
                Donate{" "}
                {customAmount
                  ? `$${parseFloat(customAmount).toFixed(2)}`
                  : `$${(donateAmount / 100).toFixed(2)}`}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>
          <p className="mt-3 text-xs text-cd-ink/40">
            Secure payment powered by Stripe. Minimum donation $1.00.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t-4 border-cd-ink bg-cd-yellow">
        <div className="container flex flex-col items-center gap-6 px-4 py-16 text-center">
          <Mascot className="w-24" animated />
          <h2 className="max-w-3xl font-display text-4xl text-cd-ink md:text-5xl">
            Bake something great? Let's get it more eyes.
          </h2>
          <p className="max-w-xl text-cd-ink/75">
            Apply to become a Count Down vendor today. It only takes a few minutes.
          </p>
          <Link
            to="/apply"
            className="group inline-flex items-center gap-2 rounded-full border-2 border-cd-ink bg-cd-ink px-8 py-4 font-extrabold uppercase tracking-wide text-white shadow-hard transition-transform hover:-translate-y-1"
          >
            Start your application
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
