GRAMMAR.add({
  id: "stative-verbs",
  title: "Stative verbs",
  category: "tenses",
  level: "B1",
  summary: "Verbs for states (know, need, depend, believe) normally don't take -ing.",
  polishTrap: "Polish has no continuous/simple split, so learners add -ing to everything that is happening 'now' — \"it is depending\", \"I am needing\". In English, states are already true now, so they stay in the simple form.",
  rules: [
    {
      heading: "States vs actions",
      body: "<p><strong>Action verbs</strong> describe something that happens and can be in progress (<em>work, run, write</em>). <strong>Stative verbs</strong> describe a state that simply <em>is</em> — thoughts, feelings, possession, senses, relations. They are normally <strong>not</strong> used in continuous tenses, even when you mean \"right now\".</p>",
      examples: [
        { en: "It depends on the budget.", note: "not: It is depending" },
        { en: "I need more time to review this PR.", note: "not: I am needing" },
        { en: "Do you understand the requirements?", note: "not: Are you understanding" }
      ]
    },
    {
      heading: "The main groups",
      body: "<table><thead><tr><th>Group</th><th>Verbs</th></tr></thead><tbody><tr><td>Mind</td><td>know, believe, understand, think (= opinion), remember, forget, mean, realise, suppose, doubt</td></tr><tr><td>Feelings</td><td>like, love, hate, prefer, want, need, wish</td></tr><tr><td>Possession</td><td>have (= own), own, belong, possess</td></tr><tr><td>Senses</td><td>see, hear, smell, taste, seem, look (= seem), sound</td></tr><tr><td>Relations</td><td>depend, consist, contain, include, involve, matter, cost, fit, deserve</td></tr></tbody></table>",
      examples: [
        { en: "This release includes three bug fixes." },
        { en: "The project belongs to the platform team." }
      ]
    },
    {
      heading: "Verbs with two meanings",
      body: "<p>Some verbs are stative in one meaning and action verbs in another. In the action meaning, -ing is fine.</p>",
      examples: [
        { en: "I think it's a good idea.", note: "opinion → stative" },
        { en: "I'm thinking about changing teams.", note: "considering → action" },
        { en: "We have two monitors each.", note: "own → stative" },
        { en: "We're having a retro at 3 pm.", note: "an activity → action" },
        { en: "The new UI looks great.", note: "seems → stative" },
        { en: "I'm looking at the logs.", note: "directing your eyes → action" }
      ]
    }
  ],
  mistakes: [
    { wrong: "It is depending on the data.", right: "It depends on the data.", why: "depend is a relation verb — always simple." },
    { wrong: "I am knowing this library well.", right: "I know this library well.", why: "know is a mind verb — no -ing." },
    { wrong: "This approach is seeming risky.", right: "This approach seems risky.", why: "seem is stative." },
    { wrong: "I'm not agreeing with this estimate.", right: "I don't agree with this estimate.", why: "agree (opinion) is stative." }
  ],
  exercises: [
    { type: "choice", q: "Whether we ship on Friday ___ on the QA results.", options: ["depends", "is depending", "has depending"], answer: 0, explain: "depend is stative: simple form even for 'now'." },
    { type: "choice", q: "Sorry, I ___ what you mean by 'hidden coupling'.", options: ["don't understand", "am not understanding", "not understanding"], answer: 0, explain: "understand is a mind verb → simple." },
    { type: "choice", q: "Quiet, please — we ___ a call with the client.", options: ["are having", "have", "has"], answer: 0, explain: "have = an activity (a call), so continuous is correct." },
    { type: "choice", q: "I ___ we should go with the simpler solution.", options: ["think", "am thinking", "thinking"], answer: 0, explain: "think = opinion → stative." },
    { type: "choice", q: "I ___ about applying for the senior role.", options: ["am thinking", "think", "thinks"], answer: 0, explain: "think about = considering → action, continuous is natural." },
    { type: "gap", q: "This ticket ___ (belong) to the backend team.", answers: ["belongs"], explain: "belong = possession/relation → present simple." },
    { type: "gap", q: "Right now I ___ (need) a quick review on my PR.", answers: ["need"], explain: "Even with 'right now', need stays simple." },
    { type: "gap", q: "Your dashboard ___ (look) much cleaner than the old one.", answers: ["looks"], explain: "look = seem → stative." },
    { type: "fix", q: "The price is including VAT.", answers: ["The price includes VAT."], explain: "include is a relation verb → present simple." },
    { type: "fix", q: "I am preferring async meetings.", answers: ["I prefer async meetings."], explain: "prefer is a feeling verb → no -ing." }
  ]
});
