import Link from "next/link";
import { DEMO_MODE } from "@/lib/session";

// Normal deployments: a plain link (login / onboarding).
// Demo deployments: a button that starts a private sandbox, or nothing.
export default function CtaLink({
  href,
  className,
  children,
  demoLabel,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
  demoLabel?: string;
}) {
  if (!DEMO_MODE) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  if (!demoLabel) return null;
  return (
    <form action="/api/demo/start" method="post" className="contents">
      <button type="submit" className={className}>
        {demoLabel}
      </button>
    </form>
  );
}
