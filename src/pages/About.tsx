import { Link } from "react-router-dom";
import { ArrowRight, Eye, HandHeart, Rocket, Store } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Mascot } from "@/components/Mascot";
import { BRAND } from "@/lib/brand";

const PILLARS = [
  {
    icon: Store,
    title: "A storefront for local makers",
    text: "Count Down brings together local businesses, specialty vendors, and unique brands under one roof at Augusta Mall.",
  },
  {
    icon: Eye,
    title: "More eyes on great products",
    text: "We give vendors visibility, community, and opportunity — putting hand-made goods in front of real shoppers every day.",
  },
  {
    icon: HandHeart,
    title: "Vendor-first, always",
    text: "We buy products wholesale from approved vendors so you get paid for what you make — no shelf fees, no guessing.",
  },
  {
    icon: Rocket,
    title: "Built to scale together",
    text: "As Count Down grows, your wholesale orders grow. We win when our vendors win.",
  },
];

export default function About() {
  return (
    <Layout>
      <section className="cd-grid-paper border-b-4 border-cd-ink">
        <div className="container grid items-center gap-10 px-4 py-16 md:py-20 lg:grid-cols-[1fr_auto]">
          <div className="animate-fade-up">
            <span className="font-condensed text-xl tracking-[0.3em] text-cd-yellowDeep">ABOUT COUNT DOWN</span>
            <h1 className="mt-3 font-display text-5xl leading-[0.95] text-cd-ink md:text-6xl">
              A community of vendors. <br />
              <span className="cd-underline">A destination for you.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cd-ink/70">
              Count Down is a curated marketplace built around one simple belief:
              <strong className="text-cd-ink"> great products deserve more eyes.</strong> We help
              local vendors grow through visibility, community, and opportunity — starting with the
              best baked goods in {BRAND.location}.
            </p>
          </div>
          <Mascot className="mx-auto w-44 animate-float md:w-52" animated />
        </div>
      </section>

      {/* MISSION */}
      <section className="container px-4 py-16">
        <div className="grid gap-6 sm:grid-cols-2">
          {PILLARS.map((p) => (
            <div
              key={p.title}
              className="rounded-3xl border-2 border-cd-ink bg-white p-7 shadow-hard-sm transition-transform hover:-translate-y-1"
            >
              <div className="grid h-14 w-14 place-items-center rounded-2xl border-2 border-cd-ink bg-cd-yellow">
                <p.icon className="h-7 w-7 text-cd-ink" strokeWidth={2.4} />
              </div>
              <h3 className="mt-5 font-display text-2xl text-cd-ink">{p.title}</h3>
              <p className="mt-2 text-cd-ink/65">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-y-4 border-cd-ink bg-cd-ink py-16 text-white md:py-20">
        <div className="container px-4">
          <h2 className="text-center font-display text-4xl md:text-5xl">
            How <span className="text-cd-yellow">Count Down</span> works
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              { step: "01", title: "Apply & get approved", text: "Vendors submit their products, licensing, and kitchen details. We review and approve the best." },
              { step: "02", title: "We buy wholesale", text: "Count Down purchases your baked goods wholesale — you get paid up front for what you make." },
              { step: "03", title: "We sell. You scale.", text: "We sell to shoppers in limited supply. As demand grows, your orders grow with us." },
            ].map((s) => (
              <div key={s.step} className="relative rounded-3xl border-2 border-cd-yellow/40 bg-white/[0.04] p-7">
                <span className="font-display text-6xl text-cd-yellow/30">{s.step}</span>
                <h3 className="mt-2 font-display text-2xl">{s.title}</h3>
                <p className="mt-2 text-white/65">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container px-4 py-16">
        <div className="flex flex-col items-center gap-6 rounded-[2rem] border-4 border-cd-ink bg-cd-yellow px-6 py-12 text-center shadow-hard">
          <h2 className="max-w-2xl font-display text-3xl text-cd-ink md:text-4xl">
            Want your products under the Count Down roof?
          </h2>
          <Link
            to="/apply"
            className="group inline-flex items-center gap-2 rounded-full border-2 border-cd-ink bg-cd-ink px-8 py-4 font-extrabold uppercase tracking-wide text-white transition-transform hover:-translate-y-1"
          >
            Apply to become a vendor
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
