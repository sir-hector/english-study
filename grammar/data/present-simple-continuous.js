GRAMMAR.add({
  id: "present-simple-continuous",
  title: "Present simple vs present continuous",
  category: "tenses",
  level: "B1",
  summary: "Present simple for habits, facts and schedules; present continuous for now, temporary and changing situations.",
  polishTrap: "Polish has one present tense: \"pracuję\" means both \"I work\" and \"I'm working\". Polish marks the difference with aspect and context, not with a separate form, so learners either use the simple form for everything (\"Sorry, I talk on the phone\") or overcorrect and add -ing to states (\"it is depending\"). In English you must choose every time: is this a general truth/routine, or something in progress around now?",
  rules: [
    {
      heading: "Present simple: habits, facts, schedules",
      body: "<p>Use the <strong>present simple</strong> for things that are generally true, permanent, or repeated: routines, habits, facts, and fixed timetables. Form: base verb, <strong>+s</strong> for he/she/it; questions and negatives with <em>do/does</em> + base verb.</p>",
      examples: [
        { en: "I run five times a week and go to the gym twice.", note: "routine" },
        { en: "Our CI pipeline runs on every push to main.", note: "how the system works" },
        { en: "The stand-up starts at 9:30.", note: "fixed schedule" },
        { en: "Does your tutor live in the UK?", note: "does + base verb (not: Does she lives)" }
      ]
    },
    {
      heading: "Present continuous: now, temporary, changing",
      body: "<p>Use the <strong>present continuous</strong> (<em>am/is/are + -ing</em>) for actions in progress at the moment of speaking, for <strong>temporary</strong> situations (true \"these days\" but not permanently), and for situations that are <strong>changing or developing</strong>. Status pages use it for temporary states: the system is normally fine, but right now it isn't.</p>",
      examples: [
        { en: "Sorry, I can't talk — I'm handling an incident.", note: "right now" },
        { en: "The system is experiencing degraded performance.", note: "temporary state (status-page phrase)" },
        { en: "I'm working from home this month because the office is being renovated.", note: "temporary" },
        { en: "AI coding tools are getting better and better.", note: "changing situation" }
      ]
    },
    {
      heading: "Time markers",
      body: "<table><thead><tr><th>Present simple</th><th>Present continuous</th></tr></thead><tbody><tr><td>usually, often, always, never, sometimes</td><td>now, right now, at the moment</td></tr><tr><td>every day / week, on Mondays</td><td>today, this week, this month, these days</td></tr><tr><td>twice a week, once a month</td><td>currently, for the time being</td></tr></tbody></table><p>Frequency adverbs go <strong>before</strong> the main verb but <strong>after</strong> <em>be</em>: <em>I usually review PRs in the morning</em>; <em>He's usually late</em>.</p>",
      examples: [
        { en: "I usually review PRs before lunch, but today I'm pairing with Ola.", note: "habit vs today" },
        { en: "These days I'm reading a lot about accessibility.", note: "temporary period" }
      ]
    },
    {
      heading: "always + continuous = annoying habit",
      body: "<p><strong>always / constantly + present continuous</strong> describes a repeated habit that annoys you or surprises you. Word order: <em>is always doing</em> (always goes after <em>be</em>). <em>He always pushes on Fridays</em> is a neutral fact; <em>He's always pushing on Fridays</em> is a complaint.</p>",
      examples: [
        { en: "He's always pushing straight to main without a review!", note: "complaint" },
        { en: "The staging server is constantly crashing.", note: "irritation" }
      ]
    },
    {
      heading: "Stative verbs stay simple",
      body: "<p>Verbs for states — <em>know, need, depend, believe, understand, want, belong, seem</em> — are normally <strong>not</strong> used in the continuous, even for \"right now\". See the separate <em>Stative verbs</em> topic. Your Preply tutor's correction: <em>is depending</em> → <strong>depends</strong>.</p>",
      examples: [
        { en: "It depends on the stakeholders.", note: "not: It is depending" },
        { en: "I need a review on this PR right now.", note: "not: I am needing" }
      ]
    }
  ],
  mistakes: [
    { wrong: "Sorry, I can't join — I talk to a client.", right: "Sorry, I can't join — I'm talking to a client.", why: "Action in progress now → present continuous." },
    { wrong: "Usually I am going to the gym on Tuesdays.", right: "I usually go to the gym on Tuesdays.", why: "Routine with 'usually' → present simple." },
    { wrong: "It is depending on the budget.", right: "It depends on the budget.", why: "depend is stative → simple form even now." },
    { wrong: "The system experiences degraded performance right now.", right: "The system is experiencing degraded performance right now.", why: "Temporary situation in progress → continuous." },
    { wrong: "Does she works remotely?", right: "Does she work remotely?", why: "After does, use the base verb — no -s." },
    { wrong: "He is pushing always to main!", right: "He's always pushing to main!", why: "always goes between be and the -ing form." }
  ],
  exercises: [
    { type: "choice", q: "Check the status page — the payment API ___ degraded performance right now.", options: ["is experiencing", "experiences", "has experience"], answer: 0, explain: "A temporary situation in progress now → present continuous." },
    { type: "choice", q: "I usually ___ five times a week, plus two gym sessions.", options: ["am running", "run", "running"], answer: 1, explain: "A regular routine with 'usually' → present simple." },
    { type: "choice", q: "Our daily stand-up ___ at 9:30 every morning.", options: ["is starting", "start", "starts"], answer: 2, explain: "A fixed, repeated schedule → present simple with -s for 'it'." },
    { type: "choice", q: "Can you call me back later? I ___ a production incident at the moment.", options: ["handle", "am handling", "am handle"], answer: 1, explain: "'At the moment' + action in progress → am + -ing." },
    { type: "choice", q: "(complaining) My teammate ___ PRs without any tests!", options: ["is pushing always", "always is pushing", "is always pushing"], answer: 2, explain: "Annoying habit: be + always + -ing, with always after be." },
    { type: "gap", q: "Our CI pipeline ___ (run) the full test suite on every push.", answers: ["runs"], explain: "How a system always works → present simple." },
    { type: "gap", q: "Shh — Ania ___ (present) the Q3 roadmap to the stakeholders right now.", answers: ["is presenting", "'s presenting"], explain: "In progress right now → present continuous." },
    { type: "gap", q: "Marek ___ (not work) today — he's on sick leave.", answers: ["isn't working", "is not working", "'s not working"], explain: "A temporary situation today → present continuous negative." },
    { type: "gap", q: "My Preply tutor is from Leeds, but she ___ (live) in Spain.", answers: ["lives"], explain: "A permanent situation → present simple." },
    { type: "fix", q: "Whether we release on Friday is depending on QA.", answers: ["Whether we release on Friday depends on QA."], explain: "depend is a stative verb → present simple." },
    { type: "fix", q: "Usually I am reviewing PRs before lunch.", answers: ["Usually I review PRs before lunch.", "I usually review PRs before lunch."], explain: "A habit with 'usually' → present simple." },
    { type: "fix", q: "The API returns 500 errors right now.", answers: ["The API is returning 500 errors right now.", "The API's returning 500 errors right now."], explain: "Something happening right now (temporary) → present continuous." }
  ]
});
