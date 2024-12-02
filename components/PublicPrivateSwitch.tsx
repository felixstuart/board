"use client";
import { DynamicStyle } from "@/dynamicstyleservice";
import * as Switch from "@radix-ui/react-switch";
import { useEffect, useState } from "react";
import togglePrivacy from "@/app/actions/publicprivate";

export default function PublicPrivateSwitch({
  dynamicStyles,
  clubid,
  state
}: {
  dynamicStyles: DynamicStyle;
  clubid: string;
  state?: boolean;
}) {
  const [checked, setChecked] = useState(state || false);

  useEffect(() => {
    togglePrivacy(clubid)
  }, [checked]);
  return (
    <Switch.Root
      className={`relative h-[25px] w-[42px] cursor-default rounded-full outline-none transition-colors duration-200 ${checked ? dynamicStyles.background : "bg-slate-500"}`}
      checked={checked}
      onCheckedChange={setChecked}
      style={{ WebkitTapHighlightColor: "rgba(0, 0, 0, 0)" } as React.CSSProperties}
    >
      <Switch.Thumb className="block h-[21px] w-[21px] translate-x-0.5 rounded-full bg-white transition-transform duration-200 will-change-transform data-[state=checked]:translate-x-[19px]" />
    </Switch.Root>
  );
}
