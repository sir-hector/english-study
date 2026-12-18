GRAMMAR.add({
  id: "reported-speech",
  title: "Reported speech",
  category: "sentences",
  level: "B2",
  summary: "Reporting what someone said: say vs tell, backshift, statement word order in questions, and reporting-verb patterns.",
  polishTrap: "Polish \"powiedzieć\" covers both say and tell, so learners write \"he said me\". Polish doesn't backshift (\"Powiedział, że jest zmęczony\"), so tenses stay unchanged even when the situation is over. Reported questions keep question order and \"czy\" becomes \"do\": \"She asked where are the logs\", \"He asked do I have time\". Patterns like \"zasugerował, żebym\" and \"wyjaśnij mi\" give \"suggested me to\" and \"explain me\".",
  rules: [
    {
      heading: "say vs tell",
      body: "<p><strong>tell</strong> needs a person directly after it: <em>tell someone (that) / tell someone something</em>. <strong>say</strong> doesn't take a person directly; if you mention one, use <em>to</em>: <em>say (to someone) that…</em>. Fixed phrases with tell: <em>tell the truth, tell a lie, tell a story, tell the difference</em>.</p><table><thead><tr><th>Wrong</th><th>Right</th></tr></thead><tbody><tr><td>He said me that…</td><td>He <strong>told me</strong> that… / He <strong>said</strong> that…</td></tr><tr><td>She told that…</td><td>She <strong>said</strong> that… / She <strong>told us</strong> that…</td></tr></tbody></table>",
      examples: [
        { en: "The PM told us that the deadline had moved." },
        { en: "The PM said that the deadline had moved." },
        { en: "She said to me that she was leaving.", note: "say + to + person" }
      ]
    },
    {
      heading: "Backshift: when to change the tense",
      body: "<p>After a reporting verb in the past (<em>said, told, asked</em>), the tense usually moves one step back:</p><table><thead><tr><th>Direct</th><th>Reported</th></tr></thead><tbody><tr><td>present simple / continuous</td><td>past simple / continuous</td></tr><tr><td>present perfect, past simple</td><td>past perfect (with past simple often optional)</td></tr><tr><td>will / can / may</td><td>would / could / might</td></tr><tr><td>must</td><td>must or had to</td></tr></tbody></table><p>Backshift is <strong>optional</strong> when the statement is <strong>still true</strong> now, and not used when the reporting verb is in the present (<em>She says…</em>). <em>Would, could, should, might</em> don't change.</p>",
      examples: [
        { en: "\"I'm working on the hotfix.\" → Ola said she was working on the hotfix." },
        { en: "\"I'll fix it tomorrow.\" → Tomek said he would fix it the next day." },
        { en: "\"We've found the root cause.\" → They said they had found the root cause." },
        { en: "She told me the office is closed on Fridays.", note: "still true → no backshift needed" },
        { en: "The tutor says my pronunciation is improving.", note: "present reporting verb" }
      ]
    },
    {
      heading: "Pronouns, time and place words",
      body: "<p>Change pronouns to fit the new speaker, and change time/place words when the time or place is different from when it was said:</p><table><thead><tr><th>Direct</th><th>Reported</th></tr></thead><tbody><tr><td>today / tonight</td><td>that day / that night</td></tr><tr><td>tomorrow</td><td>the next day / the following day</td></tr><tr><td>yesterday</td><td>the day before / the previous day</td></tr><tr><td>next week</td><td>the following week</td></tr><tr><td>last week</td><td>the week before / the previous week</td></tr><tr><td>ago</td><td>before / earlier</td></tr><tr><td>here / this</td><td>there / that</td></tr></tbody></table><p>If you report on the same day, <em>tomorrow</em> can stay <em>tomorrow</em>.</p>",
      examples: [
        { en: "\"I deployed it yesterday.\" → He said he had deployed it the day before." },
        { en: "\"We'll start the migration next week.\" → They said they would start the migration the following week." }
      ]
    },
    {
      heading: "Reported questions and requests",
      body: "<p>Reported questions use <strong>statement word order</strong> (subject + verb), <strong>no do/does/did</strong> and no question mark. Yes/no questions use <strong>if</strong> or <strong>whether</strong>.</p><table><thead><tr><th>Direct</th><th>Reported</th></tr></thead><tbody><tr><td>\"Where are the logs?\"</td><td>She asked where the logs were.</td></tr><tr><td>\"When does the meeting start?\"</td><td>She asked when the meeting started.</td></tr><tr><td>\"Do you have time?\"</td><td>He asked if/whether I had time.</td></tr></tbody></table><p>Requests and orders: <strong>ask / tell + person + (not) to + base form</strong>.</p>",
      examples: [
        { en: "He asked me if I could review his PR before lunch." },
        { en: "The lead asked us to update the docs.", note: "request" },
        { en: "She told us not to push to main on Friday.", note: "negative order: not to" }
      ]
    },
    {
      heading: "Reporting verbs and their patterns",
      body: "<p>Using verbs other than <em>say</em> makes reports more precise — but each has its own pattern.</p><table><thead><tr><th>Verb</th><th>Pattern</th><th>Not</th></tr></thead><tbody><tr><td>explain</td><td>explain (to sb) that / how…</td><td>explain me</td></tr><tr><td>suggest / recommend</td><td>suggest doing / suggest that sb (should) do</td><td>suggest sb to do</td></tr><tr><td>promise</td><td>promise to do / promise (sb) that…</td><td></td></tr><tr><td>warn</td><td>warn sb (not) to do / warn sb that…</td><td></td></tr><tr><td>remind</td><td>remind sb to do / remind sb that…</td><td></td></tr><tr><td>admit / deny</td><td>admit / deny doing / that…</td><td>deny to do</td></tr><tr><td>mention</td><td>mention (to sb) that… / as mentioned earlier</td><td>mention me that</td></tr><tr><td>agree / refuse</td><td>agree / refuse to do</td><td></td></tr></tbody></table>",
      examples: [
        { en: "She explained to me how the caching layer works." },
        { en: "My tutor suggested listening to English news podcasts." },
        { en: "My tutor suggested that I (should) practise hedging." },
        { en: "The vendor promised to send the fix by Friday." },
        { en: "He admitted skipping the code review.", note: "or: admitted that he had skipped" },
        { en: "As mentioned earlier, the API will be deprecated in Q2." }
      ]
    }
  ],
  mistakes: [
    { wrong: "He said me that the build was green.", right: "He told me that the build was green.", why: "tell + person; say doesn't take a person directly." },
    { wrong: "She asked where are the logs.", right: "She asked where the logs were.", why: "Reported questions use statement word order." },
    { wrong: "He asked me do I have time for a call.", right: "He asked me if I had time for a call.", why: "Yes/no questions are reported with if/whether, no do." },
    { wrong: "The tutor suggested me to read more news.", right: "The tutor suggested that I read more news.", why: "suggest + -ing or suggest that…, never suggest sb to do." },
    { wrong: "Can you explain me how this hook works?", right: "Can you explain to me how this hook works?", why: "explain takes to before the person." },
    { wrong: "She told to update the docs.", right: "She told us to update the docs.", why: "tell needs a person: tell sb to do." }
  ],
  exercises: [
    { type: "choice", q: "The PM ___ us that the deadline had moved.", options: ["told", "said", "explained"], answer: 0, explain: "tell + person; say and explain don't take a person directly." },
    { type: "choice", q: "She asked me where ___.", options: ["the logs were", "were the logs", "are the logs"], answer: 0, explain: "Reported questions use statement word order." },
    { type: "choice", q: "He asked ___ I could review his PR before lunch.", options: ["if", "do", "that"], answer: 0, explain: "Reported yes/no question → if (or whether)." },
    { type: "choice", q: "My tutor suggested ___ English news podcasts every day.", options: ["listening to", "me to listen to", "to listen to"], answer: 0, explain: "suggest + -ing (or suggest that…), never suggest sb to do." },
    { type: "choice", q: "The lead told the team ___ to main on Friday afternoon.", options: ["not to push", "don't push", "not push"], answer: 0, explain: "Reported negative order → tell sb not to do." },
    { type: "gap", q: "Last week Ola told me she ___ (work) on the hotfix, but she's moved on to other tasks since then.", answers: ["was working"], explain: "The situation is over → backshift present continuous to past continuous." },
    { type: "gap", q: "Tomek said, \"I'll fix it tomorrow.\" → Tomek said he ___ fix it the next day.", answers: ["would", "'d"], explain: "will → would in reported speech." },
    { type: "gap", q: "\"Have you deployed the fix?\" she asked me on Monday. → On Monday she asked me if I ___ (deploy) the fix.", answers: ["had deployed", "'d deployed"], explain: "Present perfect → past perfect after a past reporting verb." },
    { type: "gap", q: "The client warned us ___ (not / change) the API without notice.", answers: ["not to change"], explain: "warn sb not to do." },
    { type: "fix", q: "He said me that the release was delayed.", answers: ["He told me that the release was delayed.", "He told me the release was delayed.", "He said that the release was delayed.", "He said the release was delayed.", "He said to me that the release was delayed.", "He told me that the release had been delayed.", "He told me the release had been delayed."], explain: "tell + person, or say without a person." },
    { type: "fix", q: "She asked me what time does the meeting start.", answers: ["She asked me what time the meeting started.", "She asked me what time the meeting starts.", "She asked me what time the meeting would start."], explain: "Reported questions: statement word order, no does." },
    { type: "fix", q: "The tutor suggested me to practise hedging.", answers: ["The tutor suggested that I practise hedging.", "The tutor suggested that I should practise hedging.", "The tutor suggested I practise hedging.", "The tutor suggested I should practise hedging.", "The tutor suggested practising hedging.", "The tutor suggested that I practice hedging.", "The tutor suggested that I should practice hedging.", "The tutor suggested I practice hedging.", "The tutor suggested I should practice hedging.", "The tutor suggested practicing hedging.", "The tutor suggested that I practised hedging.", "The tutor suggested I practised hedging."], explain: "suggest + that-clause or -ing, never suggest sb to do." }
  ]
});
