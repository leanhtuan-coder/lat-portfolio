import { useEffect, useState, type ReactNode } from "react";
import { Button, Link, LinkButton, Text, Tooltip, cn } from "@cloudflare/kumo";
import { ArrowUpIcon, MoonIcon, SunIcon } from "@phosphor-icons/react";
import { profile, sections } from "../data";

/** One width for header, content and footer so their edges line up. */
export const container = "mx-auto w-full max-w-5xl px-4 sm:px-6";

/* ------------------------------------------------------------------ */
/* Color mode                                                          */
/* ------------------------------------------------------------------ */

type Mode = "light" | "dark";

function readMode(): Mode {
  return document.documentElement.getAttribute("data-mode") === "light" ? "light" : "dark";
}

export function ThemeToggle() {
  const [mode, setMode] = useState<Mode>(readMode);

  useEffect(() => {
    document.documentElement.setAttribute("data-mode", mode);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", mode === "dark" ? "#111111" : "#fbfbfb");
    try {
      localStorage.setItem("kumo-mode", mode);
    } catch {
      /* storage unavailable: the mode still applies for this visit */
    }
  }, [mode]);

  const next: Mode = mode === "dark" ? "light" : "dark";
  const label = `Switch to ${next} mode`;

  return (
    <Tooltip
      content={label}
      render={
        <Button
          variant="ghost"
          shape="square"
          icon={mode === "dark" ? <SunIcon /> : <MoonIcon />}
          aria-label={label}
          onClick={() => setMode(next)}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

type NavProps = { activeId: string | null; onSelect: (id: string) => void };

function NavLinks({ activeId, onSelect, className }: NavProps & { className?: string }) {
  return (
    <ul className={cn("flex", className)}>
      {sections.map((s) => {
        const active = activeId === s.id;
        return (
          <li key={s.id} className="shrink-0">
            <a
              href={`#${s.id}`}
              onClick={() => onSelect(s.id)}
              aria-current={active ? "location" : undefined}
              className={cn(
                "relative flex h-11 items-center px-3 text-base whitespace-nowrap focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-kumo-focus lg:h-14",
                active ? "font-medium text-kumo-strong" : "text-kumo-subtle hover:text-kumo-default",
              )}
            >
              {s.label}
              {active && <span aria-hidden className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-kumo-brand" />}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function SiteHeader({ activeId, onSelect }: NavProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-kumo-hairline bg-kumo-canvas/85 backdrop-blur-md">
      <div className={cn(container, "flex h-14 items-center justify-between gap-4")}>
        <a
          href="#about"
          onClick={() => onSelect("about")}
          className="flex min-w-0 shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kumo-focus"
        >
          <img src={profile.avatar} alt="" className="size-7 rounded-full object-cover ring ring-kumo-line" />
          <span className="truncate text-base font-semibold text-kumo-strong">{profile.name}</span>
        </a>

        <nav aria-label="Sections" className="hidden lg:block">
          <NavLinks activeId={activeId} onSelect={onSelect} />
        </nav>

        <ThemeToggle />
      </div>

      {/* Below lg the links move to their own scrollable row. */}
      <nav aria-label="Sections" className="border-t border-kumo-hairline lg:hidden">
        <NavLinks
          activeId={activeId}
          onSelect={onSelect}
          className={cn(container, "overflow-x-auto px-1 sm:px-3 [scrollbar-width:none]")}
        />
      </nav>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Section shell                                                       */
/* ------------------------------------------------------------------ */

export function Section({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="grid gap-6 border-t border-kumo-hairline py-12">
      <div className="grid gap-1">
        <h2 id={`${id}-title`} className="text-xl font-semibold text-kumo-strong">
          {title}
        </h2>
        {description && <Text variant="secondary">{description}</Text>}
      </div>
      {children}
    </section>
  );
}

export function SubHeading({ children }: { children: ReactNode }) {
  return (
    <Text variant="heading" as="h3">
      {children}
    </Text>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export function SiteFooter() {
  return (
    <footer className="border-t border-kumo-hairline">
      <div className={cn(container, "flex flex-wrap items-center justify-between gap-3 py-6")}>
        <Text variant="secondary">
          © {new Date().getFullYear()} {profile.name}. Built with{" "}
          <Link href="https://github.com/cloudflare/kumo" target="_blank" rel="noopener noreferrer">
            Kumo
          </Link>
          .
        </Text>
        <LinkButton href="#about" variant="ghost" icon={<ArrowUpIcon />}>
          Back to top
        </LinkButton>
      </div>
    </footer>
  );
}
