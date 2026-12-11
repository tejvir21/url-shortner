import Brand from "./Brand";

/**
 * Shared split-screen shell for auth pages (Login, Signup, Forgot/Reset).
 * Left brand panel on desktop, form column on the right; on mobile the
 * panel is hidden and a compact brand shows above the form.
 */
export default function AuthLayout({ panelTitle, panelText, perks = [], panelFooter, children }) {
  return (
    <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-20">
      <div className="relative hidden overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/20 via-card to-chart-2/15 p-10 lg:block">
        <div className="pointer-events-none absolute inset-0 grid-bg" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-chart-3/20 blur-[90px]" />
        <div className="relative">
          <Brand />
          <h2 className="mt-16 font-display text-4xl font-bold leading-tight tracking-tight">{panelTitle}</h2>
          {panelText && (
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">{panelText}</p>
          )}
          {perks.length > 0 && (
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
          )}
          {panelFooter}
        </div>
      </div>

      <div className="mx-auto w-full max-w-md">
        <div className="lg:hidden"><Brand className="mb-8" /></div>
        {children}
      </div>
    </div>
  );
}
