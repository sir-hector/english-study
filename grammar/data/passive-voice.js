GRAMMAR.add({
  id: "passive-voice",
  title: "Passive voice",
  category: "verbs",
  level: "B1",
  summary: "be + past participle: focus on what happened, not who did it — but only with verbs that take an object.",
  polishTrap: "Polish prefers impersonal forms (\"Naprawiono błąd\", \"Mówi się, że…\") and reflexive się (\"Błąd się pojawił\", \"Zdarzyło się\"), so Polish speakers either avoid the English passive or build passives from verbs that can't have one: \"the incident was happened\", \"we are graduated\" (from \"być po studiach\"). English passive needs a verb that takes an object; happen, occur, arrive and graduate don't. Real Preply correction: \"until we are graduated\" → \"until we graduate\".",
  rules: [
    {
      heading: "Form: be + past participle",
      body: "<p>The tense is carried by <strong>be</strong>; the main verb is always the <strong>past participle</strong> (3rd form).</p><table><thead><tr><th>Tense</th><th>Passive</th></tr></thead><tbody><tr><td>Present simple</td><td>The tests <strong>are run</strong> on every push.</td></tr><tr><td>Present continuous</td><td>Your PR <strong>is being reviewed</strong>.</td></tr><tr><td>Past simple</td><td>The bug <strong>was fixed</strong> yesterday.</td></tr><tr><td>Past continuous</td><td>The DB <strong>was being migrated</strong> when it failed.</td></tr><tr><td>Present perfect</td><td>The feature <strong>has been deployed</strong>.</td></tr><tr><td>Past perfect</td><td>The data <strong>had been deleted</strong> before we noticed.</td></tr><tr><td>will / going to</td><td>It <strong>will be released</strong> / <strong>is going to be released</strong> on Monday.</td></tr><tr><td>Modals</td><td>This <strong>can be done</strong> / <strong>must be tested</strong> / <strong>should be reviewed</strong>.</td></tr></tbody></table>",
      examples: [
        { en: "The login form is being redesigned at the moment." },
        { en: "This task can be done by a junior developer." },
        { en: "All feature flags will be removed before the release." }
      ]
    },
    {
      heading: "When to use it (and the by-agent)",
      body: "<p>Use the passive when the <strong>action or result</strong> matters more than the doer:</p><ul><li>the agent is <strong>unknown</strong> or <strong>obvious</strong>: <em>My laptop was stolen.</em></li><li>the agent is <strong>unimportant</strong>: <em>The tests are run on every push.</em></li><li><strong>formal / technical writing</strong>: incident reports, release notes, documentation, news.</li></ul><p>Add <strong>by + agent</strong> only when it is new or important information.</p>",
      examples: [
        { en: "The issue was resolved at 14:00 and the service is stable.", note: "incident report style" },
        { en: "The fix was suggested by an AI code reviewer.", note: "agent is the interesting part" },
        { en: "Thousands of articles are published every day.", note: "no agent needed" }
      ]
    },
    {
      heading: "No passive with intransitive verbs",
      body: "<p>Only verbs that take an <strong>object</strong> can be passive. Verbs with no object — <strong>happen, occur, arrive, graduate, die, appear, disappear, exist, fall, rise, consist of</strong> — are <strong>always active</strong>, even when the meaning feels passive in Polish.</p>",
      examples: [
        { en: "The outage happened during the deployment.", note: "not: was happened" },
        { en: "The error occurs only in Safari.", note: "not: is occurred" },
        { en: "We'll share a flat until we graduate.", note: "Preply correction: not until we are graduated" },
        { en: "My sister graduated from university last year." }
      ]
    },
    {
      heading: "Passive and accountability",
      body: "<p>The passive can <strong>hide responsibility</strong>. <em>\"Mistakes were made\"</em> sounds evasive in a personal message, because it avoids saying <em>who</em>. When you are taking ownership, use the active.</p><ul><li>Blameless <strong>post-mortem</strong> about systems: passive is fine — <em>The config was changed without review.</em></li><li>Your <strong>own</strong> mistake with a client or manager: active — <em>I deployed the wrong config. I've already rolled it back.</em></li></ul>",
      examples: [
        { en: "Mistakes were made.", note: "vague — who made them?" },
        { en: "I made a mistake in the estimate, and I'll send a corrected one today.", note: "clear ownership" }
      ]
    }
  ],
  mistakes: [
    { wrong: "The incident was happened after the config change.", right: "The incident happened after the config change.", why: "happen has no object → no passive." },
    { wrong: "We'll share a flat until we are graduated.", right: "We'll share a flat until we graduate.", why: "graduate is intransitive → active." },
    { wrong: "Your PR is reviewing now.", right: "Your PR is being reviewed now.", why: "The PR doesn't review — passive continuous: is being + past participle." },
    { wrong: "The tests were wrote by the AI assistant.", right: "The tests were written by the AI assistant.", why: "Passive needs the past participle (written), not the past simple." },
    { wrong: "This bug must fixed before the release.", right: "This bug must be fixed before the release.", why: "Modal passive: modal + be + past participle." },
    { wrong: "Mistakes were made with the deployment.", right: "I made a mistake with the deployment.", why: "When you're taking ownership, the vague passive sounds evasive." }
  ],
  exercises: [
    { type: "choice", q: "The bug ___ by Anna's hotfix yesterday.", options: ["was fixed", "fixed", "has fixed", "was fixing"], answer: 0, explain: "Past passive: was + past participle." },
    { type: "choice", q: "The outage ___ during the deployment.", options: ["happened", "was happened", "has been happened", "is happened"], answer: 0, explain: "happen is intransitive → no passive." },
    { type: "choice", q: "Your PR ___ right now — Tom is going through it.", options: ["is being reviewed", "is reviewed", "is reviewing", "has reviewed"], answer: 0, explain: "In progress now + passive → is being + past participle." },
    { type: "choice", q: "All feature flags ___ before the release next week.", options: ["will be removed", "will remove", "will be remove", "are removing"], answer: 0, explain: "Future passive: will be + past participle." },
    { type: "choice", q: "Which sentence to a client takes clear ownership of the problem?", options: ["I deployed the wrong config.", "Mistakes were made.", "The wrong config was deployed."], answer: 0, explain: "The active with I says who did it; the passive hides responsibility." },
    { type: "gap", q: "Thousands of articles about AI ___ (publish) every day.", answers: ["are published"], explain: "Present simple passive: are + past participle." },
    { type: "gap", q: "Today's planning meeting ___ (cancel) — the client is ill.", answers: ["has been cancelled", "has been canceled", "was cancelled", "was canceled"], explain: "Passive: has been / was + past participle." },
    { type: "gap", q: "The login form ___ (redesign) at the moment, so please don't touch it.", answers: ["is being redesigned"], explain: "Present continuous passive: is being + past participle." },
    { type: "gap", q: "I ___ (hire) by my current company three years ago.", answers: ["was hired"], explain: "Past simple passive with a past time expression." },
    { type: "fix", q: "The incident was happened after the config change.", answers: ["The incident happened after the config change."], explain: "happen has no object → active only." },
    { type: "fix", q: "My sister was graduated from Warsaw University last year.", answers: ["My sister graduated from Warsaw University last year."], explain: "graduate is intransitive → active." },
    { type: "fix", q: "This bug must fixed before the release.", answers: ["This bug must be fixed before the release.", "This bug must be fixed before release."], explain: "Modal passive: must be + past participle." }
  ]
});
