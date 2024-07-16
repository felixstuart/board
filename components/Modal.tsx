import { DynamicStyle } from "@/dynamicstyleservice";
import * as Dialog from "@radix-ui/react-dialog";

export default function Modal({ children }: { children: React.ReactNode }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button className={`text-white bg-indigo-800 px-4 py-2 rounded-full`}>
          Post
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>{children}</Dialog.Portal>
    </Dialog.Root>
  );
}
