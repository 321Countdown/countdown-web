import { Component, type ReactNode, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Heart,
  MapPin,
  Building2,
  Truck,
  TrendingUp,
  Globe,
  Loader2,
} from "lucide-react";
import { Layout } from "@/components/Layout";
import { Mascot } from "@/components/Mascot";
import { BRAND } from "@/lib/brand";

// ─── Error boundary to catch runtime crashes ────────────────────────────────

class DonationErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-cd-ink text-white">
          <div className="p-8 text-center">
            <h1 className="mb-4 font-bold text-3xl text-cd-yellow">
              Something went wrong
            </h1>
            <p className="mb-4 text-white/60">
              {this.state.error?.message ?? "Unknown error"}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="rounded-full border-2 border-cd-yellow bg-cd-yellow px-6 py-3 font-extrabold uppercase text-cd-ink"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ─── Donation amounts ────────────────────────────────────────────────────────

const DONATION_AMOUNTS = [
  { value: 5, label: "$5", description: "Fuel the mission" },
  { value: 10, label: "$10", description: "Help us grow" },
  { value: 25, label: "$25", description: "Sponsor a shelf" },
  { value: 50, label: "$50", description: "Support logistics" },
  { value: 100, label: "$100", description: "Champion expansion" },
] as const;

// ─── Where your money goes ───────────────────────────────────────────────────

const IMPACT_CARDS = [
  {
    icon: Building2,
    title: "New City Locations",
    text: "Every dollar brings us closer to opening Count Down in another city. Rent, permits, and build-out costs are our biggest expansion expense.",
  },
  {
    icon: Globe,
    title: "Vendor Shelf Space",
    text: "More shelf space means more local vendors can sell through Count Down. Your donation literally creates room for small businesses to grow.",
  },
  {
    icon: Truck,
    title: "Logistics & Operations",
    text: "From stocking inventory to running the sales counter, operational costs keep the marketplace humming day to day.",
  },
  {
    icon: TrendingUp,
    title: "Compounding Growth",
    text: "Each new location multiplies our impact — more vendors, more customers, more eyes on great products. Your donation today fuels exponential growth tomorrow.",
  },
] as const;

// ─── Vision roadmap ──────────────────────────────────────────────────────────

const VISION_STEPS = [
  {
    step: "01",
    title: "Augusta Mall, Georgia",
    subtitle: "Our home base",
    active: true,
  },
  {
    step: "02",
    title: "Next City",
    subtitle: "Expanding outward",
    active: false,
  },
  {
    step: "03",
    title: "Across the Country",
    subtitle: "A Count Down in every city, Lord willing",
    active: false,
  },
] as const;

// ─── Page content ───────────────────────────────────────────────────────────

function DonationsInner() {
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
          cancelUrl: `${window.location.origin}/donations`,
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
      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <section className="cd-grid-paper relative overflow-hidden border-b-4 border-cd-ink bg-cd-ink text-white">
        <div className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-cd-yellow/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-cd-yellow/10 blur-3xl" />
        <div className="container grid items-center gap-10 px-4 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-cd-yellow/40 bg-white/[0.06] px-4 py-1.5 font-extrabold text-xs uppercase tracking-widest text-cd-yellow">
              <Heart className="h-3.5 w-3.5" />
              Support the mission
            </span>
            <h1 className="mt-6 font-display text-5xl leading-[0.92] text-white sm:text-6xl md:text-7xl">
              Count Down{" "}
              <span className="text-cd-yellow">donations</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
              Count Down donations allow Count Down to, Lord willing, come to a
              city near you. Help Count Down grow — every dollar fuels
              expansion, supports local vendors, and brings great products to
              more communities.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#donate-form"
                className="group inline-flex items-center gap-2 rounded-full border-2 border-cd-yellow bg-cd-yellow px-7 py-3.5 font-extrabold uppercase tracking-wide text-cd-ink shadow-hard transition-transform hover:-translate-y-1"
              >
                Make a donation
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 px-7 py-3.5 font-extrabold uppercase tracking-wide text-white transition-colors hover:border-white/60 hover:bg-white/10"
              >
                Get in touch
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xs">
            <div className="absolute inset-0 -rotate-3 rounded-[2rem] border-4 border-cd-yellow/40 bg-cd-yellow/20" />
            <div className="relative grid place-items-center rounded-[2rem] border-4 border-cd-yellow/40 bg-white/[0.04] p-8">
              <Mascot className="w-48 drop-shadow-xl" animated />
              <p className="mt-3 text-center font-condensed text-xl tracking-widest text-cd-yellow">
                Help us grow!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Donation form — up front ───────────────────────────────────── */}
      <section
        id="donate-form"
        className="container max-w-2xl px-4 py-16 md:py-24"
      >
        <div className="mx-auto text-center">
          <span className="font-condensed text-xl tracking-[0.3em] text-cd-yellowDeep">
            MAKE A DONATION
          </span>
          <h2 className="mt-3 font-display text-4xl text-cd-ink md:text-5xl">
            Choose your{" "}
            <span className="cd-underline">amount.</span>
          </h2>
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
              <div
                className={`font-display text-3xl ${
                  selectedAmount === opt.value * 100 && customAmount === ""
                    ? "text-cd-ink"
                    : "text-cd-ink"
                }`}
              >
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

      {/* ── Where Your Money Goes ───────────────────────────────────────── */}
      <section className="container px-4 py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-condensed text-xl tracking-[0.3em] text-cd-yellowDeep">
            YOUR IMPACT
          </span>
          <h2 className="mt-3 font-display text-4xl text-cd-ink md:text-5xl">
            Where your money{" "}
            <span className="cd-underline">goes.</span>
          </h2>
          <p className="mt-4 text-lg text-cd-ink/70">
            Every donation directly funds Count Down's expansion — from opening
            new locations to stocking more local products.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {IMPACT_CARDS.map((card, i) => (
            <div
              key={card.title}
              className="group rounded-3xl border-2 border-cd-ink bg-white p-6 shadow-hard-sm transition-transform hover:-translate-y-1"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl border-2 border-cd-ink bg-cd-yellow">
                <card.icon className="h-6 w-6 text-cd-ink" strokeWidth={2.2} />
              </div>
              <h3 className="mt-4 font-display text-xl text-cd-ink">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cd-ink/65">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── The Vision ──────────────────────────────────────────────────── */}
      <section className="border-y-4 border-cd-ink bg-cd-ink py-16 text-white md:py-24">
        <div className="container px-4">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-condensed text-xl tracking-[0.3em] text-cd-yellow">
              THE VISION
            </span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">
              Lord willing, a Count Down{" "}
              <span className="text-cd-yellow">in every city.</span>
            </h2>
            <p className="mt-4 text-white/70">
              With your support, here's the roadmap we're building toward.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {VISION_STEPS.map((step) => (
              <div
                key={step.step}
                className={`relative overflow-hidden rounded-3xl border-2 p-7 ${
                  step.active
                    ? "border-cd-yellow bg-cd-yellow/10"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              >
                <span
                  className={`font-display text-6xl ${
                    step.active ? "text-cd-yellow" : "text-white/20"
                  }`}
                >
                  {step.step}
                </span>
                <h3 className="mt-4 font-display text-2xl text-white">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm text-white/50">{step.subtitle}</p>
                {step.active && (
                  <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-cd-yellow/40 bg-cd-yellow/10 px-3 py-1 font-bold text-xs uppercase tracking-widest text-cd-yellow">
                    <MapPin className="h-3 w-3" />
                    Now open
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ──────────────────────────────────────────────────── */}
      <section className="border-t-4 border-cd-ink bg-cd-yellow">
        <div className="container flex flex-col items-center gap-6 px-4 py-16 text-center">
          <Mascot className="w-24" animated />
          <h2 className="max-w-2xl font-display text-4xl text-cd-ink md:text-5xl">
            Together, we bring great products{" "}
            <span className="cd-underline">to more eyes.</span>
          </h2>
          <p className="max-w-xl text-cd-ink/75">
            Your donation fuels Count Down's expansion, supports local vendors,
            and builds community — one city at a time, Lord willing.
          </p>
          <a
            href="#donate-form"
            className="group inline-flex items-center gap-2 rounded-full border-2 border-cd-ink bg-cd-ink px-8 py-4 font-extrabold uppercase tracking-wide text-white shadow-hard transition-transform hover:-translate-y-1"
          >
            Make a donation
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </section>
    </Layout>
  );
}

// ─── Export ──────────────────────────────────────────────────────────────────

export default function Donations() {
  return (
    <DonationErrorBoundary>
      <DonationsInner />
    </DonationErrorBoundary>
  );
}
