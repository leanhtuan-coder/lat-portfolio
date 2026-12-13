import { useEffect, useState } from "react";
import { TooltipProvider, useTableOfContentsActiveId } from "@cloudflare/kumo";
import { sections } from "./data";
import { SiteFooter, SiteHeader, container } from "./components/chrome";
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

        <main id="main" className={container}>
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Recognition />
          <Stories />
          <Contact />
        </main>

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
