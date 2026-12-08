"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactElement } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { feedbacks } from "@/lib/feedbacks";
import { basePath } from "@/lib/site";
import { cn } from "@/lib/utils";

const DESKTOP_QUERY = "(min-width: 768px)";
const PHOTO_BORDERS = ["border-brand-red", "border-brand-blue"] as const;
const QUOTE_LINES = 4;
const CLOSING = "...”";

type Feedback = (typeof feedbacks)[number];
type PhotoBorder = (typeof PHOTO_BORDERS)[number];

const subscribeToDesktop = (onStoreChange: () => void): (() => void) => {
  const media = window.matchMedia(DESKTOP_QUERY);
  media.addEventListener("change", onStoreChange);
  return () => {
    media.removeEventListener("change", onStoreChange);
  };
};

const usePerPage = (): number => {
  const isDesktop = useSyncExternalStore(subscribeToDesktop, () => window.matchMedia(DESKTOP_QUERY).matches, () => true);
  return isDesktop ? 2 : 1;
};

const cutAtWord = (text: string, end: number): string => {
  const slice = text.slice(0, end).replace(/[\s,.;:!?]+$/u, "");
  const boundary = slice.lastIndexOf(" ");

  if (boundary < Math.floor(slice.length * 0.7)) {
    return slice;
  }

  return slice.slice(0, boundary).replace(/[\s,.;:!?]+$/u, "");
};

const fitsQuote = (element: HTMLParagraphElement, value: string, maxHeight: number): boolean => {
  element.textContent = value;
  return element.scrollHeight <= maxHeight + 1;
};

const findQuoteEnd = (element: HTMLParagraphElement, text: string, maxHeight: number, low: number, high: number, best: number): number => {
  if (low > high) {
    return best;
  }

  const mid = Math.floor((low + high) / 2);
  const candidate = `“${cutAtWord(text, mid)}${CLOSING}`;

  if (fitsQuote(element, candidate, maxHeight)) {
    return findQuoteEnd(element, text, maxHeight, mid + 1, high, mid);
  }

  return findQuoteEnd(element, text, maxHeight, low, mid - 1, best);
};

const quoteForWidth = (element: HTMLParagraphElement, text: string): { value: string; truncated: boolean } => {
  const lineHeight = Number.parseFloat(getComputedStyle(element).lineHeight);
  const maxHeight = lineHeight * QUOTE_LINES;
  const full = `“${text}”`;

  if (fitsQuote(element, full, maxHeight)) {
    return { value: full, truncated: false };
  }

  const end = findQuoteEnd(element, text, maxHeight, 0, text.length, 0);
  return { value: `“${cutAtWord(text, end)}${CLOSING}`, truncated: true };
};

function FeedbackQuote({ text, onShowMore }: { text: string; onShowMore: () => void }): ReactElement {
  const ref = useRef<HTMLParagraphElement>(null);
  const [quote, setQuote] = useState({ value: `“${text}”`, truncated: text.length > 160 });

  useLayoutEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const apply = (): void => {
      const next = quoteForWidth(element, text);
      setQuote((current) => (current.value === next.value && current.truncated === next.truncated ? current : next));
    };

    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(element);
    void document.fonts.ready.then(apply);

    return () => {
      observer.disconnect();
    };
  }, [text]);

  return (
    <>
      <p ref={ref} className="h-[4lh] overflow-hidden text-sm leading-relaxed text-muted-foreground">
        {quote.value}
      </p>
      <div className="mt-1 h-2">
        {quote.truncated ? (
          <button
            type="button"
            onClick={onShowMore}
            className="cursor-pointer text-xs font-semibold text-brand-blue hover:underline"
          >
            Mostrar mais
          </button>
        ) : null}
      </div>
    </>
  );
}

function FeedbackDialog({
  item,
  border,
  onClose,
}: {
  item: Feedback;
  border: PhotoBorder;
  onClose: () => void;
}): ReactElement | null {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("[data-close]")?.focus();

    const onKey = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus();
      }
    };
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-foreground/40" onClick={onClose} />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="feedback-dialog-title"
        className="relative z-10 max-h-[min(32rem,85vh)] w-full max-w-lg overflow-y-auto rounded-lg border bg-card p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={`${basePath}${item.image}`}
              alt=""
              className={cn("size-12 shrink-0 rounded-full border-2 object-cover", border)}
            />
            <p id="feedback-dialog-title" className="text-sm font-bold text-foreground">
              {item.name}
            </p>
          </div>
          <button
            type="button"
            data-close
            aria-label="Fechar"
            onClick={onClose}
            className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border bg-card text-foreground transition hover:bg-secondary"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">“{item.feedback}”</p>
      </div>
    </div>,
    document.body,
  );
}

function FeedbackCard({
  item,
  border,
  onShowMore,
}: {
  item: Feedback;
  border: PhotoBorder;
  onShowMore: () => void;
}): ReactElement {
  return (
    <article className="flex h-full flex-col items-start rounded-lg border bg-card p-6">
      <FeedbackQuote text={item.feedback} onShowMore={onShowMore} />
      <div className="mt-6 flex items-center gap-3">
        <img
          src={`${basePath}${item.image}`}
          alt=""
          className={cn("size-12 shrink-0 rounded-full border-2 object-cover", border)}
        />
        <p className="text-sm font-bold text-foreground">{item.name}</p>
      </div>
    </article>
  );
}

function SlideButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: ReactElement;
}): ReactElement {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="inline-flex size-9 items-center justify-center rounded-full border bg-card text-foreground transition hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
    >
      {children}
    </button>
  );
}

function PageDots({
  page,
  pageCount,
  onSelect,
}: {
  page: number;
  pageCount: number;
  onSelect: (next: number) => void;
}): ReactElement {
  return (
    <div className="mt-5 flex items-center gap-1.5">
      {Array.from({ length: pageCount }, (_, index) => {
        const isCurrent = index === page;
        return (
          <button
            key={index}
            type="button"
            aria-label={`Grupo ${index + 1} de depoimentos`}
            aria-current={isCurrent ? "true" : undefined}
            onClick={() => onSelect(index)}
            className="inline-flex items-center justify-center py-2"
          >
            <span
              className={cn(
                "h-1.5 rounded-full",
                isCurrent ? "w-6 bg-brand-red" : "w-2 bg-foreground/15",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}

export function Feedbacks(): ReactElement {
  const perPage = usePerPage();
  const [start, setStart] = useState(0);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const pageCount = Math.ceil(feedbacks.length / perPage);
  const boundedStart = Math.min(start, Math.max(feedbacks.length - 1, 0));
  const alignedStart = Math.floor(boundedStart / perPage) * perPage;
  const safePage = alignedStart / perPage;
  const visible = feedbacks.slice(alignedStart, alignedStart + perPage);
  const selectedIndex = feedbacks.findIndex((item) => item.id === selectedId);
  const selected = selectedIndex >= 0 ? feedbacks[selectedIndex] : null;
  const closeFeedback = useCallback(() => {
    setSelectedId(null);
  }, []);

  const goTo = (next: number): void => {
    const clamped = Math.min(Math.max(next, 0), pageCount - 1);
    setStart(clamped * perPage);
  };

  return (
    <section id="depoimentos" className="border-t">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-extrabold tracking-tight md:text-2xl">O que dizem os alunos</h2>
          <div className="flex shrink-0 items-center gap-2">
            <SlideButton label="Depoimentos anteriores" disabled={safePage === 0} onClick={() => goTo(safePage - 1)}>
              <ChevronLeft className="size-4" aria-hidden />
            </SlideButton>
            <SlideButton
              label="Próximos depoimentos"
              disabled={safePage >= pageCount - 1}
              onClick={() => goTo(safePage + 1)}
            >
              <ChevronRight className="size-4" aria-hidden />
            </SlideButton>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-4 md:grid-cols-2" aria-live="polite">
          {visible.map((item, offset) => (
            <FeedbackCard
              key={item.id}
              item={item}
              border={PHOTO_BORDERS[(alignedStart + offset) % PHOTO_BORDERS.length]}
              onShowMore={() => setSelectedId(item.id)}
            />
          ))}
        </div>

        <PageDots page={safePage} pageCount={pageCount} onSelect={goTo} />
      </div>
      {selected ? (
        <FeedbackDialog
          item={selected}
          border={PHOTO_BORDERS[selectedIndex % PHOTO_BORDERS.length]}
          onClose={closeFeedback}
        />
      ) : null}
    </section>
  );
}
