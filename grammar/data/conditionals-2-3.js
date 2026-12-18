GRAMMAR.add({
  id: "conditionals-2-3",
  title: "Conditionals: second, third & mixed",
  category: "sentences",
  level: "B2",
  summary: "Unreal conditions: if + past → would (now), if + had done → would have done (past), and mixes of the two. No would after if.",
  polishTrap: "Polish has one conditional for everything — \"Gdybym wiedział, powiedziałbym ci\" can mean 'if I knew' or 'if I had known' — so learners don't separate the second from the third conditional. Polish also puts \"-by\" in both halves, which produces \"If I would know…\" and \"If I would have known…\". English never uses would in the if-clause; the time is shown by the tense (past vs past perfect).",
  rules: [
    {
      heading: "Second conditional: unreal present or unlikely future",
      body: "<p><strong>if + past simple, would / could / might + base form</strong>. The past tense doesn't mean past time — it means <em>not real</em>: an imaginary present or an unlikely future.</p><p>With <em>be</em>, <strong>were</strong> is used for all persons in careful English (<em>If I were you</em>). <em>If I/he was</em> is common in informal speech, but <em>If I were you</em> is the fixed phrase for advice.</p>",
      examples: [
        { en: "If I had more time, I would write proper end-to-end tests.", note: "but I don't have time" },
        { en: "If the app were faster, more people would use it." },
        { en: "If I were you, I'd push back on that deadline.", note: "advice" },
        { en: "If we moved to Oslo, we could afford a bigger flat.", note: "unlikely future" }
      ]
    },
    {
      heading: "Third conditional: unreal past",
      body: "<p><strong>if + past perfect (had done), would / could / might + have + past participle</strong>. Use it for imagined changes to the past — often regret or criticism.</p><p>Watch the contraction <strong>'d</strong>: in the <em>if</em>-clause it means <strong>had</strong>, in the main clause it means <strong>would</strong>: <em>If I'd known, I'd have told you.</em></p>",
      examples: [
        { en: "If we had tested the migration, we wouldn't have lost data." },
        { en: "If I'd known about the outage, I'd have stayed online.", note: "'d = had, then 'd = would" },
        { en: "We could have finished the sprint if we had had more time.", note: "had had = past perfect of have" },
        { en: "If she hadn't spotted the bug in review, it might have gone to production." }
      ]
    },
    {
      heading: "Mixed conditionals: past and present together",
      body: "<p>When the time of the condition and the result are different, mix the forms.</p><table><thead><tr><th>Condition</th><th>Result</th><th>Example</th></tr></thead><tbody><tr><td>past (had done)</td><td>present (would + base)</td><td>If I had taken that job, I would be in Oslo now.</td></tr><tr><td>present / always (past simple)</td><td>past (would have done)</td><td>If I were more organised, I wouldn't have missed the deadline.</td></tr></tbody></table>",
      examples: [
        { en: "If I had taken that job, I would be in Oslo now.", note: "past action → present situation" },
        { en: "If we hadn't migrated to TypeScript, we would have far more runtime errors today." },
        { en: "If she spoke better English, she would have got the job last year.", note: "permanent situation → past result" }
      ]
    },
    {
      heading: "No would in the if-clause",
      body: "<p>The tense in the <em>if</em>-clause does the job — <em>would</em> belongs only in the result clause.</p><table><thead><tr><th>Wrong</th><th>Right</th></tr></thead><tbody><tr><td>If I would know, I would tell you.</td><td>If I <strong>knew</strong>, I would tell you.</td></tr><tr><td>If I would have known, I would have come.</td><td>If I <strong>had known</strong>, I would have come.</td></tr><tr><td>If we would have more people, …</td><td>If we <strong>had</strong> more people, …</td></tr></tbody></table>",
      examples: [
        { en: "If I knew the answer, I would tell you." },
        { en: "If I had known about the meeting, I would have joined." }
      ]
    },
    {
      heading: "I wish / If only",
      body: "<p>The same backshift appears after <strong>wish</strong> and <strong>if only</strong>:</p><ul><li><strong>wish + past simple</strong> — regret about the present: <em>I wish I spoke Norwegian.</em></li><li><strong>wish + past perfect</strong> — regret about the past: <em>I wish I had studied computer science.</em></li><li><strong>wish + would</strong> — annoyance about someone else's behaviour; you want it to change: <em>I wish they would stop scheduling meetings at 5 pm.</em> (Not used about yourself: not <em>I wish I would…</em>)</li></ul>",
      examples: [
        { en: "I wish I had more time for side projects.", note: "not: I wish I have" },
        { en: "If only we had written tests for this module!" },
        { en: "I wish the client would reply to my emails." }
      ]
    }
  ],
  mistakes: [
    { wrong: "If I would know the answer, I would tell you.", right: "If I knew the answer, I would tell you.", why: "No would in the if-clause — second conditional uses the past simple." },
    { wrong: "If I would have known about the outage, I would have stayed online.", right: "If I had known about the outage, I would have stayed online.", why: "Third conditional: if + past perfect." },
    { wrong: "If we had more time last sprint, we would have finished.", right: "If we had had more time last sprint, we would have finished.", why: "Unreal past → past perfect (had had) in the if-clause." },
    { wrong: "If I had taken that job, I would have been in Oslo now.", right: "If I had taken that job, I would be in Oslo now.", why: "Result in the present (now) → would + base form (mixed conditional)." },
    { wrong: "If she had asked me, I would help her.", right: "If she had asked me, I would have helped her.", why: "Both condition and result are in the past → would have + past participle." },
    { wrong: "I wish I have more time.", right: "I wish I had more time.", why: "wish about the present → past simple." }
  ],
  exercises: [
    { type: "choice", q: "If I ___ more time, I would write proper end-to-end tests.", options: ["had", "would have", "have had"], answer: 0, explain: "Second conditional: if + past simple." },
    { type: "choice", q: "If we had monitored the queue, we ___ the outage much earlier.", options: ["would have noticed", "would notice", "had noticed"], answer: 0, explain: "Unreal past result → would have + past participle." },
    { type: "choice", q: "If I had accepted the offer from that startup, I ___ in Berlin now.", options: ["would live", "would have lived", "had lived"], answer: 0, explain: "Mixed: past condition, present result (now) → would + base form." },
    { type: "choice", q: "If I ___ you, I'd ask for a pay rise before the review cycle closes.", options: ["were", "would be", "am"], answer: 0, explain: "Advice → If I were you." },
    { type: "choice", q: "I wish my manager ___ scheduling meetings at 5 pm.", options: ["would stop", "stops", "will stop"], answer: 0, explain: "Annoyance about someone's behaviour → wish + would." },
    { type: "gap", q: "If I ___ (know) about the outage, I would have stayed online.", answers: ["had known", "'d known"], explain: "Third conditional: if + past perfect." },
    { type: "gap", q: "If we ___ (not / migrate) to TypeScript two years ago, we would have many more runtime errors today.", answers: ["hadn't migrated", "had not migrated"], explain: "Mixed: past condition (past perfect), present result." },
    { type: "gap", q: "If the app ___ (be) faster, more people would use it.", answers: ["were", "was"], explain: "Second conditional: if + past simple (were, or informally was)." },
    { type: "gap", q: "I wish I ___ (study) computer science at university.", answers: ["had studied", "'d studied"], explain: "Regret about the past → wish + past perfect." },
    { type: "fix", q: "I would have told you if I would have known.", answers: ["I would have told you if I had known.", "I would have told you if I'd known.", "I'd have told you if I had known.", "I'd have told you if I'd known.", "I would've told you if I had known.", "I would've told you if I'd known."], explain: "No would in the if-clause — use the past perfect." },
    { type: "fix", q: "I would cancel half of these meetings if I would be the team lead.", answers: ["I would cancel half of these meetings if I were the team lead.", "I would cancel half of these meetings if I was the team lead.", "I'd cancel half of these meetings if I were the team lead.", "I'd cancel half of these meetings if I was the team lead."], explain: "Second conditional: if + past simple (were), not would." },
    { type: "fix", q: "I would have been in Oslo now if I had taken that job.", answers: ["I would be in Oslo now if I had taken that job.", "I would be in Oslo now if I'd taken that job.", "I'd be in Oslo now if I had taken that job.", "I'd be in Oslo now if I'd taken that job.", "I would be living in Oslo now if I had taken that job.", "I'd be living in Oslo now if I'd taken that job."], explain: "Present result (now) → would + base form." }
  ]
});
