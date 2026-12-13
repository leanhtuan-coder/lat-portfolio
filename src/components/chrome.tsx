import { useEffect, useState, type ReactNode } from "react";
import { Badge, Button, LayerCard, Link, LinkButton, TableOfContents, Text, Tooltip, cn } from "@cloudflare/kumo";
import {
  ArrowUpIcon,
  CalendarBlankIcon,
  DownloadSimpleIcon,
  EnvelopeIcon,
  FacebookLogoIcon,
  GithubLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  LinkSimpleIcon,
  MapPinIcon,
  MoonIcon,
  PhoneIcon,
  SunIcon,
  XLogoIcon,
  type Icon,
} from "@phosphor-icons/react";
import { profile, sections, socials, type SocialKey } from "../data";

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

export function SiteHeader({ activeId, onSelect }: { activeId: string | null; onSelect: (id: string) => void }) {
  return (
    <header className="sticky top-0 z-30 border-b border-kumo-hairline bg-kumo-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#about"
          onClick={() => onSelect("about")}
          className="flex min-w-0 items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kumo-focus"
        >
          <img src={profile.avatar} alt="" className="size-7 rounded-full object-cover ring ring-kumo-line" />
          <span className="truncate text-base font-medium text-kumo-strong">{profile.name}</span>
        </a>
        <div className="flex items-center gap-1">
          <LinkButton href={profile.cv} download variant="ghost" size="sm" icon={<DownloadSimpleIcon />} className="hidden sm:inline-flex">
            Download CV
          </LinkButton>
          <ThemeToggle />
        </div>
      </div>

      {/* Below lg the sidebar ToC is gone, so the sections ride along here. */}
      <nav aria-label="Sections" className="lg:hidden">
        <ul className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-2 sm:px-4 [scrollbar-width:none]">
          {sections.map((s) => {
            const active = activeId === s.id;
            return (
              <li key={s.id} className="shrink-0">
                <a
                  href={`#${s.id}`}
                  onClick={() => onSelect(s.id)}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "relative flex h-10 items-center px-2.5 text-base focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-kumo-focus",
                    active ? "font-medium text-kumo-strong" : "text-kumo-subtle hover:text-kumo-default",
                  )}
                >
                  {s.label}
                  {active && <span aria-hidden className="absolute inset-x-2.5 bottom-0 h-0.5 rounded-full bg-kumo-brand" />}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Profile                                                             */
/* ------------------------------------------------------------------ */

const socialIcons: Record<SocialKey, Icon> = {
  linkedin: LinkedinLogoIcon,
  github: GithubLogoIcon,
  x: XLogoIcon,
  facebook: FacebookLogoIcon,
  instagram: InstagramLogoIcon,
  links: LinkSimpleIcon,
};

function ContactRow({ icon: IconCmp, label, children }: { icon: Icon; label: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-lh items-center text-kumo-subtle">
        <IconCmp size={16} aria-hidden />
      </span>
      <div className="grid min-w-0">
        <dt className="sr-only">{label}</dt>
        <dd className="truncate text-base text-kumo-default">{children}</dd>
      </div>
    </div>
  );
}

export function ProfileCard() {
  return (
    <LayerCard className="grid gap-4 px-5 py-4">
      <div className="flex items-center gap-4">
        <img
          src={profile.avatar}
          alt={profile.name}
          width={96}
          height={96}
          className="size-16 shrink-0 rounded-xl object-cover ring ring-kumo-line"
        />
        <div className="grid gap-0.5">
          <h1 className="text-xl font-semibold text-kumo-strong">{profile.name}</h1>
          <Text variant="secondary">{profile.headline}</Text>
        </div>
      </div>
      <div>
        <Badge variant="success" appearance="dot">
          Open to collaborations
        </Badge>
      </div>

      <div className="flex flex-wrap gap-2">
        <LinkButton href={`mailto:${profile.email}`} variant="primary" icon={<EnvelopeIcon />} className="grow whitespace-nowrap">
          Email me
        </LinkButton>
        <LinkButton href={profile.cv} download variant="secondary" icon={<DownloadSimpleIcon />} className="grow whitespace-nowrap">
          Download CV
        </LinkButton>
      </div>

      <dl className="grid gap-2 border-t border-kumo-hairline pt-4">
        <ContactRow icon={EnvelopeIcon} label="Email">
          <Link href={`mailto:${profile.email}`} variant="current">
            {profile.email}
          </Link>
        </ContactRow>
        <ContactRow icon={PhoneIcon} label="Phone">
          <Link href={profile.phone.href} variant="current">
            {profile.phone.label}
          </Link>
        </ContactRow>
        <ContactRow icon={MapPinIcon} label="Location">
          {profile.location}
        </ContactRow>
        <ContactRow icon={CalendarBlankIcon} label="Birthday">
          <time dateTime={profile.birthday.iso}>{profile.birthday.label}</time>
        </ContactRow>
      </dl>

      <ul className="-mx-1.5 flex flex-wrap border-t border-kumo-hairline pt-3" aria-label="Social profiles">
        {socials.map((s) => {
          const IconCmp = socialIcons[s.key];
          return (
            <li key={s.key}>
              <Tooltip
                content={s.label}
                render={
                  <LinkButton
                    href={s.href}
                    external
                    variant="ghost"
                    shape="square"
                    size="sm"
                    icon={<IconCmp />}
                    aria-label={s.label}
                  />
                }
              />
            </li>
          );
        })}
      </ul>
    </LayerCard>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop section navigation                                          */
/* ------------------------------------------------------------------ */

export function SectionNav({ activeId, onSelect }: { activeId: string | null; onSelect: (id: string) => void }) {
  return (
    <nav aria-label="Sections" className="hidden px-1 lg:block">
      <TableOfContents>
        <TableOfContents.Title>On this page</TableOfContents.Title>
        <TableOfContents.List>
          {sections.map((s) => (
            <TableOfContents.Item
              key={s.id}
              active={activeId === s.id}
              render={<a href={`#${s.id}`} />}
              onClick={() => onSelect(s.id)}
            >
              {s.label}
            </TableOfContents.Item>
          ))}
        </TableOfContents.List>
      </TableOfContents>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Section shell                                                       */
/* ------------------------------------------------------------------ */

export function Section({
  id,
  title,
  description,
  action,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="grid gap-6 border-t border-kumo-hairline py-10 first:border-t-0 first:pt-0">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="grid gap-1">
          <Text variant="heading" size="lg" as="h2">
            <span id={`${id}-title`}>{title}</span>
          </Text>
          {description && <Text variant="secondary">{description}</Text>}
        </div>
        {action}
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
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 sm:px-6">
        <Text variant="secondary" size="sm">
          © {new Date().getFullYear()} {profile.name}. Built with{" "}
          <Link href="https://github.com/cloudflare/kumo" target="_blank" rel="noopener noreferrer">
            Kumo
          </Link>
          .
        </Text>
        <LinkButton href="#about" variant="ghost" size="sm" icon={<ArrowUpIcon />}>
          Back to top
        </LinkButton>
      </div>
    </footer>
  );
}
