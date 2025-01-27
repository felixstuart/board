"use client";
import { useState } from "react";
import LastRefreshed from "./LastRefreshed";
import Refresh from "./Refresh";

export default function FullRefresh() {
  const [refreshed, setRefreshed] = useState(false);

  return (
    <div className="flex justify-between items-center w-full">
      <div>
        <LastRefreshed refreshTrigger={refreshed} />
      </div>
      <div>
        <Refresh setRefreshed={setRefreshed} />
      </div>
    </div>
  );
}
