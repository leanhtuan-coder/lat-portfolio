import { Badge, LayerCard, LinkButton, Text, Tooltip } from "@cloudflare/kumo";
import {
  CodeIcon,
  CpuIcon,
  DownloadSimpleIcon,
  EnvelopeIcon,
  FacebookLogoIcon,
  GithubLogoIcon,
  GraduationCapIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  LinkSimpleIcon,
  MapPinIcon,
  PhoneIcon,
  RocketLaunchIcon,
  XLogoIcon,
  type Icon,
} from "@phosphor-icons/react";
import { about, focusAreas, interests, organizations, profile, socials, stats, type FocusIcon, type SocialKey } from "../data";
import { SubHeading } from "../components/chrome";

const focusIcons: Record<FocusIcon, Icon> = {
  code: CodeIcon,
  cpu: CpuIcon,
  rocket: RocketLaunchIcon,
  graduation: GraduationCapIcon,
};

const socialIcons: Record<SocialKey, Icon> = {
  linkedin: LinkedinLogoIcon,
  github: GithubLogoIcon,
  x: XLogoIcon,
  facebook: FacebookLogoIcon,
  instagram: InstagramLogoIcon,
  links: LinkSimpleIcon,
};

function Hero() {
  return (
    <div className="grid gap-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
        <img
          src={profile.avatar}
          alt={profile.name}
          width={112}
          height={112}
          className="size-24 shrink-0 rounded-2xl object-cover ring ring-kumo-line sm:size-28"
        />
        <div className="grid gap-2">
          <div>
            <Badge variant="success" appearance="dot">
              Open to collaborations
            </Badge>
          </div>
          <h1 className="text-3xl font-semibold text-kumo-strong sm:text-4xl">{profile.name}</h1>
          <p className="text-lg text-kumo-subtle">{profile.headline}</p>
        </div>
      </div>

      <p className="max-w-2xl text-lg text-kumo-default">{about.lead}</p>

      <div className="flex flex-wrap items-center gap-2">
        <LinkButton href={`mailto:${profile.email}`} variant="primary" icon={<EnvelopeIcon />}>
          Email me
        </LinkButton>
        <LinkButton href={profile.cv} download variant="secondary" icon={<DownloadSimpleIcon />}>
          Download CV
        </LinkButton>
        <span aria-hidden className="mx-1 hidden h-6 w-px bg-kumo-line sm:block" />
        <ul className="flex flex-wrap" aria-label="Social profiles">
          {socials.map((s) => {
            const IconCmp = socialIcons[s.key];
            return (
              <li key={s.key}>
                <Tooltip
                  content={s.label}
                  render={
                    <LinkButton href={s.href} external variant="ghost" shape="square" icon={<IconCmp />} aria-label={s.label} />
                  }
                />
              </li>
            );
          })}
        </ul>
      </div>

      <dl className="flex flex-wrap gap-x-6 gap-y-2 text-kumo-subtle">
        <div className="flex items-center gap-2">
          <dt className="sr-only">Location</dt>
          <MapPinIcon size={16} aria-hidden />
          <dd>{profile.location}</dd>
        </div>
        <div className="flex items-center gap-2">
          <dt className="sr-only">Email</dt>
          <EnvelopeIcon size={16} aria-hidden />
          <dd>
            <a href={`mailto:${profile.email}`} className="hover:text-kumo-default">
              {profile.email}
            </a>
          </dd>
        </div>
        <div className="flex items-center gap-2">
          <dt className="sr-only">Phone</dt>
          <PhoneIcon size={16} aria-hidden />
          <dd>
            <a href={profile.phone.href} className="hover:text-kumo-default">
              {profile.phone.label}
            </a>
          </dd>
        </div>
      </dl>
    </div>
  );
}

export function About() {
  return (
    <section id="about" aria-label="About" className="grid gap-12 pt-10 pb-12 sm:pt-14">
      <Hero />

      <LayerCard className="grid grid-cols-2 sm:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={[
              "grid gap-0.5 px-5 py-4",
              i % 2 === 1 ? "border-l border-kumo-hairline" : "",
              i > 1 ? "border-t border-kumo-hairline sm:border-t-0" : "",
              i === 2 ? "sm:border-l" : "",
            ].join(" ")}
          >
            <span className="text-2xl font-semibold text-kumo-strong tabular-nums">{s.value}</span>
            <Text variant="secondary">{s.label}</Text>
          </div>
        ))}
      </LayerCard>

      <div className="grid gap-3">
        <SubHeading>Background</SubHeading>
        <div className="grid max-w-3xl gap-3 leading-relaxed">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </div>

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

      <div className="grid gap-10 sm:grid-cols-2">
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
    </section>
  );
}
