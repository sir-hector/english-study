GRAMMAR.add({
  id: "present-perfect-past-simple",
  title: "Present perfect vs past simple",
  category: "tenses",
  level: "B1",
  summary: "Past simple for finished time (yesterday, in 2023, ago); present perfect for unfinished or unspecified time connected to now.",
  polishTrap: "Polish has no present perfect: \"widziałem\" covers both \"I saw\" and \"I have seen\", and for situations that started in the past and continue, Polish uses the present tense (\"pracuję tu od 2020\"). So learners say \"I work here since 2020\" (should be present perfect) and, overcorrecting, \"I have seen him yesterday\" (a finished time needs past simple). The key question in English is not 'did it happen in the past?' but 'is the time period finished, or does it reach up to now?'",
  rules: [
    {
      heading: "Past simple: finished time",
      body: "<p>Use the <strong>past simple</strong> when the action happened at a <strong>specific, finished time</strong> — stated or clear from context. Typical markers: <em>yesterday, last week, in 2023, two days ago, when I was at university, on Monday</em>. Questions with <strong>When...?</strong> and <strong>What time...?</strong> also take the past simple.</p>",
      examples: [
        { en: "I saw him yesterday.", note: "not: I have seen him yesterday" },
        { en: "We deployed the hotfix two hours ago." },
        { en: "When did you find the bug?", note: "not: When have you found" }
      ]
    },
    {
      heading: "Present perfect: unfinished or unspecified time",
      body: "<p>Use the <strong>present perfect</strong> (<em>have/has + past participle</em>) when the time is <strong>not stated</strong> or the period is <strong>still going on</strong>. Typical markers: <em>ever, never, already, yet, just, so far, recently, this week/month/year, today</em>.</p><table><thead><tr><th>Past simple (finished)</th><th>Present perfect (up to now)</th></tr></thead><tbody><tr><td>yesterday, last week</td><td>today, this week</td></tr><tr><td>in 2023, two years ago</td><td>so far, recently, lately</td></tr><tr><td>When...?</td><td>ever, never, already, yet, just</td></tr></tbody></table><p>Careful with <em>this morning</em>: at 10 am the morning isn't over → <em>I've had three coffees this morning</em>; at 3 pm it is → <em>I had three coffees this morning</em>.</p>",
      examples: [
        { en: "We've had three incidents so far this month." },
        { en: "Have you reviewed my PR yet?" },
        { en: "I've just pushed the fix." }
      ]
    },
    {
      heading: "Experience and result now",
      body: "<p><strong>Experience</strong> (at any time in your life up to now): <em>Have you ever...? I've never...</em>. <strong>Present result</strong>: a past action whose effect matters now. Once you add details about <em>when</em> or <em>where exactly</em>, switch to the past simple.</p>",
      examples: [
        { en: "I've never run a half marathon.", note: "life experience" },
        { en: "Have you ever used Svelte? — Yes, I tried it last year.", note: "PP question → PS for details" },
        { en: "AI tools have become essential for developers.", note: "change with a result now" },
        { en: "I've lost my badge, so I can't get into the office.", note: "result now" }
      ]
    },
    {
      heading: "for, since, how long",
      body: "<p>For a situation that <strong>started in the past and continues now</strong>, English uses the present perfect (or present perfect continuous) — <strong>not</strong> the present tense, as in Polish.</p><ul><li><strong>for</strong> + a period: <em>for three years, for ages, for two weeks</em></li><li><strong>since</strong> + a starting point: <em>since 2020, since March, since I joined</em></li><li><strong>How long have you...?</strong> (not <em>How long do you...?</em>)</li><li><strong>ago</strong> goes with the past simple: <em>I joined three years ago.</em></li></ul>",
      examples: [
        { en: "I've worked here since 2021.", note: "not: I work here since 2021" },
        { en: "How long have you been taking Preply lessons?", note: "started in the past, still true" },
        { en: "I joined the company three years ago.", note: "ago → past simple" }
      ]
    }
  ],
  mistakes: [
    { wrong: "I work here since 2020.", right: "I've worked here since 2020.", why: "Started in the past and still true → present perfect (or PP continuous)." },
    { wrong: "I have seen him yesterday.", right: "I saw him yesterday.", why: "'yesterday' is finished time → past simple." },
    { wrong: "When have you joined the team?", right: "When did you join the team?", why: "When-questions ask about a specific time → past simple." },
    { wrong: "How long do you know Marta?", right: "How long have you known Marta?", why: "Duration up to now → present perfect." },
    { wrong: "I've joined the company two years ago.", right: "I joined the company two years ago.", why: "ago marks finished time → past simple." }
  ],
  exercises: [
    { type: "choice", q: "I ___ him yesterday at the office.", options: ["have seen", "saw", "have saw"], answer: 1, explain: "'yesterday' is finished time → past simple." },
    { type: "choice", q: "I ___ at this company since 2021.", options: ["have worked", "work", "worked"], answer: 0, explain: "since + a situation that continues now → present perfect." },
    { type: "choice", q: "I ___ a half marathon, so October will be my first.", options: ["have never ran", "never have run", "have never run"], answer: 2, explain: "Life experience → have never + past participle (run)." },
    { type: "choice", q: "When ___ the bug in the checkout flow?", options: ["did you find", "have you found", "you found"], answer: 0, explain: "When-questions → past simple." },
    { type: "choice", q: "We ___ three production incidents so far this month.", options: ["had", "have had", "have"], answer: 1, explain: "'so far this month' = unfinished period → present perfect." },
    { type: "gap", q: "She ___ (be) on the platform team since March.", answers: ["has been", "'s been"], explain: "since + still true now → present perfect." },
    { type: "gap", q: "I ___ (meet) the new CTO last Monday.", answers: ["met"], explain: "'last Monday' is finished time → past simple." },
    { type: "gap", q: "We ___ (not / deploy) anything yet this week.", answers: ["haven't deployed", "have not deployed"], explain: "'yet' and 'this week' (unfinished) → present perfect." },
    { type: "gap", q: "Two years ago I ___ (start) taking Preply lessons.", answers: ["started"], explain: "'ago' → past simple." },
    { type: "fix", q: "I work here since 2020.", answers: ["I have worked here since 2020.", "I've worked here since 2020.", "I have been working here since 2020.", "I've been working here since 2020."], explain: "A situation continuing from 2020 until now needs the present perfect, not the present." },
    { type: "fix", q: "I have seen him yesterday.", answers: ["I saw him yesterday."], explain: "Finished time (yesterday) → past simple." },
    { type: "fix", q: "AI tools became essential for developers since 2023.", answers: ["AI tools have become essential for developers since 2023."], explain: "since + a result that continues now → present perfect (have become)." }
  ]
});
