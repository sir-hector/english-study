GRAMMAR.add({
  id: "gerund-infinitive",
  title: "Gerund vs infinitive",
  category: "verbs",
  level: "B1",
  summary: "Some verbs take -ing, some take to + verb, a few change meaning; after prepositions always -ing.",
  polishTrap: "In Polish almost every verb is followed by the infinitive (\"lubię biegać\", \"zdecydowałem się zmienić\", \"zaproponował przełożyć\"), and after prepositions Polish uses a noun (\"przed wdrożeniem\", \"zainteresowany nauką\"). So Polish speakers default to to + verb everywhere: \"I enjoy to run\", \"he suggested to postpone\", \"interested in to learn\", \"before to deploy\", \"I look forward to hear from you\". \"Zmusił mnie, żebym…\" also produces \"he made me to do\".",
  rules: [
    {
      heading: "Verbs + -ing",
      body: "<p>These verbs are followed by the <strong>-ing form</strong> (gerund):</p><p><strong>enjoy, avoid, finish, suggest, consider, mind, keep, recommend, practise, admit, deny, imagine, miss, risk, can't stand, can't help, give up, put off</strong></p><p><strong>suggest</strong> and <strong>recommend</strong> never take <em>to</em>: use <em>-ing</em> or a <em>that</em>-clause (<em>I suggest that we postpone…</em>).</p>",
      examples: [
        { en: "I really enjoy running before work.", note: "not: enjoy to run" },
        { en: "Try to avoid merging on a Friday afternoon." },
        { en: "He suggested postponing the release until Monday.", note: "not: suggested to postpone" },
        { en: "Would you mind sharing your screen?" }
      ]
    },
    {
      heading: "Verbs + to-infinitive",
      body: "<p>These verbs are followed by <strong>to + base form</strong>:</p><p><strong>decide, plan, want, agree, manage, refuse, offer, promise, expect, afford, hope, need, learn, seem, tend, fail, would like</strong></p><p>Many of them point to the <strong>future</strong> or an intention (decide, plan, promise, hope).</p>",
      examples: [
        { en: "We managed to fix the bug before the demo." },
        { en: "We can't afford to miss another deadline." },
        { en: "The client refused to sign off on the new design." },
        { en: "I'd like to discuss the estimate.", note: "would like → to; like → either" }
      ]
    },
    {
      heading: "Both forms, different meaning",
      body: "<table><thead><tr><th>Verb</th><th>+ -ing</th><th>+ to-infinitive</th></tr></thead><tbody><tr><td>stop</td><td>quit an activity: <em>I stopped drinking coffee.</em></td><td>pause to do sth else: <em>I stopped to drink some water.</em></td></tr><tr><td>remember</td><td>memory of the past: <em>I remember deploying it.</em></td><td>not forget a task: <em>Remember to update the env vars.</em></td></tr><tr><td>forget</td><td>(usually never forget) a past experience: <em>I'll never forget seeing my first PR merged.</em></td><td>fail to do a task: <em>I forgot to push my changes.</em></td></tr><tr><td>try</td><td>experiment, see if it helps: <em>Try clearing the cache.</em></td><td>make an effort (maybe fail): <em>I tried to fix it, but couldn't.</em></td></tr><tr><td>regret</td><td>be sorry about the past: <em>I regret not testing it.</em></td><td>formal bad news: <em>We regret to inform you…</em></td></tr></tbody></table><p><strong>Same meaning</strong> with both: <strong>like, love, hate, prefer, start, begin, continue</strong> — <em>It started raining / to rain.</em></p>",
      examples: [
        { en: "I stopped drinking coffee after 2 p.m.", note: "I quit" },
        { en: "Did you remember to update the env variables?", note: "task" },
        { en: "I started learning English at school. / I started to learn English at school.", note: "same meaning" }
      ]
    },
    {
      heading: "After prepositions: always -ing",
      body: "<p>After any <strong>preposition</strong> (in, on, at, of, for, about, before, after, without, by, instead of…) use <strong>-ing</strong>.</p><p>Watch out for phrases where <strong>to is a preposition</strong>, not part of an infinitive: <strong>look forward to, be used to, get used to, object to, when it comes to</strong> → <em>-ing</em>.</p>",
      examples: [
        { en: "I'm interested in learning more about accessibility.", note: "not: in to learn" },
        { en: "Run the tests before deploying.", note: "not: before to deploy" },
        { en: "I look forward to hearing from you.", note: "not: to hear" },
        { en: "He left without saying goodbye." }
      ]
    },
    {
      heading: "make / let + base form",
      body: "<p><strong>make sb do</strong> (force) and <strong>let sb do</strong> (allow) take the <strong>base form without to</strong>. Compare: <em>allow / force / want sb <strong>to</strong> do</em>.</p>",
      examples: [
        { en: "My tutor makes me use every new word in a sentence.", note: "not: makes me to use" },
        { en: "Let me check the logs first." },
        { en: "The company allows us to work remotely.", note: "allow + to" }
      ]
    }
  ],
  mistakes: [
    { wrong: "I enjoy to run in the morning.", right: "I enjoy running in the morning.", why: "enjoy + -ing." },
    { wrong: "He suggested to postpone the release.", right: "He suggested postponing the release.", why: "suggest + -ing (or suggest that we postpone)." },
    { wrong: "I look forward to hear from you.", right: "I look forward to hearing from you.", why: "to is a preposition here → -ing." },
    { wrong: "My manager made me to rewrite the component.", right: "My manager made me rewrite the component.", why: "make sb + base form, no to." },
    { wrong: "Before to deploy, run the tests.", right: "Before deploying, run the tests.", why: "After a preposition → -ing." },
    { wrong: "I stopped to smoke last year.", right: "I stopped smoking last year.", why: "Quitting a habit = stop + -ing; stop to = pause in order to." }
  ],
  exercises: [
    { type: "choice", q: "I really enjoy ___ before work — it clears my head.", options: ["running", "to run", "run"], answer: 0, explain: "enjoy + -ing." },
    { type: "choice", q: "Thanks for your help. I look forward to ___ from you.", options: ["hearing", "hear", "be hearing"], answer: 0, explain: "look forward to: to is a preposition → -ing." },
    { type: "choice", q: "The tech lead suggested ___ the release until Monday.", options: ["postponing", "to postpone", "us to postpone", "postpone"], answer: 0, explain: "suggest + -ing, never suggest (sb) to do." },
    { type: "choice", q: "I stopped ___ coffee after 2 p.m. because I couldn't sleep.", options: ["drinking", "to drink", "drink"], answer: 0, explain: "Quitting a habit → stop + -ing." },
    { type: "choice", q: "Did you remember ___ the env variables before deploying?", options: ["to update", "updating", "update"], answer: 0, explain: "remember to do = not forget a task." },
    { type: "gap", q: "Would you mind ___ (share) your screen?", answers: ["sharing"], explain: "mind + -ing." },
    { type: "gap", q: "Luckily, we managed ___ (fix) the bug before the demo.", answers: ["to fix"], explain: "manage + to-infinitive." },
    { type: "gap", q: "I'm really interested in ___ (learn) more about web accessibility.", answers: ["learning"], explain: "After a preposition (in) → -ing." },
    { type: "gap", q: "Let me ___ (check) the logs before we restart the service.", answers: ["check"], explain: "let sb + base form without to." },
    { type: "fix", q: "I'm considering to apply for a senior role.", answers: ["I'm considering applying for a senior role.", "I am considering applying for a senior role."], explain: "consider + -ing." },
    { type: "fix", q: "My manager made me to rewrite the whole component.", answers: ["My manager made me rewrite the whole component."], explain: "make sb + base form without to." },
    { type: "fix", q: "Before to deploy, run the tests.", answers: ["Before deploying, run the tests.", "Before you deploy, run the tests.", "Run the tests before deploying.", "Run the tests before you deploy."], explain: "After a preposition → -ing (or a full clause)." }
  ]
});
