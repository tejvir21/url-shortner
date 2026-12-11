import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getRedirectTarget } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { XCircle, Home } from "lucide-react";

export default function RedirectPage() {
  const { shortId } = useParams();
  const [status, setStatus] = useState("loading"); // loading | redirecting | notfound | expired | disabled

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const data = await getRedirectTarget(shortId);
        if (cancelled) return;
        if (data?.redirectURL) {
          setStatus("redirecting");
          window.location.replace(data.redirectURL);
        } else {
          setStatus("notfound");
        }
      } catch (error) {
        if (cancelled) return;
        if (error?.response?.status === 404) setStatus("notfound");
        else if (error?.response?.status === 410) setStatus("expired");
        else if (error?.response?.status === 403) setStatus("disabled");
        else setStatus("notfound");
      }
    })();

    return () => { cancelled = true; };
  }, [shortId]);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background text-foreground">
        <div className="relative size-16">
          <span className="absolute inset-0 rounded-full border-2 border-primary/20" />
          <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-primary" />
        </div>
        <div className="text-center">
          <p className="font-display text-lg font-bold">Linking you…</p>
          <p className="mt-1 text-sm text-muted-foreground">Taking you to your destination. Hold tight.</p>
        </div>
      </div>
    );
  }

  const messages = {
    notfound: {
      title: "This short link doesn't exist",
      body: "The link may have been deleted or the alias is wrong.",
      action: "Go to homepage",
      to: "/",
    },
    expired: {
      title: "This link has expired",
      body: "The destination has been removed since this short link was created.",
      action: "Go to homepage",
      to: "/",
    },
    disabled: {
      title: "This link is paused",
      body: "The owner disabled this short link.",
      action: "Go to homepage",
      to: "/",
    },
  };

  const message = messages[status];

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-4 text-center">
      <span className="flex size-16 items-center justify-center rounded-2xl border border-destructive/20 bg-destructive/10 text-destructive">
        <XCircle className="size-8" />
      </span>
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight">{message.title}</h1>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">{message.body}</p>
      </div>
      <Link to={message.to}>
        <Button variant="gradient" size="sm">
          <Home /> {message.action}
        </Button>
      </Link>
    </div>
  );
}
