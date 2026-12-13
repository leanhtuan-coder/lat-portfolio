import { Badge, LayerCard, Text } from "@cloudflare/kumo";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { stories, type Story } from "../data";
import { Section } from "../components/chrome";
import { useMedia } from "../components/media";

export function Stories() {
  const media = useMedia();

  const openStory = (s: Story) =>
    media.open({
      title: s.title,
      subtitle: `${s.tag} · ${s.date}`,
      body: (
        <>
          {s.body.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          {s.credit && <p className="text-kumo-subtle italic">{s.credit}</p>}
        </>
      ),
      images: [s.cover, ...s.gallery],
    });

  return (
    <Section id="stories" title="Stories" description="Notes and photos from milestones along the way.">
      <ul className="grid gap-4 md:grid-cols-2">
        {stories.map((s) => (
          <li key={s.title}>
            <LayerCard className="h-full overflow-hidden">
              <button
                type="button"
                onClick={() => openStory(s)}
                className="group flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-kumo-focus"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-kumo-recessed">
                  <img
                    src={s.cover}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2 px-5 py-4">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{s.tag}</Badge>
                    <Text variant="secondary" as="time">
                      {s.date}
                    </Text>
                  </div>
                  <Text variant="heading" as="h3">
                    {s.title}
                  </Text>
                  <Text variant="secondary">{s.summary}</Text>
                  <span className="mt-auto flex items-center gap-1.5 pt-1 text-base font-medium text-kumo-link">
                    Read story · {s.gallery.length + 1} photos
                    <ArrowRightIcon size={14} aria-hidden />
                  </span>
                </div>
              </button>
            </LayerCard>
          </li>
        ))}
      </ul>
    </Section>
  );
}
