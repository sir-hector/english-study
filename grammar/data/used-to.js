GRAMMAR.add({
  id: "used-to",
  title: "used to, would, be used to, get used to",
  category: "tenses",
  level: "B2",
  summary: "used to do = past habit/state; would do = repeated past action; be/get used to doing = accustomed.",
  polishTrap: "Polish expresses past habits with the imperfective past (\"Kiedyś biegałem codziennie\") and being accustomed with \"być przyzwyczajonym do\" / \"przyzwyczaić się do\" + noun. English packs both ideas into similar-looking phrases, so Polish speakers mix them: \"I'm used to work\" (should be working), \"I used to working\", \"I use to drink coffee\" for a present habit (there is no present form), and \"I would have long hair\" (would can't describe states).",
  rules: [
    {
      heading: "used to + base form — past habits and states",
      body: "<p><strong>used to + base form</strong> = something that was true regularly or for a long time in the past and <strong>is not true now</strong>. It works for both <strong>actions</strong> (habits) and <strong>states</strong> (be, have, like, live, know…).</p><ul><li>Negative: <strong>didn't use to</strong> (no <em>d</em> after did) — or the more formal <em>used not to</em>.</li><li>Question: <strong>Did you use to…?</strong></li><li>There is <strong>no present form</strong>: for present habits use <em>usually</em> + present simple.</li></ul>",
      examples: [
        { en: "I used to work in a software house before I joined this team.", note: "not true now" },
        { en: "I didn't use to like code reviews, but now I find them useful." },
        { en: "Did you use to write tests before you joined us?" },
        { en: "I usually run five times a week.", note: "present habit — not: I use to run" }
      ]
    },
    {
      heading: "would — repeated past actions only",
      body: "<p><strong>would + base form</strong> can replace <em>used to</em> for <strong>repeated actions</strong> in the past, often in nostalgic storytelling. It needs a clear past time frame (<em>When I was a student…, Every summer…</em>).</p><p>It <strong>cannot</strong> be used for <strong>states</strong> (be, have, live, like, know, believe…). For states use <em>used to</em> or past simple.</p><table><thead><tr><th>Meaning</th><th>used to</th><th>would</th></tr></thead><tbody><tr><td>Repeated action</td><td>✔ I used to code all night.</td><td>✔ I would code all night.</td></tr><tr><td>State</td><td>✔ I used to have long hair.</td><td>✘ I would have long hair.</td></tr></tbody></table>",
      examples: [
        { en: "When I was at university, I would code until 3 a.m. every night.", note: "repeated action" },
        { en: "Every summer my grandfather would take me fishing." },
        { en: "I used to be very shy in meetings.", note: "state → not: I would be" }
      ]
    },
    {
      heading: "be used to + -ing / noun — accustomed",
      body: "<p><strong>be used to</strong> = be accustomed to something, so it is no longer strange or difficult. Here <strong>to</strong> is a <strong>preposition</strong>, so it is followed by a <strong>noun</strong>, <strong>pronoun</strong> or <strong>-ing form</strong> — never the base form. It works in any tense: <em>I'm used to / I was used to / I'll be used to</em>.</p>",
      examples: [
        { en: "I'm used to working remotely.", note: "not: I'm used to work" },
        { en: "She isn't used to tight deadlines yet." },
        { en: "Are you used to the British accent on your Preply lessons?" }
      ]
    },
    {
      heading: "get used to + -ing / noun — becoming accustomed",
      body: "<p><strong>get used to</strong> = the <strong>process</strong> of becoming accustomed. Typical forms: <em>I'm getting used to…, I got used to…, You'll get used to it, It took me a while to get used to…</em></p><p>Quick test: <strong>used to + verb</strong> → past habit. <strong>be/get used to + -ing</strong> → accustomed.</p>",
      examples: [
        { en: "I'm still getting used to the new monorepo setup." },
        { en: "It took me months to get used to speaking English in meetings." },
        { en: "The new linter rules are annoying, but you'll get used to them." }
      ]
    }
  ],
  mistakes: [
    { wrong: "I'm used to work under pressure.", right: "I'm used to working under pressure.", why: "In be used to, to is a preposition → -ing." },
    { wrong: "I didn't used to like running.", right: "I didn't use to like running.", why: "After did, use the base form use." },
    { wrong: "I use to drink coffee every morning.", right: "I usually drink coffee every morning.", why: "used to has no present form — use usually + present simple." },
    { wrong: "When I was a junior, I would be very shy.", right: "When I was a junior, I used to be very shy.", why: "would can't describe states like be." },
    { wrong: "I can't get used to wake up so early.", right: "I can't get used to waking up so early.", why: "get used to + -ing." }
  ],
  exercises: [
    { type: "choice", q: "I ___ coffee every day, but now I only drink green tea.", options: ["used to drink", "was used to drinking", "use to drink"], answer: 0, explain: "Past habit that stopped → used to + base form." },
    { type: "choice", q: "When I was at university, I ___ have long hair.", options: ["used to", "would", "was used to"], answer: 0, explain: "have (= possess) is a state → used to, not would." },
    { type: "choice", q: "After two years of remote work, I'm ___ in an office.", options: ["not used to working", "not used to work", "not use to work"], answer: 0, explain: "be used to + -ing (to is a preposition)." },
    { type: "choice", q: "___ work at weekends before you joined this team?", options: ["Did you use to", "Did you used to", "Were you used to", "Used you to"], answer: 0, explain: "Question: Did you use to + base form." },
    { type: "choice", q: "Every summer, my grandfather ___ take me fishing on the Vistula.", options: ["would", "was used to", "is used to"], answer: 0, explain: "Repeated past action → would (used to also possible)." },
    { type: "gap", q: "I ___ (not / like) running, but now I can't imagine a week without it.", answers: ["didn't use to like", "did not use to like", "used not to like"], explain: "Negative past habit/state → didn't use to + base form." },
    { type: "gap", q: "It took me months to get used to ___ (speak) English in meetings.", answers: ["speaking"], explain: "get used to + -ing." },
    { type: "gap", q: "I'm still ___ (get) used to the new monorepo setup.", answers: ["getting"], explain: "Process of becoming accustomed → be getting used to." },
    { type: "gap", q: "We ___ (habit that has stopped) deploy manually every Friday; now the pipeline does it.", answers: ["used to", "would"], explain: "Repeated past action no longer true → used to (or would)." },
    { type: "fix", q: "I am used to wake up at 6, so early stand-ups don't bother me.", answers: ["I am used to waking up at 6, so early stand-ups don't bother me.", "I'm used to waking up at 6, so early stand-ups don't bother me.", "I am used to waking up at 6, so early stand-ups do not bother me.", "I'm used to waking up at 6, so early stand-ups do not bother me."], explain: "be used to + -ing." },
    { type: "fix", q: "I didn't used to like code reviews.", answers: ["I didn't use to like code reviews.", "I did not use to like code reviews.", "I used not to like code reviews."], explain: "After did → base form use." },
    { type: "fix", q: "When I was a junior, I would be very shy in meetings.", answers: ["When I was a junior, I used to be very shy in meetings.", "When I was a junior, I was very shy in meetings."], explain: "would can't be used for states → used to (or past simple)." }
  ]
});
