import { Link } from "react-router-dom";
import {
  ArrowRight,
  ClipboardCheck,
  PackageCheck,
  Store,
  TrendingUp,
  DollarSign,
  BadgeCheck,
  FileText,
  ShieldCheck,
  ChefHat,
  ShoppingBag,
  Megaphone,
  Factory,
  Users,
  Wrench,
  Sparkles,
  MapPin,
} from "lucide-react";
import { Layout } from "@/components/Layout";
import { Marquee } from "@/components/Marquee";
import { Mascot } from "@/components/Mascot";
import { BRAND, PRODUCT_IMAGES, VENDOR_IMAGE } from "@/lib/brand";

const HOW_IT_WORKS = [
  {
    icon: ClipboardCheck,
    step: "01",
    title: "Apply",
    text: "Tell us about your business and your products. Our team reviews every application personally.",
  },
  {
    icon: BadgeCheck,
    step: "02",
    title: "Get Approved",
    text: "Once approved, you're officially a Count Down vendor. We'll reach out to set up your first order.",
  },
  {
    icon: PackageCheck,
    step: "03",
    title: "We Buy Wholesale",
    text: "Place wholesale orders directly from you at fair rates. You bake, we buy — simple as that.",
  },
  {
    icon: Store,
    step: "04",
    title: "Products Hit the Shelf",
    text: "Your goods go on display at the Augusta Mall Count Down location, in front of real foot traffic.",
  },
  {
    icon: Megaphone,
    step: "05",
    title: "We Handle Sales & Marketing",
    text: "Our dedicated sales team and marketing efforts push your products — you focus on baking.",
  },
  {
    icon: TrendingUp,
    step: "06",
    title: "You Grow",
    text: "As demand grows, your wholesale orders grow. Reinvest profits into better equipment, more help, and bigger batches.",
  },
];

const VENDOR_REQUIREMENTS: { icon: typeof FileText; label: string; detail: string; isPlus: boolean }[] = [
  { icon: FileText, label: "Business license", detail: "Active business registration in your state", isPlus: false },
  { icon: ShieldCheck, label: "Insurance", detail: "Product liability coverage for your products", isPlus: false },
  { icon: BadgeCheck, label: "Food handler permit", detail: "Accredited food handler certification", isPlus: false },
  { icon: ShoppingBag, label: "Currently selling", detail: "Already selling or ready to sell your products", isPlus: false },
  { icon: ChefHat, label: "Commercial kitchen", detail: "Not required, but having one is a big plus — we prioritize vendors with licensed kitchens", isPlus: true },
];

const GROWTH_STEPS = [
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

export default function Vendors() {
  return (
    <Layout>
      {/* HERO */}
      <section className="cd-grid-paper relative overflow-hidden border-b-4 border-cd-ink">
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-cd-yellow/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-cd-yellowDeep/15 blur-2xl" />
        <div className="container relative px-4 py-16 md:py-24">
          <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2 md:gap-16">
            {/* Text */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-cd-ink bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest">
                <MapPin className="h-3.5 w-3.5 text-cd-yellowDeep" />
                {BRAND.location}
              </span>
              <h1 className="mt-6 font-display text-5xl leading-[0.95] text-cd-ink sm:text-6xl md:text-7xl">
                Sell with <span className="cd-underline">Count Down</span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-cd-ink/70 md:text-xl">
                Count Down buys baked goods <strong className="text-cd-ink">wholesale</strong> from local vendors
                and puts them in front of real shoppers at {BRAND.location}. We handle the sales and marketing —
                you focus on making great products and scaling your business.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/apply"
                  className="group inline-flex items-center gap-2 rounded-full border-2 border-cd-ink bg-cd-yellow px-8 py-4 font-extrabold uppercase tracking-wide text-cd-ink shadow-hard transition-transform hover:-translate-y-1 active:translate-y-0"
                >
                  Apply to become a vendor
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/baked-goods"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-cd-ink bg-white px-8 py-4 font-extrabold uppercase tracking-wide text-cd-ink transition-colors hover:bg-cd-ink hover:text-white"
                >
                  See what we carry
                </Link>
              </div>
            </div>
            {/* Image */}
            <div className="relative">
              <div className="absolute -inset-3 rounded-3xl border-2 border-cd-ink bg-cd-yellow/20 -rotate-1" />
              <img
                src={VENDOR_IMAGE}
                alt="Count Down Vendor"
                className="relative w-full rounded-2xl border-2 border-cd-ink object-cover shadow-hard"
              />
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <Marquee
        items={[
          "SUPPORT LOCAL BUSINESSES",
          "RAPID SCALING",
          "WHOLESALE GROWTH",
          "LIMITED SUPPLY",
          "SWEET TREATS",
          "BAKED GOODS",
        ]}
      />

      {/* HOW IT WORKS */}
      <section className="container px-4 py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-condensed text-xl tracking-[0.3em] text-cd-yellowDeep">
            HOW IT WORKS
          </span>
          <h2 className="mt-3 font-display text-4xl text-cd-ink md:text-5xl">
            From your kitchen <span className="cd-underline">to our shelf.</span>
          </h2>
          <p className="mt-4 text-lg text-cd-ink/70">
            A simple six-step process that turns your baked goods into a growing wholesale business.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HOW_IT_WORKS.map((item, i) => (
            <div
              key={item.step}
              className="group relative rounded-3xl border-2 border-cd-ink bg-white p-6 shadow-hard-sm transition-transform hover:-translate-y-1"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <span className="absolute right-5 top-5 font-display text-3xl text-cd-ink/10">
                {item.step}
              </span>
              <div className="grid h-12 w-12 place-items-center rounded-xl border-2 border-cd-ink bg-cd-paper">
                <item.icon className="h-6 w-6 text-cd-ink" strokeWidth={2.2} />
              </div>
              <h3 className="mt-4 font-display text-xl text-cd-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cd-ink/65">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY SELL WITH COUNT DOWN */}
      <section className="border-y-4 border-cd-ink bg-cd-ink py-16 text-white md:py-24">
        <div className="container px-4">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-condensed text-xl tracking-[0.3em] text-cd-yellow">
              WHY SELL WITH US
            </span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">
              More than shelf space.{" "}
              <span className="text-cd-yellow">A growth engine.</span>
            </h2>
            <p className="mt-4 text-white/70">
              Count Down doesn't just stock products — we actively sell and market every item on our shelf.
              Here's what makes us different:
            </p>
          </div>

          {/* Three big benefits */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Megaphone,
                title: "We sell for you",
                text: "Our dedicated sales team actively pushes your products to every customer who walks through the door. We don't wait for sales — we make them happen.",
              },
              {
                icon: TrendingUp,
                title: "We market strategically",
                text: "From in-mall visibility to social media buzz, we put real marketing muscle behind all Count Down products. Your goods get a spotlight, not just shelf space.",
              },
              {
                icon: DollarSign,
                title: "We help you scale",
                text: "As demand grows, your wholesale orders grow with it. We buy more, you earn more — and you reinvest into bigger batches, better equipment, and more help.",
              },
            ].map((card, i) => (
              <div
                key={card.title}
                className="rounded-3xl border-2 border-cd-yellow/30 bg-white/[0.05] p-7 backdrop-blur"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="grid h-14 w-14 place-items-center rounded-2xl border-2 border-cd-yellow/40 bg-cd-yellow/10">
                  <card.icon className="h-7 w-7 text-cd-yellow" strokeWidth={2.4} />
                </div>
                <h3 className="mt-5 font-display text-2xl text-white">{card.title}</h3>
                <p className="mt-2 leading-relaxed text-white/65">{card.text}</p>
              </div>
            ))}
          </div>

          {/* Growth outcomes */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GROWTH_OUTCOMES.map((o) => (
              <div key={o.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <o.icon className="h-7 w-7 text-cd-yellow" strokeWidth={2.2} />
                <h4 className="mt-3 font-bold uppercase tracking-wide">{o.title}</h4>
                <p className="mt-1 text-sm text-white/60">{o.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VENDOR REQUIREMENTS */}
      <section className="container px-4 py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-condensed text-xl tracking-[0.3em] text-cd-yellowDeep">
            VENDOR REQUIREMENTS
          </span>
          <h2 className="mt-3 font-display text-4xl text-cd-ink md:text-5xl">
            What you need <span className="cd-underline">to get started.</span>
          </h2>
          <p className="mt-4 text-lg text-cd-ink/70">
            To become a Count Down vendor, you'll need a few things in place. Don't have everything yet? Still apply —
            we can point you in the right direction.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VENDOR_REQUIREMENTS.map((req, i) => (
            <div
              key={req.label}
              className="relative flex items-start gap-4 rounded-2xl border-2 border-cd-ink/20 bg-cd-paper/50 p-5"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${req.isPlus ? "bg-cd-paper border-2 border-dashed border-cd-yellowDeep/40" : "bg-cd-yellow"}`}>
                <req.icon className={`h-5 w-5 ${req.isPlus ? "text-cd-yellowDeep" : "text-cd-ink"}`} strokeWidth={2.2} />
              </div>
              <div>
                <h4 className="inline-flex items-center gap-2 font-bold uppercase tracking-wide text-cd-ink">
                  {req.label}
                  {req.isPlus && (
                    <span className="rounded-full border border-cd-yellowDeep/30 bg-cd-yellow/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cd-yellowDeep">
                      Nice to have
                    </span>
                  )}
                </h4>
                <p className="mt-0.5 text-sm text-cd-ink/60">{req.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GROWTH MODEL */}
      <section className="cd-grid-paper border-y-4 border-cd-ink py-16 md:py-24">
        <div className="container px-4">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-condensed text-xl tracking-[0.3em] text-cd-yellowDeep">
              THE GROWTH MODEL
            </span>
            <h2 className="mt-3 font-display text-4xl text-cd-ink md:text-5xl">
              As we grow, <span className="cd-underline">your orders grow.</span>
            </h2>
            <p className="mt-4 text-lg text-cd-ink/70">
              This is what scaling with Count Down looks like. The more shoppers love your products,
              the bigger your wholesale orders get — fast.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GROWTH_STEPS.map((step, i) => (
              <div
                key={step.week}
                className="relative overflow-hidden rounded-3xl border-2 border-cd-ink bg-white p-6 shadow-hard-sm"
              >
                <span className="font-condensed text-lg tracking-widest text-cd-ink/50">{step.week}</span>
                <div className="mt-3 flex items-end gap-1.5">
                  <span className="font-display text-5xl leading-none text-cd-ink">{step.qty}</span>
                </div>
                <span className="text-sm text-cd-ink/50">{step.label} wholesale</span>
                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-cd-paper">
                  <div
                    className="h-full rounded-full bg-cd-yellow"
                    style={{ width: `${[8, 18, 70, 100][i]}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-cd-ink/60">
            This is how small vendors <strong className="text-cd-ink">expand to fulfill larger orders</strong> —
            one week at a time.
          </p>
        </div>
      </section>

      {/* TESTIMONIAL / SOCIAL PROOF PLACEHOLDER */}
      <section className="container px-4 py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-condensed text-xl tracking-[0.3em] text-cd-yellowDeep">
            YOU'RE IN GOOD COMPANY
          </span>
          <h2 className="mt-3 font-display text-4xl text-cd-ink md:text-5xl">
            Built for entrepreneurs,{" "}
            <span className="cd-underline">by entrepreneurs.</span>
          </h2>
          <p className="mt-4 text-lg text-cd-ink/70">
            Count Down was founded to help small business owners like you get more eyes on great
            products. We understand the hustle because we live it.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {[
              "We don't just house products — our sales team actively sells and markets every item.",
              "Our model is designed for rapid scaling — small vendors grow into big suppliers.",
              "Limited supply strategy means your products sell out, creating urgency and demand.",
              "Transparent wholesale process: you bake, we buy, customers love it. Simple.",
            ].map((text, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-2xl border-2 border-cd-ink/15 bg-white p-5 text-left"
              >
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-cd-yellowDeep" />
                <span className="text-sm font-semibold text-cd-ink/75">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t-4 border-cd-ink bg-cd-yellow">
        <div className="container flex flex-col items-center gap-6 px-4 py-16 text-center">
          <Mascot className="w-24" animated />
          <h2 className="max-w-3xl font-display text-4xl text-cd-ink md:text-5xl">
            Ready to get your products more eyes?
          </h2>
          <p className="max-w-xl text-cd-ink/75">
            Apply to become a Count Down vendor today. It only takes a few minutes and it's the first
            step to scaling your baked goods business.
          </p>
          <Link
            to="/apply"
            className="group inline-flex items-center gap-2 rounded-full border-2 border-cd-ink bg-cd-ink px-8 py-4 font-extrabold uppercase tracking-wide text-white shadow-hard transition-transform hover:-translate-y-1"
          >
            Apply to become a vendor
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <p className="text-sm text-cd-ink/60">
            Prefer to talk first? Email us at{" "}
            <a href={`mailto:${BRAND.email}`} className="font-bold text-cd-ink underline">
              {BRAND.email}
            </a>
          </p>
        </div>
      </section>
    </Layout>
  );
}
