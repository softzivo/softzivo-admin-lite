"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CircleCheck } from "lucide-react";

export function Dialog({
  open,
  onClose,
  title,
  actions,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  actions: React.ReactNode;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    if (open) ref.current?.showModal();
    else ref.current?.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto w-[min(28rem,92vw)] rounded-2xl bg-surface text-ink backdrop:bg-black/50"
    >
      <div className="p-6">
        <h2 id={id} className="text-xl font-bold">
          {title}
        </h2>
        <div className="mt-2 text-muted">{children}</div>
        <div className="mt-6 flex flex-wrap justify-end gap-3">{actions}</div>
      </div>
    </dialog>
  );
}

/** A short notice at the bottom of the screen. It leaves by itself. */
export function Toast({ message, onDone }: { message: string; onDone: () => void }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onDone, 3500);
    return () => clearTimeout(timer);
  }, [message, onDone]);

  return (
    <div role="status" className="pointer-events-none fixed inset-x-4 bottom-6 z-30 flex justify-center">
      {message && (
        <p className="flex items-center gap-2.5 rounded-xl bg-ink px-5 py-3 font-semibold text-canvas shadow-2xl shadow-black/30">
          <CircleCheck aria-hidden="true" className="h-5 w-5" /> {message}
        </p>
      )}
    </div>
  );
}

export function Tabs({ label, tabs }: { label: string; tabs: { title: string; content: React.ReactNode }[] }) {
  const [at, setAt] = useState(0);
  const id = useId();
  const list = useRef<HTMLDivElement>(null);

  function move(step: number) {
    const next = (at + step + tabs.length) % tabs.length;
    setAt(next);
    (list.current?.children[next] as HTMLElement).focus();
  }

  return (
    <>
      <div
        ref={list}
        role="tablist"
        aria-label={label}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        className="flex gap-6 border-b border-line"
      >
        {tabs.map((t, i) => (
          <button
            key={t.title}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === at}
            aria-controls={`${id}-panel`}
            tabIndex={i === at ? 0 : -1}
            onClick={() => setAt(i)}
            className="-mb-px min-h-10 border-b-2 border-transparent font-semibold text-muted hover:text-ink aria-selected:border-brand aria-selected:text-ink"
          >
            {t.title}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${at}`} className="pt-4">
        {tabs[at].content}
      </div>
    </>
  );
}
