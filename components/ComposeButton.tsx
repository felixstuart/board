import { DynamicStyle } from "@/dynamicstyleservice";
import Link from "next/link";

export default function ComposeButton({
  dynamicStyles,
}: {
  dynamicStyles: DynamicStyle;
}) {
  return (
    <div>
      <Link href="/app/compose" passHref>
        <button
          className={`${dynamicStyles.background} rounded-full text-white px-2 p-2`}
        >
          Compose
        </button>
      </Link>
    </div>
  );
}
