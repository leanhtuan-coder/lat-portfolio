import { useState } from "react";
import { Badge, Button, LayerCard, Tabs, Text } from "@cloudflare/kumo";
import { ImageIcon } from "@phosphor-icons/react";
import { activities, education, experience, type TimelineEntry } from "../data";
import { Section } from "../components/chrome";
import { useMedia } from "../components/media";

const groups = {
  work: { label: "Work", entries: experience },
  education: { label: "Education", entries: education },
  activities: { label: "Activities", entries: activities },
} as const;

type GroupKey = keyof typeof groups;

export function Experience() {
  const [group, setGroup] = useState<GroupKey>("work");
  const entries = groups[group].entries;

  return (
    <Section
      id="experience"
      title="Experience"
      description="Companies, teams and communities I've built or helped run."
    >
      <Tabs
        variant="segmented"
        value={group}
        onValueChange={(v) => setGroup(v as GroupKey)}
        className="w-fit max-w-full"
        tabs={(Object.keys(groups) as GroupKey[]).map((key) => ({
          value: key,
          label: (
            <span className="flex items-center gap-1.5">
              {groups[key].label}
              <span className="text-kumo-subtle tabular-nums">{groups[key].entries.length}</span>
            </span>
          ),
        }))}
      />

      <LayerCard>
        <ol className="divide-y divide-kumo-hairline">
          {entries.map((entry) => (
            <TimelineRow key={`${entry.title}-${entry.period}`} entry={entry} />
          ))}
        </ol>
      </LayerCard>
    </Section>
  );
}

function TimelineRow({ entry }: { entry: TimelineEntry }) {
  const media = useMedia();

  return (
    <li className="grid gap-x-6 gap-y-1 px-5 py-4 sm:grid-cols-[9.5rem_1fr]">
      <Text variant="secondary" as="span">
        <span className="tabular-nums">{entry.period}</span>
      </Text>
      <div className="grid gap-1.5">
        <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
          <div className="grid gap-0.5">
            <span className="flex flex-wrap items-center gap-2">
              <Text variant="heading" as="h3">
                {entry.title}
              </Text>
              {entry.current && <Badge variant="success" appearance="dot">Current</Badge>}
            </span>
            {entry.role && <Text bold>{entry.role}</Text>}
          </div>
          {entry.image && (
            <Button
              variant="ghost"
              size="sm"
              icon={<ImageIcon />}
              onClick={() =>
                media.open({
                  title: entry.title,
                  subtitle: [entry.role, entry.period].filter(Boolean).join(" · "),
                  images: [entry.image!],
                })
              }
            >
              Photo
            </Button>
          )}
        </div>
        {entry.text && (
          <Text variant="secondary">
            <span className="leading-relaxed">{entry.text}</span>
          </Text>
        )}
      </div>
    </li>
  );
}
