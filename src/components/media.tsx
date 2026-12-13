import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { Button, Dialog, Text, cn } from "@cloudflare/kumo";
import { CaretLeftIcon, CaretRightIcon, XIcon } from "@phosphor-icons/react";

export type Media = {
  title: string;
  subtitle?: string;
  body?: ReactNode;
  images: string[];
};

type MediaContextValue = { open: (media: Media) => void };

const MediaContext = createContext<MediaContextValue | null>(null);

export function useMedia() {
  const ctx = useContext(MediaContext);
  if (!ctx) throw new Error("useMedia must be used inside <MediaProvider>");
  return ctx;
}

/**
 * One dialog for every photo, certificate and story on the page.
 * It stays mounted and is driven by `open`, so its open and close
 * animations always run.
 */
export function MediaProvider({ children }: { children: ReactNode }) {
  const [media, setMedia] = useState<Media>({ title: "", images: [] });
  const [isOpen, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const open = useCallback((next: Media) => {
    setMedia(next);
    setIndex(0);
    setOpen(true);
  }, []);

  const value = useMemo(() => ({ open }), [open]);
  const count = media.images.length;
  const step = (delta: number) => setIndex((i) => (i + delta + count) % count);

  return (
    <MediaContext.Provider value={value}>
      {children}
      <Dialog.Root open={isOpen} onOpenChange={setOpen}>
        <Dialog
          size="xl"
          className="max-h-[calc(100dvh-2rem)] overflow-y-auto"
        >
          <div
            className="px-5 py-4"
            onKeyDown={(e) => {
              if (count < 2) return;
              if (e.key === "ArrowRight") step(1);
              if (e.key === "ArrowLeft") step(-1);
            }}
          >
          <div className="mb-3 flex items-start justify-between gap-4">
            <div className="grid min-w-0 gap-0.5">
              <Dialog.Title className="text-base font-semibold text-kumo-strong">{media.title}</Dialog.Title>
              {media.subtitle && (
                <Dialog.Description className="text-base text-kumo-subtle">{media.subtitle}</Dialog.Description>
              )}
            </div>
            <Dialog.Close
              render={(props) => (
                <Button {...props} variant="ghost" shape="square" size="sm" icon={<XIcon />} aria-label="Close" />
              )}
            />
          </div>

          {media.body && <div className="mb-4 grid gap-3 text-base leading-relaxed">{media.body}</div>}

          {count > 0 && (
            <figure className="grid gap-3">
              <div className="relative overflow-hidden rounded-lg bg-kumo-recessed ring ring-kumo-hairline">
                <img
                  src={media.images[index]}
                  alt={count > 1 ? `${media.title}, photo ${index + 1} of ${count}` : media.title}
                  className="mx-auto max-h-[60dvh] w-auto object-contain"
                />
                {count > 1 && (
                  <>
                    <Button
                      variant="secondary"
                      shape="circle"
                      size="sm"
                      icon={<CaretLeftIcon />}
                      aria-label="Previous photo"
                      className="absolute top-1/2 left-2 -translate-y-1/2 shadow-sm"
                      onClick={() => step(-1)}
                    />
                    <Button
                      variant="secondary"
                      shape="circle"
                      size="sm"
                      icon={<CaretRightIcon />}
                      aria-label="Next photo"
                      className="absolute top-1/2 right-2 -translate-y-1/2 shadow-sm"
                      onClick={() => step(1)}
                    />
                  </>
                )}
              </div>
              {count > 1 && (
                <>
                  <Text variant="secondary" size="sm" as="figcaption">
                    Photo {index + 1} of {count} · use the arrow keys to browse
                  </Text>
                  <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
                    {media.images.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setIndex(i)}
                        aria-label={`Show photo ${i + 1}`}
                        aria-current={i === index}
                        className={cn(
                          "size-14 shrink-0 overflow-hidden rounded-md ring focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kumo-focus",
                          i === index ? "ring-2 ring-kumo-brand" : "opacity-70 ring-kumo-hairline hover:opacity-100",
                        )}
                      >
                        <img src={src} alt="" loading="lazy" className="size-full object-cover" />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </figure>
          )}
          </div>
        </Dialog>
      </Dialog.Root>
    </MediaContext.Provider>
  );
}
