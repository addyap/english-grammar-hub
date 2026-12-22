import { useEffect, useState } from "react";

/** True when the browser's main language is French. Checked after mount, so prerendered HTML never contains the block. */
function useFrenchBrowser(): boolean {
  const [french, setFrench] = useState(false);
  useEffect(() => {
    setFrench(navigator.language.toLowerCase().startsWith("fr"));
  }, []);
  return french;
}

/**
 * A short pointer to Antony Addy's English courses, shown only to visitors
 * whose browser is in French: the courses are run in France (in person on the
 * Côte d'Azur, remotely across France), and most Grammatica readers are not.
 */
const FrenchCourseLink = () => {
  const french = useFrenchBrowser();
  if (!french) return null;

  return (
    <aside lang="fr" className="mt-8 rounded-lg border border-border bg-card p-5" aria-labelledby="fr-course-title">
      <h2 id="fr-course-title" className="font-display text-base font-semibold text-foreground">
        Envie d'aller plus loin avec un formateur ?
      </h2>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
        Antony Addy, le formateur derrière Grammatica, propose des cours d'anglais à distance partout en France, en
        individuel ou en petit groupe.
      </p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <a
          href="https://www.antonyaddy.com/cours-anglais-a-distance"
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Voir les cours à distance →
        </a>
        <a
          href="https://www.antonyaddy.com/test-de-positionnement"
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border px-4 text-sm font-semibold text-foreground transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Tester mon niveau gratuitement
        </a>
      </div>
    </aside>
  );
};

export default FrenchCourseLink;
