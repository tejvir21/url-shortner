import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, ArrowRight, ShieldCheck, Zap, ChartNoAxesCombined } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Brand from "@/components/Brand";
import { Loader } from "@/components/Loader";
import { decryptData } from "@/components/helpers/secure";
import { signupUser } from "@/lib/api";

const perks = [
  { icon: Zap, text: "Unlimited short links, instantly" },
  { icon: ChartNoAxesCombined, text: "Analytics for every link you share" },
  { icon: ShieldCheck, text: "Expiry dates and pause controls" },
];

export default function Signup() {
  const [formData, setFormData] = useState({ name: "", email: "", username: "", password: "" });
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [alreadyIn, setAlreadyIn] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const user = decryptData(localStorage.getItem("user"));
      if (user) setAlreadyIn(user);
    } catch {
      // ignore
    }
  }, []);

  const handleChange = (e) => setFormData((current) => ({ ...current, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== confirm) {
      toast.warning("Passwords don't match");
      return;
    }
    if (formData.password.length < 6) {
      toast.warning("Use at least 6 characters for your password");
      return;
    }
    setLoading(true);
    try {
      const response = await signupUser(formData);
      if (response.success) {
        toast.success("Account created! Please sign in.");
        navigate("/login");
      } else {
        toast.error(response.msg || "Could not create your account");
      }
    } catch (error) {
      toast.error(error?.response?.data?.msg || "Could not create your account");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader label="Creating your account" />;

  if (alreadyIn) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
        <Brand />
        <h1 className="mt-8 font-display text-2xl font-bold">You already have an account</h1>
        <p className="mt-2 text-sm text-muted-foreground">You are signed in as @{alreadyIn.username}.</p>
        <Link to="/home" className="mt-6"><Button variant="gradient"><ArrowRight /> Go to workspace</Button></Link>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-20">
      <div className="relative hidden overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/20 via-card to-chart-2/15 p-10 lg:block">
        <div className="pointer-events-none absolute inset-0 grid-bg" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-chart-2/20 blur-[90px]" />
        <div className="relative">
          <Brand />
          <h2 className="mt-16 font-display text-4xl font-bold leading-tight tracking-tight">
            Your links, <span className="text-gradient">supercharged.</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Create a free account to keep every short link, QR code and click insight in one tidy place.
          </p>
          <div className="mt-10 space-y-4">
            {perks.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <Icon className="size-4" />
                </span>
                <span className="text-sm text-foreground/90">{text}</span>
              </div>
            ))}
          </div>
          <p className="mt-12 text-xs text-muted-foreground">Free forever. No credit card required.</p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-md">
        <div className="lg:hidden"><Brand className="mb-8" /></div>
        <h1 className="font-display text-3xl font-bold tracking-tight">Create your account</h1>
        <p className="mt-2 text-sm text-muted-foreground">A few details and you are ready to shorten.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <label className="block space-y-1.5">
            <span className="text-sm font-medium">Full name</span>
            <Input name="name" placeholder="Ada Lovelace" value={formData.name} onChange={handleChange} required />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block space-y-1.5">
              <span className="text-sm font-medium">Username</span>
              <Input name="username" placeholder="ada" value={formData.username} onChange={handleChange} required />
            </label>
            <label className="block space-y-1.5">
              <span className="text-sm font-medium">Email</span>
              <Input name="email" type="email" placeholder="ada@example.com" value={formData.email} onChange={handleChange} required />
            </label>
          </div>
          <label className="block space-y-1.5">
            <span className="text-sm font-medium">Password</span>
            <div className="relative">
              <Input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="At least 6 characters"
                value={formData.password}
                onChange={handleChange}
                className="pr-11"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </label>
          <label className="block space-y-1.5">
            <span className="text-sm font-medium">Confirm password</span>
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Re-enter your password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />
          </label>
          <Button type="submit" variant="gradient" size="lg" className="w-full">
            Create account <ArrowRight />
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-primary hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
