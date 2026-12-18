GRAMMAR.add({
  id: "future-time-clauses",
  title: "Future time clauses (when, until, as soon as)",
  category: "tenses",
  level: "B1",
  summary: "After when, until, as soon as, before, once, if, unless… use the present for the future — not will.",
  polishTrap: "Polish uses the future after kiedy, zanim, jak tylko, dopóki: \"Zadzwonię, kiedy wyląduję\", \"Zostaniemy, dopóki nie skończymy studiów\". Translated word for word this gives \"when I will land\" and \"until we will finish\". Two extra traps: \"dopóki nie\" tempts you to add a negative (\"until we don't graduate\"), and \"być po studiach / zostać absolwentem\" tempts \"we are graduated\" — but graduate is an ordinary active verb. Real Preply correction: \"until we are graduated\" → \"until we graduate\".",
  rules: [
    {
      heading: "Present simple after time words",
      body: "<p>In a clause starting with <strong>when, as soon as, before, after, until / till, once, by the time, while</strong> that refers to the future, use the <strong>present simple</strong>. The future is already shown by the main clause (<em>will, going to</em>, an imperative…).</p><table><thead><tr><th>Main clause (future)</th><th>Time clause (present)</th></tr></thead><tbody><tr><td>I'll ping you</td><td>when the build <strong>finishes</strong>.</td></tr><tr><td>Don't merge</td><td>before the tests <strong>pass</strong>.</td></tr><tr><td>The demo will be ready</td><td>by the time the client <strong>arrives</strong>.</td></tr></tbody></table><p>The order of the clauses doesn't matter; use a comma when the time clause comes first.</p>",
      examples: [
        { en: "I'll call you when I land in Warsaw.", note: "not: when I will land" },
        { en: "As soon as the PR is approved, I'll merge it.", note: "passive present is fine too" },
        { en: "We'll share a flat until we graduate.", note: "Preply correction: not until we are graduated" }
      ]
    },
    {
      heading: "Same rule after if, unless, in case, as long as",
      body: "<p>Conditional words behave the same way: <strong>if, unless, in case, as long as, provided (that)</strong> + present for future meaning.</p><p><strong>Until</strong> and <strong>unless</strong> already contain the idea of \"not\" from Polish \"dopóki nie / chyba że\" — don't add another negative.</p>",
      examples: [
        { en: "If it rains tomorrow, I'll run on the treadmill.", note: "not: If it will rain" },
        { en: "We won't hit the deadline unless the API team delivers this week.", note: "not: unless … won't deliver" },
        { en: "I won't deploy until the tests pass.", note: "not: until the tests don't pass" }
      ]
    },
    {
      heading: "Present perfect for 'first finish, then…'",
      body: "<p>Use the <strong>present perfect</strong> in the time clause to stress that one action will be <strong>completed</strong> before the other starts. With <em>when, as soon as, once, after</em> both forms are usually fine; the present perfect just emphasises completion.</p>",
      examples: [
        { en: "As soon as I've finished the review, I'll send you my comments." },
        { en: "Once we've migrated the data, we can switch off the old service." },
        { en: "I'll start the deployment when QA has approved the release.", note: "= when QA approves" }
      ]
    },
    {
      heading: "When will IS correct",
      body: "<p>The rule applies to <strong>time/condition clauses</strong> (answering \"when?\" / \"on what condition?\"). If <em>when</em> or <em>if</em> starts a <strong>question</strong> or an <strong>object clause</strong> (after <em>know, ask, wonder, not sure</em>), it means \"at what time / whether\" and <strong>will</strong> is normal.</p><p>And remember: <strong>graduate</strong> is an active, intransitive verb — <em>I graduated from Warsaw University of Technology</em>, <em>we graduate next year</em> — never <em>be graduated</em>.</p>",
      examples: [
        { en: "When will the new design system be ready?", note: "direct question" },
        { en: "I don't know when it will be ready.", note: "object of know → will" },
        { en: "I'm not sure if the client will accept the estimate.", note: "if = whether → will" }
      ]
    }
  ],
  mistakes: [
    { wrong: "I'll call you when I will land.", right: "I'll call you when I land.", why: "Time clause with future meaning → present simple." },
    { wrong: "We'll share a flat until we are graduated.", right: "We'll share a flat until we graduate.", why: "Present after until, and graduate is active — not be graduated." },
    { wrong: "I won't merge until the tests don't pass.", right: "I won't merge until the tests pass.", why: "until already means 'up to the moment' — no extra negative." },
    { wrong: "If it will rain, I'll run on the treadmill.", right: "If it rains, I'll run on the treadmill.", why: "Condition clause → present simple." },
    { wrong: "As soon as I will have finished, I'll send it.", right: "As soon as I've finished, I'll send it.", why: "Present perfect (not future perfect) in the time clause." }
  ],
  exercises: [
    { type: "choice", q: "I'll ping you as soon as the build ___.", options: ["finishes", "will finish", "is going to finish", "finished"], answer: 0, explain: "as soon as + present simple for the future." },
    { type: "choice", q: "We'll live in a student dorm until we ___.", options: ["graduate", "are graduated", "will graduate", "will be graduated"], answer: 0, explain: "until + present; graduate is an active verb." },
    { type: "choice", q: "Please don't merge anything before the tests ___.", options: ["pass", "will pass", "would pass"], answer: 0, explain: "before + present simple for future meaning." },
    { type: "choice", q: "Nobody knows when the new design system ___ ready.", options: ["will be", "is", "has been"], answer: 0, explain: "when here starts an object clause (= at what time) → will is correct." },
    { type: "choice", q: "We won't hit the deadline unless the API team ___ the endpoint this week.", options: ["delivers", "will deliver", "doesn't deliver", "won't deliver"], answer: 0, explain: "unless + present; no double negative." },
    { type: "gap", q: "I'll start the deployment once QA ___ (approve) the release.", answers: ["approves", "has approved"], explain: "once + present simple or present perfect." },
    { type: "gap", q: "We'll stay on the call until the incident ___ (resolve).", answers: ["is resolved", "has been resolved"], explain: "until + present (here passive): is resolved / has been resolved." },
    { type: "gap", q: "If it ___ (rain) tomorrow, I'll do my run on the treadmill.", answers: ["rains"], explain: "if + present simple for a future condition." },
    { type: "gap", q: "As soon as I ___ (get) the link to your PR, I'll review it.", answers: ["get", "have got", "'ve got", "have gotten"], explain: "as soon as + present simple (or present perfect)." },
    { type: "fix", q: "I'll call you when I will land in Warsaw.", answers: ["I'll call you when I land in Warsaw.", "I will call you when I land in Warsaw.", "I'll call you when I've landed in Warsaw.", "I will call you when I've landed in Warsaw.", "I'll call you when I have landed in Warsaw.", "I will call you when I have landed in Warsaw."], explain: "No will after when in a time clause." },
    { type: "fix", q: "We'll share a flat until we are graduated.", answers: ["We'll share a flat until we graduate.", "We will share a flat until we graduate."], explain: "until + present simple; graduate is active, not be graduated." },
    { type: "fix", q: "I won't deploy until the tests don't pass.", answers: ["I won't deploy until the tests pass.", "I will not deploy until the tests pass.", "I won't deploy until the tests have passed.", "I will not deploy until the tests have passed."], explain: "until already contains the 'not yet' idea — no extra negative." }
  ]
});
