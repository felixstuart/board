"use client";

// Development-only editor for the landing page. Turn on "Edit page", click any
// text to change it (saved to the source file when you click away or press
// Enter), or select an element and delete it. Mounted only when NODE_ENV is
// "development"; the API behind it refuses everything else.

import { useCallback, useEffect, useRef, useState } from "react";

const STORAGE_KEY = "landing-editor-on";
const UI_ATTR = "data-landing-editor";

type Res = { ok: boolean; error?: string; file?: string };

const norm = (s: string) => s.replace(/\s+/g, " ").trim();

function isUi(el: Element | null) {
  return !!el?.closest(`[${UI_ATTR}]`);
}

function hiddenCopy(node: Node) {
  const el = node instanceof Element ? node : node.parentElement;
  return !!el?.closest('[aria-hidden="true"]');
}

function directTextNodes(el: Element) {
  return Array.from(el.childNodes).filter(
    (n): n is Text => n.nodeType === Node.TEXT_NODE && norm((n as Text).data) !== ""
  );
}

/** Index of `node` among visible text nodes with the same text, and how many there are. */
function textPosition(node: Text) {
  const value = norm(node.data);
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let index = 0;
  let count = 0;
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (isUi(n.parentElement) || hiddenCopy(n) || norm((n as Text).data) !== value) continue;
    if (n === node) index = count;
    count++;
  }
  return { index, count };
}

function elementPosition(el: Element) {
  const text = norm(el.textContent ?? "");
  const same = Array.from(document.body.querySelectorAll(el.tagName)).filter(
    (o) => !isUi(o) && !hiddenCopy(o) && o.className === el.className && norm(o.textContent ?? "") === text
  );
  return { index: Math.max(0, same.indexOf(el)), count: same.length };
}

async function call(body: object): Promise<Res> {
  try {
    const res = await fetch("/api/dev/landing", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (res.status === 404) return { ok: false, error: "The editor only works under `npm run dev` on localhost." };
    return await res.json();
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}

type Editing = { el: HTMLElement; originals: { node: Text; text: string; index: number; count: number }[] };

export default function LandingEditor() {
  const [on, setOn] = useState(false);
  const [selected, setSelected] = useState<HTMLElement | null>(null);
  const [message, setMessage] = useState<{ text: string; error?: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  const editing = useRef<Editing | null>(null);
  const hover = useRef<Element | null>(null);

  useEffect(() => {
    setOn(sessionStorage.getItem(STORAGE_KEY) === "1");
  }, []);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, on ? "1" : "0");
    document.documentElement.toggleAttribute("data-landing-edit", on);
  }, [on]);

  const report = useCallback((res: Res, success: string) => {
    setMessage(res.ok ? { text: success } : { text: res.error ?? "Something went wrong.", error: true });
  }, []);

  /** Ends text editing on the current element, saving any changed text. */
  const finishEditing = useCallback(
    async (save = true) => {
      const cur = editing.current;
      editing.current = null;
      if (!cur) return;
      cur.el.removeAttribute("contenteditable");
      const changed = cur.originals.filter((o) => o.node.isConnected && norm(o.node.data) !== norm(o.text));
      if (!save) {
        changed.forEach((o) => (o.node.data = o.text));
        return;
      }
      for (const o of changed) {
        setBusy(true);
        const res = await call({ op: "text", before: o.text, after: o.node.data, occurrence: o.index, count: o.count });
        setBusy(false);
        report(res, `Saved to ${res.file}`);
        if (!res.ok) o.node.data = o.text;
      }
    },
    [report]
  );

  const select = useCallback(
    async (el: HTMLElement | null) => {
      await finishEditing();
      setSelected((prev) => {
        prev?.removeAttribute("data-le-selected");
        el?.setAttribute("data-le-selected", "");
        return el;
      });
      if (!el) return;
      const texts = directTextNodes(el);
      if (texts.length) {
        editing.current = {
          el,
          originals: texts.map((node) => ({ node, text: node.data, ...textPosition(node) })),
        };
        el.setAttribute("contenteditable", "plaintext-only");
        el.focus();
      }
    },
    [finishEditing]
  );

  useEffect(() => {
    if (!on) {
      select(null);
      return;
    }
    const onOver = (e: MouseEvent) => {
      const t = e.target as Element;
      hover.current?.removeAttribute("data-le-hover");
      hover.current = isUi(t) ? null : t;
      hover.current?.setAttribute("data-le-hover", "");
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (isUi(t)) return;
      e.preventDefault();
      e.stopPropagation();
      if (t === editing.current?.el) return; // clicking inside the text being edited
      select(t);
    };
    const onSubmit = (e: Event) => {
      if (!isUi(e.target as Element)) e.preventDefault();
    };
    const onKey = (e: KeyboardEvent) => {
      if (!editing.current) {
        if (e.key === "Escape") select(null);
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "a") {
        // Select just the text being edited, not the whole page.
        e.preventDefault();
        const range = document.createRange();
        range.selectNodeContents(editing.current.el);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      } else if (e.key === "Enter") {
        e.preventDefault();
        select(null);
      } else if (e.key === "Escape") {
        e.preventDefault();
        finishEditing(false).then(() => select(null));
      }
    };
    document.addEventListener("mouseover", onOver, true);
    document.addEventListener("click", onClick, true);
    document.addEventListener("submit", onSubmit, true);
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("mouseover", onOver, true);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("submit", onSubmit, true);
      document.removeEventListener("keydown", onKey, true);
      hover.current?.removeAttribute("data-le-hover");
    };
  }, [on, select, finishEditing]);

  const remove = async () => {
    if (!selected) return;
    await finishEditing(false);
    const { index, count } = elementPosition(selected);
    setBusy(true);
    const res = await call({
      op: "delete",
      tag: selected.tagName.toLowerCase(),
      className: selected.getAttribute("class") ?? "",
      text: selected.textContent ?? "",
      occurrence: index,
      count,
    });
    setBusy(false);
    report(res, `Deleted from ${res.file}`);
    if (res.ok) select(null);
  };

  const undo = async () => {
    await select(null);
    setBusy(true);
    const res = await call({ op: "undo" });
    setBusy(false);
    report(res, `Undid the last change to ${res.file}`);
  };

  const btn =
    "border border-chalk/30 px-3 py-1.5 transition-colors hover:border-ditto hover:text-ditto disabled:opacity-40";

  return (
    <div
      {...{ [UI_ATTR]: "" }}
      className="fixed bottom-5 right-5 z-[100] w-[22rem] border border-chalk/30 bg-manila p-3 font-marginalia text-[0.6875rem] uppercase tracking-[0.14em] text-chalk shadow-[6px_6px_0_0_rgba(34,48,42,0.18)]"
    >
      <style>{`
        html[data-landing-edit] [data-le-hover] { outline: 1px dashed #453A8B; outline-offset: 2px; cursor: pointer; }
        html[data-landing-edit] [data-le-selected] { outline: 2px solid #453A8B !important; outline-offset: 2px; }
        html[data-landing-edit] [contenteditable] { cursor: text; background: rgba(69,58,139,0.06); }
        html[data-landing-edit] .feed-track { animation-play-state: paused; }
      `}</style>
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setOn((v) => !v)}
          className={`${btn} ${on ? "border-ditto bg-ditto text-manila hover:text-manila" : ""}`}
        >
          {on ? "Editing on" : "Edit page"}
        </button>
        {on && (
          <button type="button" onClick={undo} disabled={busy} className={btn}>
            Undo
          </button>
        )}
      </div>

      {on && (
        <div className="mt-3 space-y-2 normal-case tracking-normal">
          {selected ? (
            <>
              <p className="font-plex text-[0.8rem] text-chalk/80">
                Selected <code>&lt;{selected.tagName.toLowerCase()}&gt;</code>
                {directTextNodes(selected).length ? ": type to edit, Enter or click away to save, Esc to cancel." : "."}
              </p>
              <div className="flex gap-2 font-marginalia text-[0.6875rem] uppercase tracking-[0.14em]">
                <button
                  type="button"
                  className={btn}
                  disabled={busy || !selected.parentElement || selected.parentElement === document.body}
                  onClick={() => select(selected.parentElement)}
                >
                  Parent ↑
                </button>
                <button
                  type="button"
                  className={`${btn} hover:border-grade hover:text-grade`}
                  disabled={busy}
                  onClick={remove}
                >
                  Delete
                </button>
              </div>
            </>
          ) : (
            <p className="font-plex text-[0.8rem] text-chalk/80">
              Click text to edit it, or click an element to select it.
            </p>
          )}
          {message && (
            <p className={`font-plex text-[0.8rem] ${message.error ? "text-grade" : "text-ditto"}`}>
              {busy ? "Saving…" : message.text}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
