import { useState, useEffect, type FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import QRCode from "qrcode";
import {
  Lock,
  LogOut,
  Search,
  Store,
  Users,
  ChevronDown,
  ChevronUp,
  Loader2,
  AlertTriangle,
  RefreshCw,
  Calendar,
  Mail,
  Phone,
  MapPin,
  ClipboardList,
  Shield,
  Smartphone,
  QrCode,
  Copy,
  Check,
  HelpCircle,
} from "lucide-react";
import { Layout } from "@/components/Layout";
import { Logo } from "@/components/Logo";
import { BRAND } from "@/lib/brand";
import { supabase } from "@/integrations/supabase/client";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import { useToast } from "@/hooks/use-toast";
import type { Database } from "@/integrations/supabase/types";

const FUNCTIONS_URL =
  import.meta.env.EXPO_PUBLIC_RORK_FUNCTIONS_URL ||
  "https://countdown-vendor-hub-backend.rork.app";

// ─── Types ───────────────────────────────────────────────────────────────────

type VendorRow = Database["public"]["Tables"]["vendor_applications"]["Row"];
type GreeterRow = Database["public"]["Tables"]["greeter_applications"]["Row"];
type Tab = "vendors" | "greeters";

// ─── Helpers ─────────────────────────────────────────────────────────────────

const formatDate = (d: string | null): string => {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};

const inputClass =
  "w-full rounded-xl border-2 border-cd-ink bg-white px-4 py-3 text-cd-ink outline-none transition-shadow placeholder:text-cd-ink/40 focus:shadow-hard-sm";

// ─── Login — Step 1: Password ────────────────────────────────────────────────

function AdminLoginPassword() {
  const { submitPassword } = useAdminAuth();
  const { toast } = useToast();
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!password.trim()) {
      setError("Enter your admin password.");
      return;
    }
    setLoading(true);
    const result = await submitPassword(password.trim());
    setLoading(false);
    if (!result.ok) {
      setError(result.error ?? "Incorrect password.");
      toast({
        title: "Access denied",
        description: result.error ?? "The password you entered is incorrect.",
        variant: "destructive",
      });
    }
  };

  return (
    <Layout>
      <section className="cd-grid-paper grid min-h-[80vh] place-items-center px-4 py-20">
        <div className="w-full max-w-md animate-pop rounded-[2rem] border-4 border-cd-ink bg-white p-8 shadow-hard sm:p-10">
          {/* Shield icon */}
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-4 border-cd-ink bg-cd-yellow">
            <Shield className="h-9 w-9 text-cd-ink" />
          </div>

          <h1 className="mt-5 text-center font-display text-3xl text-cd-ink">
            Admin Access
          </h1>
          <p className="mt-2 text-center text-sm text-cd-ink/60">
            {BRAND.name} — applicant dashboard
          </p>

          {/* Step indicator */}
          <div className="mt-5 flex items-center justify-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-cd-ink bg-cd-yellow text-xs font-extrabold text-cd-ink">
              1
            </span>
            <span className="h-0.5 w-8 rounded-full bg-cd-yellow" />
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-cd-ink/20 text-xs font-extrabold text-cd-ink/30">
              2
            </span>
          </div>
          <p className="mt-2 text-center text-[10px] font-extrabold uppercase tracking-widest text-cd-ink/35">
            Step 1: Password
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {error && (
              <div className="flex items-center gap-2 rounded-xl border-2 border-red-400 bg-red-50 p-3 text-sm font-semibold text-red-600">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            <label className="block">
              <span className="mb-1.5 block text-sm font-extrabold uppercase tracking-wide text-cd-ink">
                Password
              </span>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cd-ink/30" />
                <input
                  type="password"
                  className={`${inputClass} pl-10`}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  autoFocus
                />
              </div>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-cd-ink bg-cd-yellow px-8 py-3.5 font-display text-xl text-cd-ink shadow-hard transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Lock className="h-5 w-5" />
              )}
              {loading ? "Verifying…" : "Continue"}
            </button>
          </form>
        </div>
      </section>
    </Layout>
  );
}

// ─── Login — Step 2: TOTP Code Entry ────────────────────────────────────────

function AdminLoginCode() {
  const { submitCode } = useAdminAuth();
  const { toast } = useToast();
  const [code, setCode] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [showSetup, setShowSetup] = useState<boolean>(false);
  const [totpSecret, setTotpSecret] = useState<string>("");
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [qrError, setQrError] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  // Fetch TOTP secret and generate QR code client-side
  useEffect(() => {
    if (!showSetup || totpSecret) return;

    fetch(`${FUNCTIONS_URL}/admin-totp-status`)
      .then((r) => r.json() as Promise<{ secret: string; qrUrl: string }>)
      .then((data) => {
        setTotpSecret(data.secret);
        // Build proper otpauth URI: otpauth://totp/ISSUER:ACCOUNT?secret=...&issuer=...
        const otpauthUri = `otpauth://totp/Count%20Down:Admin?secret=${data.secret}&issuer=Count%20Down`;
        // Generate QR code as data URL using the qrcode library
        QRCode.toDataURL(otpauthUri, {
          width: 200,
          margin: 2,
          color: { dark: "#111111", light: "#ffffff" },
          errorCorrectionLevel: "M",
        })
          .then((url: string) => setQrDataUrl(url))
          .catch(() => setQrError(true));
      })
      .catch(() => setQrError(true));
  }, [showSetup, totpSecret]);

  const handleCopySecret = () => {
    navigator.clipboard.writeText(totpSecret);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!code.trim() || code.trim().length !== 6) {
      setError("Enter the 6-digit code from your authenticator app.");
      return;
    }
    setLoading(true);
    const result = await submitCode(code.trim());
    setLoading(false);
    if (!result.ok) {
      setError(result.error ?? "Invalid code.");
      toast({
        title: "Verification failed",
        description: result.error ?? "The code you entered is incorrect or expired.",
        variant: "destructive",
      });
    }
  };

  return (
    <Layout>
      <section className="cd-grid-paper grid min-h-[80vh] place-items-center px-4 py-20">
        <div className="w-full max-w-md animate-pop rounded-[2rem] border-4 border-cd-ink bg-white p-8 shadow-hard sm:p-10">
          {/* Authenticator icon */}
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-4 border-cd-ink bg-cd-yellow">
            <Smartphone className="h-9 w-9 text-cd-ink" />
          </div>

          <h1 className="mt-5 text-center font-display text-3xl text-cd-ink">
            Verify Identity
          </h1>
          <p className="mt-2 text-center text-sm text-cd-ink/60">
            Enter the 6-digit code from your authenticator app
          </p>

          {/* Step indicator */}
          <div className="mt-5 flex items-center justify-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-cd-ink/20 bg-white text-xs font-extrabold text-cd-ink/30">
              ✓
            </span>
            <span className="h-0.5 w-8 rounded-full bg-cd-yellow" />
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-cd-ink bg-cd-yellow text-xs font-extrabold text-cd-ink">
              2
            </span>
          </div>
          <p className="mt-2 text-center text-[10px] font-extrabold uppercase tracking-widest text-cd-ink/35">
            Step 2: Authenticator Code
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {error && (
              <div className="flex items-center gap-2 rounded-xl border-2 border-red-400 bg-red-50 p-3 text-sm font-semibold text-red-600">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            <label className="block">
              <span className="mb-1.5 block text-sm font-extrabold uppercase tracking-wide text-cd-ink">
                6-Digit Code
              </span>
              <div className="relative">
                <Shield className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cd-ink/30" />
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  pattern="\d{6}"
                  autoComplete="one-time-code"
                  className={`${inputClass} pl-10 text-center text-2xl tracking-[0.3em] font-mono`}
                  value={code}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, "").slice(0, 6);
                    setCode(val);
                  }}
                  placeholder="000000"
                  autoFocus
                />
              </div>
            </label>

            <button
              type="submit"
              disabled={loading || code.length !== 6}
              className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-cd-ink bg-cd-yellow px-8 py-3.5 font-display text-xl text-cd-ink shadow-hard transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Shield className="h-5 w-5" />
              )}
              {loading ? "Verifying…" : "Sign In"}
            </button>
          </form>

          {/* First-time setup toggle */}
          <div className="mt-5 border-t-2 border-dashed border-cd-ink/15 pt-4">
            <button
              onClick={() => setShowSetup(!showSetup)}
              className="flex w-full items-center justify-center gap-2 text-xs font-bold uppercase tracking-wide text-cd-ink/45 transition-colors hover:text-cd-ink"
            >
              <HelpCircle className="h-3.5 w-3.5" />
              {showSetup ? "Hide setup help" : "First time? Set up authenticator"}
            </button>

            {showSetup && (
              <div className="mt-4 animate-pop space-y-4">
                <p className="text-center text-xs text-cd-ink/50">
                  Scan this QR code with Google Authenticator, Authy, or any TOTP app:
                </p>

                {/* QR Code */}
                <div className="flex justify-center">
                  {qrError ? (
                    <div className="flex h-44 w-44 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-red-200 bg-red-50">
                      <AlertTriangle className="h-6 w-6 text-red-400" />
                      <p className="text-center text-[10px] font-semibold text-red-500">
                        Failed to load QR code.
                        <br />
                        Use the manual key below.
                      </p>
                    </div>
                  ) : qrDataUrl ? (
                    <div className="rounded-2xl border-2 border-cd-ink/20 bg-white p-4">
                      <img
                        src={qrDataUrl}
                        alt="TOTP QR Code"
                        className="h-40 w-40"
                      />
                    </div>
                  ) : (
                    <div className="flex h-40 w-40 items-center justify-center rounded-2xl border-2 border-cd-ink/20 bg-cd-paper">
                      <Loader2 className="h-6 w-6 animate-spin text-cd-ink/30" />
                    </div>
                  )}
                </div>

                {/* Secret key */}
                {totpSecret && (
                  <div>
                    <p className="mb-1.5 text-center text-[10px] font-extrabold uppercase tracking-widest text-cd-ink/35">
                      Or enter this key manually:
                    </p>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 break-all rounded-xl border-2 border-cd-ink/20 bg-cd-paper px-3 py-2 text-center text-xs font-mono text-cd-ink">
                        {totpSecret}
                      </code>
                      <button
                        onClick={handleCopySecret}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-cd-ink/20 text-cd-ink/50 transition-colors hover:border-cd-ink hover:text-cd-ink"
                        title="Copy secret"
                      >
                        {copied ? (
                          <Check className="h-4 w-4 text-green-600" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                )}

                <p className="text-center text-[11px] leading-relaxed text-cd-ink/45">
                  After scanning, your app will show a 6-digit code that refreshes every 30 seconds.
                  Enter it above to sign in.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}

// ─── Dashboard ───────────────────────────────────────────────────────────────

function AdminDashboard() {
  const { logout } = useAdminAuth();
  const [tab, setTab] = useState<Tab>("vendors");
  const [search, setSearch] = useState<string>("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Fetch vendor applications
  const vendorsQuery = useQuery({
    queryKey: ["admin", "vendor_applications"],
    queryFn: async (): Promise<VendorRow[]> => {
      const { data, error } = await supabase
        .from("vendor_applications")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
    enabled: tab === "vendors",
  });

  // Fetch greeter applications
  const greetersQuery = useQuery({
    queryKey: ["admin", "greeter_applications"],
    queryFn: async (): Promise<GreeterRow[]> => {
      const { data, error } = await supabase
        .from("greeter_applications")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
    enabled: tab === "greeters",
  });

  const activeQuery = tab === "vendors" ? vendorsQuery : greetersQuery;
  const data = activeQuery.data ?? [];
  const isLoading = activeQuery.isLoading;
  const isError = activeQuery.isError;
  const error = activeQuery.error;

  // Filter by search
  const filtered = data.filter((row) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    if ("business_name" in row) {
      const v = row as VendorRow;
      return (
        v.business_name.toLowerCase().includes(q) ||
        v.owner_name.toLowerCase().includes(q) ||
        v.email.toLowerCase().includes(q) ||
        (v.product_description?.toLowerCase().includes(q) ?? false)
      );
    }
    const g = row as GreeterRow;
    return (
      g.name.toLowerCase().includes(q) ||
      g.email.toLowerCase().includes(q) ||
      (g.location?.toLowerCase().includes(q) ?? false) ||
      (g.message?.toLowerCase().includes(q) ?? false)
    );
  });

  const toggleExpand = (id: string) =>
    setExpandedId((prev) => (prev === id ? null : id));

  return (
    <div className="min-h-screen bg-[#faf8f5]">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b-4 border-cd-yellow bg-cd-ink text-white">
        <div className="flex items-center justify-between px-5 py-3">
          <div className="flex items-center gap-3">
            <Logo tone="light" />
            <span className="hidden rounded-full border border-white/20 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-cd-yellow sm:inline-block">
              Admin
            </span>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-1.5 rounded-full border-2 border-white/30 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-white/80 transition-colors hover:border-white hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-t border-white/10 bg-cd-ink">
          {([
            { key: "vendors" as const, label: "Vendor Applications", icon: Store },
            { key: "greeters" as const, label: "Greeter Applications", icon: Users },
          ] satisfies { key: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[]).map(
            ({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`flex flex-1 items-center justify-center gap-2 border-b-[3px] px-5 py-3 text-sm font-extrabold uppercase tracking-wide transition-colors ${
                  tab === key
                    ? "border-cd-yellow text-cd-yellow"
                    : "border-transparent text-white/50 hover:text-white/80"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
                <span className="ml-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px]">
                  {tab === key ? data.length : "—"}
                </span>
              </button>
            ),
          )}
        </div>
      </header>

      {/* Toolbar */}
      <div className="sticky top-[88px] z-20 border-b-2 border-cd-ink/10 bg-white/80 px-5 py-3 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cd-ink/30" />
            <input
              className="w-full rounded-xl border-2 border-cd-ink/20 bg-white py-2 pl-9 pr-3 text-sm text-cd-ink outline-none transition-shadow placeholder:text-cd-ink/35 focus:border-cd-ink focus:shadow-hard-sm"
              placeholder={`Search ${tab === "vendors" ? "vendors" : "greeters"}…`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button
            onClick={() => activeQuery.refetch()}
            className="flex items-center gap-1.5 rounded-xl border-2 border-cd-ink/20 px-3 py-2 text-xs font-bold uppercase tracking-wide text-cd-ink/60 transition-colors hover:border-cd-ink hover:text-cd-ink"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </button>
          <span className="ml-auto text-xs font-bold uppercase tracking-wide text-cd-ink/40">
            {filtered.length} of {data.length} shown
          </span>
        </div>
      </div>

      {/* Content */}
      <main className="px-5 py-6">
        {isLoading && (
          <div className="flex flex-col items-center justify-center gap-3 py-20">
            <Loader2 className="h-8 w-8 animate-spin text-cd-yellowDeep" />
            <p className="text-sm font-semibold text-cd-ink/50">Loading applications…</p>
          </div>
        )}

        {isError && (
          <div className="mx-auto max-w-lg rounded-2xl border-2 border-red-300 bg-red-50 p-6 text-center">
            <AlertTriangle className="mx-auto h-8 w-8 text-red-500" />
            <p className="mt-2 font-bold text-red-700">Failed to load applications</p>
            <p className="mt-1 text-sm text-red-600">
              {error instanceof Error ? error.message : "Unknown error"}
            </p>
            <button
              onClick={() => activeQuery.refetch()}
              className="mt-4 rounded-full border-2 border-red-400 px-5 py-2 text-sm font-bold text-red-600 transition-colors hover:bg-red-100"
            >
              Try Again
            </button>
          </div>
        )}

        {!isLoading && !isError && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-2 py-20">
            <ClipboardList className="h-10 w-10 text-cd-ink/20" />
            <p className="text-sm font-semibold text-cd-ink/40">
              {search.trim()
                ? "No applications match your search."
                : `No ${tab === "vendors" ? "vendor" : "greeter"} applications yet.`}
            </p>
          </div>
        )}

        {!isLoading && !isError && filtered.length > 0 && (
          <div className="mx-auto max-w-5xl space-y-3">
            {filtered.map((row) => {
              const id = row.id;
              const isExpanded = expandedId === id;
              const isVendor = "business_name" in row;
              const v = isVendor ? (row as VendorRow) : null;
              const g = !isVendor ? (row as GreeterRow) : null;

              return (
                <div
                  key={id}
                  className="overflow-hidden rounded-2xl border-2 border-cd-ink bg-white shadow-hard-sm transition-shadow hover:shadow-hard"
                >
                  <button
                    onClick={() => toggleExpand(id)}
                    className="flex w-full items-center gap-4 p-4 text-left"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cd-yellow">
                      {isVendor ? (
                        <Store className="h-5 w-5 text-cd-ink" />
                      ) : (
                        <Users className="h-5 w-5 text-cd-ink" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-base text-cd-ink">
                        {isVendor ? v!.business_name : g!.name}
                      </p>
                      <p className="truncate text-xs text-cd-ink/50">
                        {isVendor ? `Owner: ${v!.owner_name}` : g!.email}
                      </p>
                    </div>
                    <div className="hidden shrink-0 text-right sm:block">
                      <p className="flex items-center gap-1 text-xs text-cd-ink/40">
                        <Calendar className="h-3 w-3" />
                        {formatDate(row.created_at)}
                      </p>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="h-5 w-5 shrink-0 text-cd-ink/30" />
                    ) : (
                      <ChevronDown className="h-5 w-5 shrink-0 text-cd-ink/30" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="border-t-2 border-dashed border-cd-ink/15 bg-cd-paper p-5">
                      {isVendor && v ? (
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="space-y-3">
                            <Detail label="Business" value={v.business_name} />
                            <Detail label="Owner" value={v.owner_name} />
                            <Detail label="Email" value={v.email} icon={Mail} href={`mailto:${v.email}`} />
                            <Detail label="Phone" value={v.phone} icon={Phone} href={`tel:${v.phone}`} />
                            {v.product_description && (
                              <Detail label="Products" value={v.product_description} />
                            )}
                            {v.message && <Detail label="Message" value={v.message} />}
                          </div>
                          <div>
                            <p className="mb-2 text-[10px] font-extrabold uppercase tracking-widest text-cd-ink/40">
                              Checklist
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {v.sells_baked_goods !== null && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-cd-ink/20 px-2 py-0.5 text-[10px] font-semibold text-cd-ink/70">
                                  Baked Goods: {badgeMin(v.sells_baked_goods)}
                                </span>
                              )}
                              {v.has_business_license !== null && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-cd-ink/20 px-2 py-0.5 text-[10px] font-semibold text-cd-ink/70">
                                  License: {badgeMin(v.has_business_license)}
                                </span>
                              )}
                              {v.has_insurance !== null && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-cd-ink/20 px-2 py-0.5 text-[10px] font-semibold text-cd-ink/70">
                                  Insurance: {badgeMin(v.has_insurance)}
                                </span>
                              )}
                              {v.commercial_kitchen !== null && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-cd-ink/20 px-2 py-0.5 text-[10px] font-semibold text-cd-ink/70">
                                  Comm Kitchen: {badgeMin(v.commercial_kitchen)}
                                </span>
                              )}
                              {v.food_handler_permit !== null && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-cd-ink/20 px-2 py-0.5 text-[10px] font-semibold text-cd-ink/70">
                                  Food Permit: {badgeMin(v.food_handler_permit)}
                                </span>
                              )}
                              {v.currently_selling !== null && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-cd-ink/20 px-2 py-0.5 text-[10px] font-semibold text-cd-ink/70">
                                  Selling Now: {badgeMin(v.currently_selling)}
                                </span>
                              )}
                            </div>
                            {v.photo_filenames && v.photo_filenames.length > 0 && (
                              <div className="mt-4">
                                <p className="mb-1 text-[10px] font-extrabold uppercase tracking-widest text-cd-ink/40">
                                  Photos
                                </p>
                                <div className="flex flex-wrap gap-1">
                                  {v.photo_filenames.map((f, i) => (
                                    <span
                                      key={i}
                                      className="rounded-full border border-cd-ink/20 bg-white px-2 py-0.5 text-[10px] text-cd-ink/60"
                                    >
                                      {f}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      ) : g ? (
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="space-y-3">
                            <Detail label="Name" value={g.name} />
                            <Detail label="Email" value={g.email} icon={Mail} href={`mailto:${g.email}`} />
                            {g.phone && <Detail label="Phone" value={g.phone} icon={Phone} href={`tel:${g.phone}`} />}
                            {g.location && <Detail label="Location" value={g.location} icon={MapPin} />}
                            {g.age && <Detail label="Age" value={g.age} />}
                            {g.availability && <Detail label="Availability" value={g.availability} />}
                            {g.message && <Detail label="About" value={g.message} />}
                          </div>
                          <div>
                            <p className="mb-2 text-[10px] font-extrabold uppercase tracking-widest text-cd-ink/40">
                              Checklist
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {g.enjoys_conversations !== null && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-cd-ink/20 px-2 py-0.5 text-[10px] font-semibold text-cd-ink/70">
                                  Enjoys Conversations: {badgeMin(g.enjoys_conversations)}
                                </span>
                              )}
                              {g.good_fit !== null && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-cd-ink/20 px-2 py-0.5 text-[10px] font-semibold text-cd-ink/70">
                                  Good Fit: {badgeMin(g.good_fit)}
                                </span>
                              )}
                              {g.first_time_job !== null && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-cd-ink/20 px-2 py-0.5 text-[10px] font-semibold text-cd-ink/70">
                                  First Time: {badgeMin(g.first_time_job)}
                                </span>
                              )}
                              {g.comfortable_standing !== null && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-cd-ink/20 px-2 py-0.5 text-[10px] font-semibold text-cd-ink/70">
                                  Standing: {badgeMin(g.comfortable_standing)}
                                </span>
                              )}
                              {g.reliable_transport !== null && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-cd-ink/20 px-2 py-0.5 text-[10px] font-semibold text-cd-ink/70">
                                  Transport: {badgeMin(g.reliable_transport)}
                                </span>
                              )}
                              {g.available_weekends !== null && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-cd-ink/20 px-2 py-0.5 text-[10px] font-semibold text-cd-ink/70">
                                  Weekends: {badgeMin(g.available_weekends)}
                                </span>
                              )}
                              {g.comfortable_welcoming !== null && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-cd-ink/20 px-2 py-0.5 text-[10px] font-semibold text-cd-ink/70">
                                  Welcoming: {badgeMin(g.comfortable_welcoming)}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      ) : null}

                      <div className="mt-4 border-t border-cd-ink/10 pt-3 text-right">
                        <span className="text-[10px] font-medium text-cd-ink/35">
                          Submitted {formatDate(row.created_at)} · ID: {row.id.slice(0, 8)}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

// ─── Detail sub-component ────────────────────────────────────────────────────

function Detail({
  label,
  value,
  icon: Icon,
  href,
}: {
  label: string;
  value: string;
  icon?: React.ComponentType<{ className?: string }>;
  href?: string;
}) {
  return (
    <div>
      <p className="text-[10px] font-extrabold uppercase tracking-widest text-cd-ink/35">
        {label}
      </p>
      <p className="mt-0.5 flex items-center gap-1.5 text-sm">
        {Icon && <Icon className="h-3.5 w-3.5 text-cd-ink/30" />}
        {href ? (
          <a href={href} className="font-bold text-cd-ink underline">
            {value}
          </a>
        ) : (
          <span className="text-cd-ink/80">{value}</span>
        )}
      </p>
    </div>
  );
}

function badgeMin(val: string): string {
  return val === "yes" ? "Yes" : "No";
}

// ─── Main export ─────────────────────────────────────────────────────────────

export default function Admin() {
  const { step } = useAdminAuth();

  if (step === "password") return <AdminLoginPassword />;
  if (step === "code") return <AdminLoginCode />;
  return <AdminDashboard />;
}
