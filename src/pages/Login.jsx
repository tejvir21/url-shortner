import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, ArrowRight, Link2, BarChart3, QrCode, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Brand from "@/components/Brand";
import { Loader } from "@/components/Loader";
import { encryptData, decryptData } from "@/components/helpers/secure";
import { loginUser } from "@/lib/api";

const perks = [
  { icon: Link2, text: "Short, branded links in seconds" },
  { icon: QrCode, text: "Customizable QR codes built in" },
  { icon: BarChart3, text: "Click analytics that actually help" },
];

export default function Login() {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [alreadyIn, setAlreadyIn] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const user = decryptData(localStorage.getItem("user"));
      if (user) setAlreadyIn(user);
    } catch {
      // ignore malformed local data
    }
  }, []);

  const handleChange = (e) => setFormData((current) => ({ ...current, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await loginUser(formData);
      if (response.success) {
        localStorage.setItem("user", encryptData(response.user));
        toast.success("Welcome back!");
        navigate("/home");
      } else {
        toast.error(response.msg || "Invalid credentials");
      }
    } catch (error) {
      toast.error(error?.response?.data?.msg || "Could not sign you in");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader label="Signing you in" />;

  if (alreadyIn) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
        <Brand />
        <h1 className="mt-8 font-display text-2xl font-bold">You are already signed in</h1>
        <p className="mt-2 text-sm text-muted-foreground">Welcome back, {alreadyIn.username}. Pick up where you left off.</p>
        <Link to="/home" className="mt-6"><Button variant="gradient"><ArrowRight /> Go to workspace</Button></Link>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-20">
      {/* Brand panel */}
      <div className="relative hidden overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/20 via-card to-chart-2/15 p-10 lg:block">
        <div className="pointer-events-none absolute inset-0 grid-bg" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-chart-3/20 blur-[90px]" />
        <div className="relative">
          <Brand />
          <h2 className="mt-16 font-display text-4xl font-bold leading-tight tracking-tight">
            Welcome back to <span className="text-gradient">smarter links.</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Sign in to manage your links, create QR codes and see how every click performs.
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
          <div className="mt-12 flex items-center gap-2 text-xs text-muted-foreground">
            <Sparkles className="size-3.5 text-primary" /> Built for creators, marketers and teams.
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="mx-auto w-full max-w-md">
        <div className="lg:hidden"><Brand className="mb-8" /></div>
        <h1 className="font-display text-3xl font-bold tracking-tight">Sign in</h1>
        <p className="mt-2 text-sm text-muted-foreground">Enter your details to access your workspace.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <label className="block space-y-1.5">
            <span className="text-sm font-medium">Username or email</span>
            <Input
              name="username"
              autoComplete="username"
              placeholder="you@example.com"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-sm font-medium">Password</span>
            <div className="relative">
              <Input
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="••••••••"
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
          <div className="flex justify-end">
            <Link to="/forgot-password" className="text-xs font-medium text-primary hover:underline">
              Forgot your password?
            </Link>
          </div>
          <Button type="submit" variant="gradient" size="lg" className="w-full">
            Sign in <ArrowRight />
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          New here?{" "}
          <Link to="/signup" className="font-semibold text-primary hover:underline">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
