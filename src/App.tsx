import { useEffect, useState } from "react";
import { TooltipProvider, useTableOfContentsActiveId } from "@cloudflare/kumo";
import { sections } from "./data";
import { ProfileCard, SectionNav, SiteFooter, SiteHeader } from "./components/chrome";
import { MediaProvider } from "./components/media";
import { About } from "./sections/about";
import { Experience } from "./sections/experience";
import { Projects } from "./sections/projects";
import { Skills } from "./sections/skills";
import { Recognition } from "./sections/recognition";
import { Stories } from "./sections/stories";
import { Contact } from "./sections/contact";

const ids = sections.map((s) => s.id);

export function App() {
  // The activation line sits just under the sticky header.
  const { activeId: spied, selectSection } = useTableOfContentsActiveId({ ids, offset: 120 });
  const atBottom = useAtPageBottom();
  // The last section is too short to ever reach the activation line, so
  // hitting the bottom of the page selects it.
  const activeId = atBottom ? ids[ids.length - 1] : spied;

  return (
    <TooltipProvider>
      <MediaProvider>
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-kumo-base px-3 py-2 ring ring-kumo-line focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Skip to content
        </a>
        <SiteHeader activeId={activeId} onSelect={selectSection} />

        <div className="mx-auto grid max-w-6xl gap-8 px-4 pt-6 pb-16 sm:px-6 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-12 lg:pt-10">
          <aside className="grid content-start gap-6 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:self-start lg:overflow-y-auto">
            <ProfileCard />
            <SectionNav activeId={activeId} onSelect={selectSection} />
          </aside>

          <main id="main" className="min-w-0">
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Recognition />
            <Stories />
            <Contact />
          </main>
        </div>

        <SiteFooter />
      </MediaProvider>
    </TooltipProvider>
  );
}

function useAtPageBottom() {
  const [atBottom, setAtBottom] = useState(false);
  useEffect(() => {
    const check = () =>
      setAtBottom(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8);
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);
  return atBottom;
}
