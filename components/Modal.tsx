import { DynamicStyle } from "@/dynamicstyleservice";
import * as Dialog from "@radix-ui/react-dialog";

export default function Modal({ children }: { children: React.ReactNode }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button className="bg-chalk px-5 py-2.5 font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-manila transition-colors hover:bg-ditto">
          Post
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>{children}</Dialog.Portal>
    </Dialog.Root>
  );
}
