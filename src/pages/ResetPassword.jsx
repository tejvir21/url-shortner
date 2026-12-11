import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowRight, Check, Eye, EyeOff, KeyRound, LockKeyhole, ShieldCheck, X,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AuthLayout from "@/components/AuthLayout";
import { Loader } from "@/components/Loader";
import { resetPassword } from "@/lib/api";
import { cn } from "@/lib/utils";

const perks = [
  { icon: ShieldCheck, text: "Links expire in 1 hour and work once" },
  { icon: LockKeyhole, text: "Other sessions are signed out automatically" },
  { icon: KeyRound, text: "Use a password you do not reuse elsewhere" },
];

function strengthOf(password) {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 6) score += 1;
  if (password.length >= 10) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password) && /[^A-Za-z0-9]/.test(password)) score += 1;
  return Math.max(1, Math.min(4, score));
}

const STRENGTH_LABELS = ["", "Weak", "Fair", "Good", "Strong"];
const STRENGTH_COLORS = ["", "var(--destructive)", "var(--warning)", "var(--info)", "var(--success)"];

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const strength = useMemo(() => strengthOf(password), [password]);
  const matches = confirm.length > 0 && password === confirm && password.length >= 6;

  const submit = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      toast.warning("Passwords do not match");
      return;
    }
    if (password.length < 6) {
      toast.warning("Use at least 6 characters for your new password");
      return;
    }
    setLoading(true);
    try {
      const data = await resetPassword(token, password);
      toast.success(data.msg || "Password updated");
      navigate("/login");
    } catch (error) {
      toast.error(error?.response?.data?.msg || "Could not reset your password");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader label="Updating your password" />;

  return (
    <AuthLayout
      panelTitle={<>One strong password <span className="text-gradient">away.</span></>}
      panelText="Pick a new password you have not used elsewhere. For safety, every existing session will be signed out once you update it."
      perks={perks}
    >
      {!token ? (
        <div className="surface rounded-2xl p-8 text-center animate-fade-up">
          <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-destructive/12 text-destructive">
            <KeyRound className="size-7" />
          </span>
          <h1 className="mt-5 font-display text-2xl font-bold tracking-tight">Invalid reset link</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            This page needs a reset token from your email. Request a fresh link to continue.
          </p>
          <Link to="/forgot-password" className="mt-6 inline-block">
            <Button variant="gradient">Request a new link <ArrowRight /></Button>
          </Link>
        </div>
      ) : (
        <div className="animate-fade-up">
          <h1 className="font-display text-3xl font-bold tracking-tight">Set a new password</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Choose a strong password you have not used elsewhere. You will be signed out everywhere else.
          </p>

          <form onSubmit={submit} className="mt-8 space-y-4">
            <div className="space-y-2">
              <label className="block space-y-1.5">
                <span className="text-sm font-medium">New password</span>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="At least 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pr-11"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
                    aria-label={showPassword ? "Hide passwords" : "Show passwords"}
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </label>

              {password.length > 0 && (
                <div className="animate-fade-up">
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4].map((level) => (
                      <span
                        key={level}
                        className="h-1.5 flex-1 rounded-full transition-colors duration-300"
                        style={{ background: level <= strength ? STRENGTH_COLORS[strength] : "var(--muted)" }}
                      />
                    ))}
                  </div>
                  <p className="mt-1.5 text-xs" style={{ color: STRENGTH_COLORS[strength] }}>
                    {STRENGTH_LABELS[strength]} — longer, mixed-case passwords with a number and symbol score best.
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label className="block space-y-1.5">
                <span className="text-sm font-medium">Confirm new password</span>
                <Input
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Re-enter your new password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  required
                />
              </label>
              {confirm.length > 0 && (
                <p className={cn(
                  "flex items-center gap-1.5 text-xs font-medium animate-fade-up",
                  matches ? "text-success" : "text-destructive"
                )}>
                  {matches ? <Check className="size-3.5" /> : <X className="size-3.5" />}
                  {matches ? "Passwords match" : "Passwords do not match yet"}
                </p>
              )}
            </div>

            <Button type="submit" variant="gradient" size="lg" className="w-full" disabled={!matches}>
              Update password <KeyRound />
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            <Link to="/login" className="font-semibold text-primary hover:underline">Back to sign in</Link>
          </p>
        </div>
      )}
    </AuthLayout>
  );
}
