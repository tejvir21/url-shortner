import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, LockKeyhole, MailCheck, Send, ShieldCheck, Timer } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AuthLayout from "@/components/AuthLayout";
import { Loader } from "@/components/Loader";
import { forgotPassword } from "@/lib/api";

const perks = [
  { icon: Timer, text: "Reset links expire in 1 hour" },
  { icon: ShieldCheck, text: "Old sessions are signed out automatically" },
  { icon: LockKeyhole, text: "Sent only to your account email" },
];

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await forgotPassword(email.trim());
      setSent(true);
    } catch (error) {
      toast.error(error?.response?.data?.msg || "Could not process your request");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader label="Sending reset link" />;

  return (
    <AuthLayout
      panelTitle={<>Back in, <span className="text-gradient">in minutes.</span></>}
      panelText="Forgot your password? No drama — we will email you a secure link to set a new one. Your current sessions will be signed out for safety."
      perks={perks}
    >
      {sent ? (
        <div className="surface rounded-2xl p-8 text-center animate-fade-up">
          <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-success/12 text-success">
            <MailCheck className="size-7" />
          </span>
          <h1 className="mt-5 font-display text-2xl font-bold tracking-tight">Check your inbox</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            If an account exists for <span className="font-medium text-foreground">{email}</span>, a
            password reset link is on its way. It expires in 1 hour — check spam if you do not see it.
          </p>
          <Link to="/login" className="mt-6 inline-block">
            <Button variant="outline"><ArrowLeft /> Back to sign in</Button>
          </Link>
        </div>
      ) : (
        <div className="animate-fade-up">
          <h1 className="font-display text-3xl font-bold tracking-tight">Forgot your password?</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Enter the email you signed up with and we will send you a secure reset link.
          </p>
          <form onSubmit={submit} className="mt-8 space-y-4">
            <label className="block space-y-1.5">
              <span className="text-sm font-medium">Email address</span>
              <Input
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <Button type="submit" variant="gradient" size="lg" className="w-full">
              Send reset link <Send />
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Remembered it?{" "}
            <Link to="/login" className="font-semibold text-primary hover:underline">Back to sign in</Link>
          </p>
        </div>
      )}
    </AuthLayout>
  );
}
