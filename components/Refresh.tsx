"use client";
import { motion, useAnimation } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function Refresh({
  setRefreshed,
}: {
  setRefreshed: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const controls = useAnimation();
  const [isAnimating, setIsAnimating] = useState(false);

  const router = useRouter();

  const handleClick = async () => {
    setRefreshed((prev) => !prev);
    if (isAnimating) return;
    setIsAnimating(true);
    await controls.start({ rotate: 360, transition: { duration: 2 } });
    controls.set({ rotate: 0 });
    setIsAnimating(false);
    router.refresh();
  };

  return (
    <div className="flex justify-between w-full">
      <button onClick={handleClick}>
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-4 text-chalk/50"
          animate={controls}
          initial={{ rotate: 0 }}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
          />
        </motion.svg>
      </button>
    </div>
  );
}
