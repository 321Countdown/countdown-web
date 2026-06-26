import { useState, type FormEvent, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Upload, X, PartyPopper, Loader2, AlertTriangle } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Mascot } from "@/components/Mascot";
import { BRAND } from "@/lib/brand";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

type YesNo = "yes" | "no" | "";

type FormState = {
  businessName: string;
  ownerName: string;
  phone: string;
  email: string;
  productDescription: string;
  sellsBakedGoods: YesNo;
  hasLicense: YesNo;
  hasInsurance: YesNo;
  commercialKitchen: YesNo;
  foodHandlerPermit: YesNo;
  currentlySelling: YesNo;
  message: string;
};

const EMPTY: FormState = {
  businessName: "",
  ownerName: "",
  phone: "",
  email: "",
  productDescription: "",
  sellsBakedGoods: "",
  hasLicense: "",
  hasInsurance: "",
  commercialKitchen: "",
  foodHandlerPermit: "",
  currentlySelling: "",
  message: "",
};

const YESNO_QUESTIONS: { key: keyof FormState; label: string; detail?: string }[] = [
  { key: "sellsBakedGoods", label: "Do you sell baked goods?" },
  { key: "hasLicense", label: "Do you have a business license?" },
  { key: "hasInsurance", label: "Do you have insurance?" },
  { key: "commercialKitchen", label: "Are your products made in a commercial kitchen?" },
  { key: "foodHandlerPermit", label: "Do you have an accredited food handler permit?" },
  { key: "currentlySelling", label: "Are you currently selling your products?" },
];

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

function ChecklistSection({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-2.5 rounded-2xl border-2 border-dashed border-cd-ink/30 bg-cd-paper/50 p-5">
      <p className="mb-3 text-xs font-extrabold uppercase tracking-widest text-cd-ink/40">
        Vendor Checklist
      </p>
      {children}
    </div>
  );
}

const inputClass =
  "w-full rounded-xl border-2 border-cd-ink bg-white px-4 py-3 text-cd-ink outline-none transition-shadow placeholder:text-cd-ink/40 focus:shadow-hard-sm";

export default function Apply() {
  const { toast } = useToast();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [photos, setPhotos] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handlePhotos = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const names = Array.from(files).map((f) => f.name);
    setPhotos((prev) => [...prev, ...names].slice(0, 8));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!form.businessName || !form.ownerName || !form.phone || !form.email) {
      toast({
        title: "Almost there!",
        description: "Please fill in your business name, owner name, phone, and email.",
      });
      return;
    }

    setSubmitting(true);
    const { error: submitError } = await supabase.from("vendor_applications").insert({
      business_name: form.businessName,
      owner_name: form.ownerName,
      phone: form.phone,
      email: form.email,
      product_description: form.productDescription || null,
      sells_baked_goods: form.sellsBakedGoods || null,
      has_business_license: form.hasLicense || null,
      has_insurance: form.hasInsurance || null,
      commercial_kitchen: form.commercialKitchen || null,
      food_handler_permit: form.foodHandlerPermit || null,
      currently_selling: form.currentlySelling || null,
      message: form.message || null,
      photo_filenames: photos.length > 0 ? photos : null,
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
          type: "vendor",
          name: form.ownerName,
          email: form.email,
          phone: form.phone || undefined,
          businessName: form.businessName,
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
              Thanks, {form.ownerName || "vendor"}! The Count Down team will review your
              application and reach out to <strong className="text-cd-ink">{form.email}</strong> soon.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/"
                className="rounded-full border-2 border-cd-ink bg-cd-yellow px-6 py-3 font-extrabold uppercase tracking-wide text-cd-ink shadow-hard-sm transition-transform hover:-translate-y-0.5"
              >
                Back home
              </Link>
              <Link
                to="/baked-goods"
                className="rounded-full border-2 border-cd-ink bg-white px-6 py-3 font-extrabold uppercase tracking-wide text-cd-ink transition-colors hover:bg-cd-ink hover:text-white"
              >
                See what we carry
              </Link>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="border-b-4 border-cd-ink bg-cd-ink py-14 text-white">
        <div className="container px-4 text-center">
          <span className="font-condensed text-xl tracking-[0.3em] text-cd-yellow">VENDOR APPLICATION</span>
          <h1 className="mx-auto mt-3 max-w-3xl font-display text-5xl leading-[0.95] md:text-6xl">
            Apply to become a <span className="text-cd-yellow">Count Down</span> vendor
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-white/70">
            Tell us about your business and your baked goods. It only takes a few minutes — and it's
            the first step to growing with Count Down.
          </p>
        </div>
      </section>

      <section className="container px-4 py-14">
        <form
          onSubmit={onSubmit}
          className="mx-auto max-w-2xl space-y-6 rounded-[2rem] border-2 border-cd-ink bg-white p-6 shadow-hard-sm sm:p-9"
        >
          {/* Error banner */}
          {error && (
            <div className="flex items-center gap-3 rounded-xl border-2 border-red-500 bg-red-50 p-4 text-sm font-semibold text-red-700">
              <AlertTriangle className="h-5 w-5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Business Name" required>
              <input
                className={inputClass}
                value={form.businessName}
                onChange={(e) => update("businessName", e.target.value)}
                placeholder="Sweet Street Bakery"
              />
            </Field>
            <Field label="Owner Name" required>
              <input
                className={inputClass}
                value={form.ownerName}
                onChange={(e) => update("ownerName", e.target.value)}
                placeholder="Your full name"
              />
            </Field>
            <Field label="Phone Number" required>
              <input
                type="tel"
                className={inputClass}
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                placeholder="(555) 123-4567"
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
          </div>

          <Field label="Product Description">
            <textarea
              className={`${inputClass} min-h-28 resize-y`}
              value={form.productDescription}
              onChange={(e) => update("productDescription", e.target.value)}
              placeholder="Tell us what you make — flavors, specialties, what makes your baked goods stand out."
            />
          </Field>

          <ChecklistSection>
            {YESNO_QUESTIONS.map((q) => (
              <div key={q.key} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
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
                          active ? "bg-cd-yellow text-cd-ink" : "bg-white text-cd-ink/60 hover:bg-cd-yellow/30"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </ChecklistSection>

          <Field label="Upload Product Photos">
            <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-cd-ink/40 bg-cd-paper px-4 py-8 text-center transition-colors hover:border-cd-ink hover:bg-cd-yellow/20">
              <Upload className="h-7 w-7 text-cd-ink/60" />
              <span className="text-sm font-semibold text-cd-ink">
                Click to upload up to 8 photos
              </span>
              <span className="text-xs text-cd-ink/50">JPG or PNG of your baked goods</span>
              <input type="file" accept="image/*" multiple className="hidden" onChange={handlePhotos} />
            </label>
            {photos.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {photos.map((name, i) => (
                  <span
                    key={`${name}-${i}`}
                    className="inline-flex items-center gap-1.5 rounded-full border-2 border-cd-ink bg-white px-3 py-1 text-xs font-semibold text-cd-ink"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-cd-yellowDeep" />
                    {name.length > 22 ? `${name.slice(0, 22)}…` : name}
                    <button
                      type="button"
                      aria-label={`Remove ${name}`}
                      onClick={() => setPhotos((prev) => prev.filter((_, idx) => idx !== i))}
                    >
                      <X className="h-3.5 w-3.5 text-cd-ink/50 hover:text-cd-ink" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </Field>

          <Field label="Message / Questions">
            <textarea
              className={`${inputClass} min-h-24 resize-y`}
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              placeholder="Anything else you'd like the Count Down team to know?"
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
              "Submit Application"
            )}
          </button>
          <p className="text-center text-xs text-cd-ink/50">
            Prefer email? Reach us directly at{" "}
            <a href={`mailto:${BRAND.email}`} className="font-bold text-cd-ink underline">
              {BRAND.email}
            </a>
          </p>
        </form>
      </section>
    </Layout>
  );
}
