import { useEffect, useState } from "react";
import type { Screenshot } from "~/lib/projects";

export function ScreenshotGallery({ shots, title }: { shots: Screenshot[]; title: string }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + shots.length) % shots.length);
  const next = () => setIndex((i) => (i + 1) % shots.length);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {shots.map((shot, i) => (
          <button
            key={shot.src}
            type="button"
            onClick={() => {
              setIndex(i);
              setOpen(true);
            }}
            className="card card-hover overflow-hidden"
            aria-label={`View screenshot: ${shot.alt}`}
          >
            <img src={shot.src} alt={shot.alt} className="aspect-[4/3] w-full object-cover" loading="lazy" />
          </button>
        ))}
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} screenshots`}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="card w-full max-w-4xl overflow-hidden shadow-hard-lg">
            <div className="relative aspect-[16/10] w-full bg-paper">
              <img src={shots[index]?.src} alt={shots[index]?.alt ?? "Screenshot"} className="h-full w-full object-contain" />
              <button type="button" onClick={() => setOpen(false)} className="btn-plain absolute right-3 top-3 px-3 py-1.5" aria-label="Close">
                Close
              </button>
              <button type="button" onClick={prev} className="btn-plain absolute left-3 top-1/2 -translate-y-1/2 px-3 py-2" aria-label="Previous screenshot">
                ←
              </button>
              <button type="button" onClick={next} className="btn-plain absolute right-3 top-1/2 -translate-y-1/2 px-3 py-2" aria-label="Next screenshot">
                →
              </button>
            </div>
            <div className="flex flex-col gap-1 border-t-2 border-ink px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-semibold">{shots[index]?.alt}</p>
              <p className="font-mono text-xs text-neutral-500">
                {index + 1}/{shots.length} · esc to close · ←/→
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
