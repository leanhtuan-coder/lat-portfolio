import { useState } from "react";
import { Badge, Button, LayerCard, Tabs, Tooltip } from "@cloudflare/kumo";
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
  const subtitle = [entry.role, entry.period].filter(Boolean).join(" · ");

  return (
    <li className="grid gap-x-8 gap-y-1.5 px-5 py-4 sm:grid-cols-[8.5rem_minmax(0,1fr)]">
      <span className="text-kumo-subtle tabular-nums sm:pt-px">{entry.period}</span>
      <div className="grid gap-1.5">
        <div className="flex items-start justify-between gap-3">
          <div className="grid min-w-0 gap-0.5">
            <h3 className="flex flex-wrap items-center gap-x-2 gap-y-1 text-lg font-semibold text-kumo-strong">
              {entry.title}
              {entry.current && (
                <Badge variant="success" appearance="dot">
                  Current
                </Badge>
              )}
            </h3>
            {entry.role && <p className="font-medium text-kumo-default">{entry.role}</p>}
          </div>
          {entry.image && (
            <Tooltip
              content="View photo"
              render={
                <Button
                  variant="ghost"
                  shape="square"
                  size="sm"
                  icon={<ImageIcon />}
                  aria-label={`View photo: ${entry.title}`}
                  onClick={() => media.open({ title: entry.title, subtitle, images: [entry.image!] })}
                />
              }
            />
          )}
        </div>
        {entry.text && <p className="max-w-3xl leading-relaxed text-kumo-subtle">{entry.text}</p>}
      </div>
    </li>
  );
}
