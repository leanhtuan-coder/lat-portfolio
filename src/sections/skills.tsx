import { Badge, LayerCard, Meter, Text } from "@cloudflare/kumo";
import { skillGroups, toolkit } from "../data";
import { Section, SubHeading } from "../components/chrome";

export function Skills() {
  return (
    <Section id="skills" title="Skills" description="Self-assessed proficiency, plus the tools and methods I use day to day.">
      <ul className="grid gap-4 md:grid-cols-2">
        {skillGroups.map((g) => (
          <li key={g.title}>
            <LayerCard className="flex h-full flex-col">
              <LayerCard.Secondary>
                <h3>{g.title}</h3>
              </LayerCard.Secondary>
              <LayerCard.Primary className="grid flex-1 content-start gap-4 px-5 py-4">
                {g.skills.map((s) => (
                  <Meter key={s.name} label={s.name} value={s.value} />
                ))}
              </LayerCard.Primary>
            </LayerCard>
          </li>
        ))}
      </ul>

      <div className="grid gap-3">
        <SubHeading>Toolkit and methods</SubHeading>
        <LayerCard>
          <dl className="divide-y divide-kumo-hairline">
            {toolkit.map((t) => (
              <div key={t.title} className="grid gap-x-6 gap-y-2 px-5 py-4 sm:grid-cols-[11rem_1fr]">
                <dt>
                  <Text bold as="span">
                    {t.title}
                  </Text>
                </dt>
                <dd>
                  <ul className="flex flex-wrap gap-1.5">
                    {t.items.map((i) => (
                      <li key={i}>
                        <Badge variant="secondary">{i}</Badge>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </LayerCard>
      </div>
    </Section>
  );
}
