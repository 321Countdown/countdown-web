import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Heart } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Mascot } from "@/components/Mascot";

export default function DonationSuccess() {
  return (
    <Layout>
      <section className="cd-grid-paper relative overflow-hidden border-b-4 border-cd-ink bg-cd-ink text-white">
        <div className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-cd-yellow/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-cd-yellow/10 blur-3xl" />
        <div className="container flex flex-col items-center px-4 py-20 text-center md:py-32">
          <div className="animate-bounce-in mb-8 grid h-24 w-24 place-items-center rounded-full border-4 border-cd-yellow bg-cd-yellow/10">
            <CheckCircle className="h-12 w-12 text-cd-yellow" strokeWidth={2} />
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border-2 border-cd-yellow/40 bg-white/[0.06] px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-cd-yellow">
            <Heart className="h-3.5 w-3.5" />
            Thank you
          </span>

          <h1 className="mt-6 font-display text-5xl leading-[0.95] text-white sm:text-6xl md:text-7xl">
            Your donation{" "}
            <span className="text-cd-yellow">means the world.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            Thank you for supporting Count Down. Your generosity helps us bring
            our curated marketplace to more communities, Lord willing. You'll
            receive a confirmation email from Stripe shortly.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-cd-yellow bg-cd-yellow px-7 py-3.5 font-extrabold uppercase tracking-wide text-cd-ink shadow-hard transition-transform hover:-translate-y-1"
            >
              Back to home
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/donations"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 px-7 py-3.5 font-extrabold uppercase tracking-wide text-white transition-colors hover:border-white/60 hover:bg-white/10"
            >
              Donate again
            </Link>
          </div>

          <div className="mt-16">
            <Mascot className="w-32 animate-float" animated />
            <p className="mt-3 font-condensed text-xl tracking-widest text-cd-yellow">
              County is grateful!
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
