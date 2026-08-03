import { DynamicStyle } from "@/dynamicstyleservice";
import Link from "next/link";

export default function ComposeButton({
  dynamicStyles,
}: {
  dynamicStyles: DynamicStyle;
}) {
  return (
    <Link href="/app/compose" passHref className="block">
      <button
        className={`${dynamicStyles.background} w-full px-5 py-3 font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-90`}
      >
        Compose
      </button>
    </Link>
  );
}
