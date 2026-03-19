import type { ReactNode } from "react";

type CTAButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export default function CTAButton({
  href,
  children,
  variant = "primary",
  className = ""
}: CTAButtonProps) {
  const baseClasses =
    "group inline-flex min-h-9 items-center justify-center gap-2 border px-4 py-1.5 font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070d] [clip-path:polygon(14px_0,calc(100%-14px)_0,100%_50%,calc(100%-14px)_100%,14px_100%,0_50%)]";

  const variantClasses = {
    primary:
      "border-orange-300/[0.28] bg-[linear-gradient(180deg,rgba(251,146,60,0.24),rgba(190,24,93,0.14))] shadow-[0_0_18px_rgba(249,115,22,0.16)] hover:border-orange-200/[0.45] hover:shadow-[0_0_24px_rgba(217,70,239,0.18)]",
    secondary:
      "border-sky-200/20 bg-[linear-gradient(180deg,rgba(15,23,42,0.95),rgba(15,23,42,0.62))] text-zinc-100 shadow-[0_0_18px_rgba(59,130,246,0.12)] hover:border-sky-200/[0.35] hover:bg-[linear-gradient(180deg,rgba(30,41,59,0.96),rgba(15,23,42,0.7))]"
  };

  const classes = [baseClasses, variantClasses[variant], className].filter(Boolean).join(" ");

  return (
    <a
      href={href}
      className={classes}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>{children}</span>
      <span aria-hidden className="text-xs transition-transform duration-300 group-hover:translate-x-1">
        -&gt;
      </span>
    </a>
  );
}
