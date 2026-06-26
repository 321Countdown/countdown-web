import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  MessageCircle,
  Smile,
  Heart,
  Sparkles,
  MapPin,
  Calendar,
  Clock,
  PartyPopper,
  Loader2,
  AlertTriangle,
} from "lucide-react";
import { Layout } from "@/components/Layout";
import { Mascot } from "@/components/Mascot";
import { BRAND, GREETER_IMAGE } from "@/lib/brand";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

type YesNo = "yes" | "no" | "";

type FormState = {
  name: string;
  email: string;
  phone: string;
  location: string;
  age: string;
  availability: string;
  enjoysConversations: YesNo;
  goodFit: YesNo;
  firstTimeJob: YesNo;
  comfortableStanding: YesNo;
  reliableTransport: YesNo;
  availableWeekends: YesNo;
  comfortableWelcoming: YesNo;
  message: string;
};

const EMPTY: FormState = {
  name: "",
  email: "",
  phone: "",
  location: "",
  age: "",
  availability: "",
  enjoysConversations: "",
  goodFit: "",
  firstTimeJob: "",
  comfortableStanding: "",
  reliableTransport: "",
  availableWeekends: "",
  comfortableWelcoming: "",
  message: "",
};

const CHECKLIST_QUESTIONS: { key: keyof FormState; label: string }[] = [
  { key: "enjoysConversations", label: "Do you enjoy conversations with people?" },
  { key: "goodFit", label: "Do you feel you'd be a good fit in the Count Down community as a Greeter?" },
  { key: "firstTimeJob", label: "Is this your first time doing a job like this?" },
  { key: "comfortableStanding", label: "Are you comfortable standing for extended periods?" },
  { key: "reliableTransport", label: "Do you have reliable transportation?" },
  { key: "availableWeekends", label: "Are you available on weekends?" },
  { key: "comfortableWelcoming", label: "Are you comfortable welcoming and directing customers?" },
];

const inputClass =
  "w-full rounded-xl border-2 border-cd-ink bg-white px-4 py-3 text-cd-ink outline-none transition-shadow placeholder:text-cd-ink/40 focus:shadow-hard-sm";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-extrabold uppercase tracking-wide text-cd-ink">
        {label} {required && <span className="text-cd-yellowDeep">*</span>}
      </span>
      {children}
    </label>
  );
}

function QuoteCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border-2 border-cd-ink/15 bg-cd-paper p-6">
      <p className="text-base leading-relaxed text-cd-ink/80 italic">{children}</p>
    </div>
  );
}

function FitCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}) {
  return (
    <div className="group rounded-2xl border-2 border-cd-ink bg-white p-6 shadow-hard-sm transition-transform hover:-translate-y-1">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-cd-yellow">
        <Icon className="h-7 w-7 text-cd-ink" />
      </div>
      <h3 className="mt-4 text-center font-display text-xl text-cd-ink">{title}</h3>
      <p className="mt-2 text-center text-sm leading-relaxed text-cd-ink/70">{description}</p>
    </div>
  );
}

export default function Greeters() {
  const { toast } = useToast();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!form.name || !form.email || !form.location) {
      toast({
        title: "Almost there!",
        description: "Please fill in your name, email, and location at minimum.",
      });
      return;
    }

    setSubmitting(true);
    const { error: submitError } = await supabase.from("greeter_applications").insert({
      name: form.name,
      email: form.email,
      phone: form.phone || null,
      location: form.location,
      age: form.age || null,
      availability: form.availability || null,
      enjoys_conversations: form.enjoysConversations || null,
      good_fit: form.goodFit || null,
      first_time_job: form.firstTimeJob || null,
      comfortable_standing: form.comfortableStanding || null,
      reliable_transport: form.reliableTransport || null,
      available_weekends: form.availableWeekends || null,
      comfortable_welcoming: form.comfortableWelcoming || null,
      message: form.message || null,
    });

    if (submitError) {
      setSubmitting(false);
      setError(submitError.message);
      toast({
        title: "Something went wrong",
        description: "We couldn't save your application. Please try again.",
        variant: "destructive",
      });
      return;
    }

    // Fire-and-forget email notification — don't block the user on this
    const functionsUrl = import.meta.env.EXPO_PUBLIC_RORK_FUNCTIONS_URL;
    if (functionsUrl) {
      fetch(`${functionsUrl}/notify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "greeter",
          name: form.name,
          email: form.email,
          phone: form.phone || undefined,
          location: form.location,
          message: form.message || undefined,
        }),
      }).catch(() => {});
    }

    setSubmitting(false);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (submitted) {
    return (
      <Layout>
        <section className="cd-grid-paper grid min-h-[70vh] place-items-center px-4 py-20">
          <div className="w-full max-w-lg animate-pop rounded-[2rem] border-4 border-cd-ink bg-white p-10 text-center shadow-hard">
            <Mascot className="mx-auto w-28" animated />
            <PartyPopper className="mx-auto mt-2 h-8 w-8 text-cd-yellowDeep" />
            <h1 className="mt-3 font-display text-4xl text-cd-ink">Application received!</h1>
            <p className="mt-3 text-cd-ink/70">
              Thanks, {form.name || "friend"}! The Count Down team will review your application
              and reach out to <strong className="text-cd-ink">{form.email}</strong> soon.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/"
                className="rounded-full border-2 border-cd-ink bg-cd-yellow px-6 py-3 font-extrabold uppercase tracking-wide text-cd-ink shadow-hard-sm transition-transform hover:-translate-y-0.5"
              >
                Back home
              </Link>
              <Link
                to="/about"
                className="rounded-full border-2 border-cd-ink bg-white px-6 py-3 font-extrabold uppercase tracking-wide text-cd-ink transition-colors hover:bg-cd-ink hover:text-white"
              >
                About Count Down
              </Link>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero */}
      <section className="border-b-4 border-cd-ink bg-cd-ink py-14 text-white">
        <div className="container px-4 text-center">
          <span className="font-condensed text-xl tracking-[0.3em] text-cd-yellow">
            JOIN THE TEAM
          </span>
          <h1 className="mx-auto mt-3 max-w-3xl font-display text-5xl leading-[0.95] md:text-6xl">
            Become a <span className="text-cd-yellow">Count Down</span> Greeter
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-white/70">
            The face of Count Down. You're the first person customers see — and the reason they
            come back.
          </p>
        </div>
      </section>

      {/* What is a Greeter + Why It Matters */}
      <section className="container px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            {/* Left: image */}
            <div className="relative overflow-hidden rounded-[2rem] border-4 border-cd-ink shadow-hard">
              <img
                src={GREETER_IMAGE}
                alt="Count Down Greeter"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-cd-ink/90 to-transparent p-6">
                <p className="font-condensed text-xl tracking-wide text-cd-yellow">
                  AUGUSTA MALL · {BRAND.name}
                </p>
              </div>
            </div>

            {/* Right: message */}
            <div className="space-y-6">
              <h2 className="font-display text-4xl leading-[1.05] text-cd-ink">
                More than just{" "}
                <span className="cd-underline">a smile.</span>
              </h2>
              <p className="text-lg leading-relaxed text-cd-ink/70">
                Count Down Greeters are the heartbeat of our store. You're not just standing at
                the door — you're welcoming people into an experience. You set the energy, spark
                conversations, and make every person who walks in feel like they belong.
              </p>


            </div>
          </div>
        </div>
      </section>

      {/* Would You Be a Good Fit? */}
      <section className="border-t-4 border-cd-yellow bg-cd-paper py-16">
        <div className="container px-4">
          <div className="mx-auto max-w-4xl text-center">
            <span className="font-condensed text-lg tracking-[0.2em] text-cd-ink/50">
              IS THIS YOU?
            </span>
            <h2 className="mt-2 font-display text-5xl leading-[1.05] text-cd-ink">
              You might be a <span className="cd-underline">perfect fit</span> if…
            </h2>
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-3">
            <FitCard
              icon={MessageCircle}
              title="You Love Talking to People"
              description="Conversations energize you. You can chat with anyone — kids, parents, seniors — and make them feel heard."
            />
            <FitCard
              icon={Smile}
              title="You Light Up a Room"
              description="Your energy is infectious. When you're around, people smile more, laugh more, and feel welcome."
            />
            <FitCard
              icon={Heart}
              title="You Genuinely Care"
              description="You remember faces and names. You ask how someone's day is going — and you actually listen to the answer."
            />
          </div>

          <div className="mx-auto mt-6 grid max-w-4xl gap-5 sm:grid-cols-2">
            <FitCard
              icon={Sparkles}
              title="You're a Natural Connector"
              description="You notice when someone looks lost or unsure, and you step in — not to sell, but to help. That's the Count Down way."
            />
            <div className="rounded-2xl border-2 border-dashed border-cd-ink/30 bg-white/60 p-6">
              <h3 className="text-center font-display text-xl text-cd-ink">
                <span className="cd-tape rounded-md px-3 py-0.5 text-base">
                  DO YOU FEEL LIKE YOU'D BE A GOOD FIT?
                </span>
              </h3>
              <p className="mt-4 text-center text-sm leading-relaxed text-cd-ink/70">
                Do you enjoy conversations with people? Do you want to be part of a community
                that's all about great products, great energy, and making every customer feel
                like family? If any of this sounds like you — hit that apply button below. We
                want to meet you.
              </p>
              <p className="mt-3 text-center font-bold text-cd-ink">
                The Count Down community is waiting for its next Greeter. Could it be you?
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Be a Greeter at Count Down */}
      <section className="container px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center font-display text-4xl text-cd-ink">
            Why <span className="cd-underline">Count Down?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg leading-relaxed text-cd-ink/70">
            We're not just another retail job. Count Down is building something special in
            Augusta Mall — a place where quality products meet real community. As a Greeter,
            you're on the front line of that mission.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              {
                title: "Be Part of Something New",
                desc: "Count Down is growing. You'll be one of the first faces customers associate with our brand — and you'll grow with us.",
              },
              {
                title: "Flexible & Fun",
                desc: "We believe work should feel good. You'll be in a high-energy environment surrounded by amazing products and great people.",
              },
              {
                title: "Community Matters",
                desc: "We're locally rooted in Augusta. You'll meet your neighbors, build real relationships, and become a familiar face in the mall.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border-2 border-cd-ink bg-white p-5 shadow-hard-sm"
              >
                <h3 className="font-display text-lg text-cd-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cd-ink/65">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply to Join Form */}
      <section className="border-t-4 border-cd-yellow bg-cd-paper py-16" id="apply">
        <div className="container px-4">
          <div className="mx-auto max-w-4xl text-center">
            <span className="font-condensed text-lg tracking-[0.2em] text-cd-ink/50">
              READY TO JOIN?
            </span>
            <h2 className="mt-2 font-display text-5xl leading-[1.05] text-cd-ink">
              Apply to <span className="cd-underline">Join the Team</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-cd-ink/70">
              Think you'd be a great Count Down Greeter? Fill out the quick form below and we'll
              be in touch.
            </p>
          </div>

          <form
            onSubmit={onSubmit}
            className="mx-auto mt-10 max-w-2xl space-y-6 rounded-[2rem] border-2 border-cd-ink bg-white p-6 shadow-hard-sm sm:p-9"
          >
            {error && (
              <div className="flex items-center gap-3 rounded-xl border-2 border-red-500 bg-red-50 p-4 text-sm font-semibold text-red-700">
                <AlertTriangle className="h-5 w-5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full Name" required>
                <input
                  className={inputClass}
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Your full name"
                />
              </Field>
              <Field label="Email" required>
                <input
                  type="email"
                  className={inputClass}
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="you@email.com"
                />
              </Field>
              <Field label="Phone Number">
                <input
                  type="tel"
                  className={inputClass}
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  placeholder="(555) 123-4567"
                />
              </Field>
              <Field label="Location" required>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cd-ink/30" />
                  <input
                    className={`${inputClass} pl-10`}
                    value={form.location}
                    onChange={(e) => update("location", e.target.value)}
                    placeholder="City / area you live in"
                  />
                </div>
              </Field>
              <Field label="Age">
                <input
                  className={inputClass}
                  value={form.age}
                  onChange={(e) => update("age", e.target.value)}
                  placeholder="Your age"
                />
              </Field>
              <Field label="Availability">
                <div className="relative">
                  <Clock className="absolute left-3 top-3 h-4 w-4 text-cd-ink/30" />
                  <input
                    className={`${inputClass} pl-10`}
                    value={form.availability}
                    onChange={(e) => update("availability", e.target.value)}
                    placeholder="Days & times you're available (e.g. Mon–Fri afternoons)"
                  />
                </div>
              </Field>
            </div>

            {/* Greeter Fit Checklist */}
            <div className="space-y-2.5 rounded-2xl border-2 border-dashed border-cd-ink/30 bg-cd-paper p-5">
              <p className="mb-3 text-xs font-extrabold uppercase tracking-widest text-cd-ink/40">
                Greeter Checklist
              </p>

              {CHECKLIST_QUESTIONS.map((q) => (
                <div
                  key={q.key}
                  className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="text-sm font-bold text-cd-ink">{q.label}</span>
                  <div className="flex gap-2">
                    {(["yes", "no"] as const).map((opt) => {
                      const active = form[q.key] === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => update(q.key, opt)}
                          className={`min-w-[64px] rounded-full border-2 border-cd-ink px-4 py-1.5 text-sm font-extrabold uppercase tracking-wide transition-colors ${
                            active
                              ? "bg-cd-yellow text-cd-ink"
                              : "bg-white text-cd-ink/60 hover:bg-cd-yellow/30"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <Field label="Tell Us About Yourself">
              <textarea
                className={`${inputClass} min-h-28 resize-y`}
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                placeholder="Why do you want to be a Count Down Greeter? What makes you great with people? Share anything that helps us get to know you."
              />
            </Field>

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-cd-ink bg-cd-yellow px-8 py-4 font-display text-2xl text-cd-ink shadow-hard transition-transform hover:-translate-y-1 active:translate-y-0 disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-6 w-6 animate-spin" />
                  Submitting…
                </>
              ) : (
                "Apply to Join"
              )}
            </button>
            <p className="text-center text-xs text-cd-ink/50">
              Prefer email? Reach us directly at{" "}
              <a
                href={`mailto:${BRAND.email}`}
                className="font-bold text-cd-ink underline"
              >
                {BRAND.email}
              </a>
            </p>
          </form>
        </div>
      </section>
    </Layout>
  );
}
