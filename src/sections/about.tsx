import { Badge, LayerCard, Text } from "@cloudflare/kumo";
import { CodeIcon, CpuIcon, GraduationCapIcon, RocketLaunchIcon, type Icon } from "@phosphor-icons/react";
import { about, focusAreas, interests, organizations, stats, type FocusIcon } from "../data";
import { Section, SubHeading } from "../components/chrome";

const focusIcons: Record<FocusIcon, Icon> = {
  code: CodeIcon,
  cpu: CpuIcon,
  rocket: RocketLaunchIcon,
  graduation: GraduationCapIcon,
};

export function About() {
  return (
    <Section id="about" title="About">
      <div className="grid max-w-prose gap-3">
        <p className="text-lg text-kumo-strong">{about.lead}</p>
        {about.paragraphs.map((p) => (
          <Text key={p.slice(0, 24)}>
            <span className="leading-relaxed">{p}</span>
          </Text>
        ))}
      </div>

      <LayerCard className="grid grid-cols-2 divide-kumo-hairline sm:grid-cols-4 sm:divide-x">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={
              "grid gap-0.5 px-5 py-4 " +
              (i % 2 === 1 ? "border-l border-kumo-hairline sm:border-l-0 " : "") +
              (i > 1 ? "border-t border-kumo-hairline sm:border-t-0" : "")
            }
          >
            <span className="text-2xl font-semibold text-kumo-strong tabular-nums">{s.value}</span>
            <Text variant="secondary" size="sm">
              {s.label}
            </Text>
          </div>
        ))}
      </LayerCard>

      <div className="grid gap-3">
        <SubHeading>What I do</SubHeading>
        <ul className="grid gap-3 sm:grid-cols-2">
          {focusAreas.map((f) => {
            const IconCmp = focusIcons[f.icon];
            return (
              <li key={f.title}>
                <LayerCard className="flex h-full gap-3.5 px-5 py-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-kumo-tint text-kumo-strong">
                    <IconCmp size={18} aria-hidden />
                  </span>
                  <div className="grid content-start gap-1">
                    <Text variant="heading" as="h4">
                      {f.title}
                    </Text>
                    <Text variant="secondary">{f.text}</Text>
                  </div>
                </LayerCard>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="grid content-start gap-3">
          <SubHeading>Organizations</SubHeading>
          <ul className="flex flex-wrap gap-3">
            {organizations.map((o) => (
              <li key={o.name}>
                <a
                  href={o.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={o.name}
                  className="flex h-16 w-32 items-center justify-center rounded-lg bg-white px-3 ring ring-kumo-line hover:ring-kumo-interact focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kumo-focus"
                >
                  <img src={o.logo} alt={o.name} loading="lazy" className="max-h-11 w-auto object-contain" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid content-start gap-3">
          <SubHeading>Interests</SubHeading>
          <ul className="flex flex-wrap gap-1.5">
            {interests.map((i) => (
              <li key={i}>
                <Badge variant="secondary">{i}</Badge>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
