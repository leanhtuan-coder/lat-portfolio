import { Button, LayerCard, Text } from "@cloudflare/kumo";
import { CertificateIcon, ImageIcon, TrophyIcon, type Icon } from "@phosphor-icons/react";
import { awards, certificates, type Recognition as Item } from "../data";
import { Section, SubHeading } from "../components/chrome";
import { useMedia } from "../components/media";

export function Recognition() {
  return (
    <Section id="recognition" title="Recognition" description="Awards from innovation contests and certifications in software, UX and AI.">
      <div className="grid gap-3">
        <SubHeading>Honors and awards</SubHeading>
        <RecognitionList items={awards} icon={TrophyIcon} />
      </div>
      <div className="grid gap-3">
        <SubHeading>Certificates</SubHeading>
        <RecognitionList items={certificates} icon={CertificateIcon} />
      </div>
    </Section>
  );
}

function RecognitionList({ items, icon: IconCmp }: { items: Item[]; icon: Icon }) {
  const media = useMedia();

  return (
    <LayerCard>
      <ul className="divide-y divide-kumo-hairline">
        {items.map((item) => (
          <li key={item.title} className="flex items-start gap-3 px-5 py-3.5">
            <span className="flex h-lh items-center text-kumo-subtle">
              <IconCmp size={16} aria-hidden />
            </span>
            <div className="grid min-w-0 flex-1 gap-0.5">
              <Text bold>{item.title}</Text>
              <Text variant="secondary">
                {[item.issuer, item.date].filter(Boolean).join(" · ")}
              </Text>
            </div>
            {item.image && (
              <Button
                variant="ghost"
                size="sm"
                shape="square"
                icon={<ImageIcon />}
                aria-label={`View ${item.title}`}
                onClick={() =>
                  media.open({
                    title: item.title,
                    subtitle: [item.issuer, item.date].filter(Boolean).join(" · "),
                    images: [item.image!],
                  })
                }
              />
            )}
          </li>
        ))}
      </ul>
    </LayerCard>
  );
}
