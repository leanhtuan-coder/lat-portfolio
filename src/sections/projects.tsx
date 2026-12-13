import { Badge, Button, LayerCard, Text } from "@cloudflare/kumo";
import { ImageIcon } from "@phosphor-icons/react";
import { projects } from "../data";
import { Section } from "../components/chrome";
import { useMedia } from "../components/media";

export function Projects() {
  const media = useMedia();

  return (
    <Section id="projects" title="Projects" description="Software I've designed and shipped, from government tooling to student apps.">
      <ul className="grid gap-4 md:grid-cols-2">
        {projects.map((p) => (
          <li key={p.title}>
            <LayerCard className="flex h-full flex-col">
              <LayerCard.Secondary className="flex items-center justify-between gap-3">
                <span className="tabular-nums">{p.period}</span>
                {p.current && <Badge variant="success" appearance="dot">Active</Badge>}
              </LayerCard.Secondary>
              <LayerCard.Primary className="flex flex-1 flex-col gap-3 px-5 py-4">
                <div className="grid gap-0.5">
                  <Text variant="heading" as="h3">
                    {p.title}
                  </Text>
                  <Text variant="secondary">{p.role}</Text>
                </div>
                <Text>
                  <span className="leading-relaxed">{p.text}</span>
                </Text>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1">
                  <ul className="flex flex-wrap gap-1.5" aria-label="Built with">
                    {p.stack.map((s) => (
                      <li key={s}>
                        <Badge variant="outline">{s}</Badge>
                      </li>
                    ))}
                  </ul>
                  {p.image && (
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={<ImageIcon />}
                      onClick={() => media.open({ title: p.title, subtitle: `${p.role} · ${p.period}`, images: [p.image!] })}
                    >
                      Screenshot
                    </Button>
                  )}
                </div>
              </LayerCard.Primary>
            </LayerCard>
          </li>
        ))}
      </ul>
    </Section>
  );
}
