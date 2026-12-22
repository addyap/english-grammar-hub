/**
 * Search-result titles and descriptions for topics where the on-page title
 * (registry `title`, also the H1 and every link label) and the first
 * explanation paragraph don't make a good Google snippet. Used only for
 * <title>, meta description and OG/Twitter tags, by TopicPage (useSeo) and
 * scripts/prerender-heads.ts. Topics not listed keep the defaults.
 *
 * Written from Search Console queries (Sep–Dec 2026) for the pages with the
 * most impressions and the lowest click-through. Keep titles under ~50
 * characters (" | Grammatica" is added) and descriptions under 155, and only
 * promise what the page actually covers.
 */
export const topicSeo: Record<string, { title: string; description: string }> = {
  "result-connectors": {
    title: "Therefore vs Consequently vs As a Result",
    description:
      "When to use therefore, consequently and as a result, how they differ from so, and how to punctuate them. Clear examples and 20 practice questions.",
  },
  "neednt-have-didnt-need-to": {
    title: "Needn't Have vs Didn't Need To: The Difference",
    description:
      "Needn't have done: you did it, but it wasn't necessary. Didn't need to do: it wasn't necessary. See the difference, then practise with 20 questions.",
  },
  "adverbs-of-frequency": {
    title: "Adverbs of Frequency: Position in a Sentence",
    description:
      "Where do always, usually, often and never go? Before the main verb, after be, after the first auxiliary. Simple rules, examples and 20 practice questions.",
  },
  "mustnt-vs-dont-have-to": {
    title: "Mustn't vs Don't Have To: Opposite Meanings",
    description:
      "Mustn't means it's not allowed; don't have to means it's not necessary. Clear examples of both, then 20 practice questions.",
  },
  "future-time-clauses": {
    title: "Time Clauses: When, Until, As Soon As (Rules)",
    description:
      "After when, until, before and as soon as, use the present, not will, for the future: I'll call you when I arrive. Rules, examples and 20 exercises.",
  },
  "adverbs-of-degree-fairly-rather-quite": {
    title: "Fairly, Rather, Quite or Pretty? Meaning & Use",
    description:
      "Fairly, rather, quite and pretty are adverbs of degree between 'a bit' and 'very'. See how strong each is, when pretty sounds informal, and practise.",
  },
  "borrow-vs-lend": {
    title: "Borrow vs Lend: What's the Difference?",
    description:
      "Borrow means take for a while; lend (lent, lent) means give for a while. Can I borrow your pen? Can you lend me your pen? Examples and 20 exercises.",
  },
  "remember-forget-stop-try-ing-vs-to": {
    title: "Remember, Forget, Stop, Try: -ing or To?",
    description:
      "Remember doing or remember to do? Stopped smoking or stopped to smoke? The meaning changes with -ing or to. Clear rules, examples and 20 exercises.",
  },
  "future-will-going-to": {
    title: "Will vs Going To: The Difference, with Examples",
    description:
      "Will for decisions made now, promises, offers and opinions; going to for plans and predictions based on evidence. Clear examples and 20 practice questions.",
  },
  "participle-clauses": {
    title: "Participle Clauses: Rules, Examples & Exercises",
    description:
      "How participle clauses like Having finished… shorten time, reason and result clauses, how to avoid dangling participles, and 20 C1 practice questions.",
  },
  "personal-possessive-pronouns": {
    title: "Personal & Possessive Pronouns: I, me, my, mine",
    description:
      "Subject, object and possessive pronouns and possessive determiners: I, me, my, mine; she, her, hers. Simple rules, examples and 20 practice questions.",
  },
  "passive-perfect-continuous-future": {
    title: "Passive Voice: Perfect, Continuous & Future",
    description:
      "Form the passive in other tenses: has been decided, is being repaired, will be signed, will have been completed. Clear examples and 20 practice questions.",
  },
};
