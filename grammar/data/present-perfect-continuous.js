GRAMMAR.add({
  id: "present-perfect-continuous",
  title: "Present perfect continuous",
  category: "tenses",
  level: "B2",
  summary: "have/has been + -ing for activities lasting up to now or recently finished with visible results; simple for completed results and numbers.",
  polishTrap: "Polish expresses ongoing duration with the present tense and \"od\" (\"uczę się angielskiego od dziesięciu lat\"), so learners say \"I am learning English for ten years\" or \"I learn English for ten years\". English needs have/has been + -ing to connect the past with now. Polish also has no way to mark 'activity vs result' in the tense, so the choice between \"I've been fixing bugs\" and \"I've fixed three bugs\" feels arbitrary — it isn't: focus on the activity vs focus on the finished result.",
  rules: [
    {
      heading: "Form and main use: duration up to now",
      body: "<p>Form: <strong>have/has been + -ing</strong> (<em>I've been working, she's been training, have you been waiting?</em>). Use it for an activity that <strong>started in the past and is still going on</strong>, usually with <em>for, since, how long, all day, all morning</em>.</p>",
      examples: [
        { en: "I've been training for the half marathon since August." },
        { en: "We've been working on the migration for three months.", note: "not: We are working ... for three months" },
        { en: "How long have you been looking for a flat in Kraków?" }
      ]
    },
    {
      heading: "Recent activity with visible results",
      body: "<p>Use it for an activity that has <strong>just stopped or recently been happening</strong>, when you can see or feel the effects now. The activity may or may not be finished.</p>",
      examples: [
        { en: "I'm exhausted — I've been debugging all morning.", note: "tired now" },
        { en: "The streets are wet. It's been raining.", note: "visible result" },
        { en: "You look sweaty — have you been running?" }
      ]
    },
    {
      heading: "Continuous vs simple: activity vs result",
      body: "<table><thead><tr><th>Present perfect continuous</th><th>Present perfect simple</th></tr></thead><tbody><tr><td>focus on the <strong>activity / duration</strong></td><td>focus on the <strong>result / completion</strong></td></tr><tr><td>How long? (for, since, all day)</td><td>How many? How much? (numbers, quantities)</td></tr><tr><td>I've been fixing bugs all day.</td><td>I've fixed three bugs today.</td></tr><tr><td>I've been writing the docs. (maybe not finished)</td><td>I've written the docs. (finished)</td></tr></tbody></table><p>With <em>work, live, teach</em> both forms are fine with for/since: <em>I've worked / I've been working here since 2021.</em></p>",
      examples: [
        { en: "I've been reviewing PRs all afternoon.", note: "activity" },
        { en: "I've reviewed six PRs so far.", note: "number → simple" },
        { en: "She's written two blog posts this month.", note: "completed items" }
      ]
    },
    {
      heading: "Stative verbs: use the simple form",
      body: "<p>Stative verbs (<em>know, have = own, believe, understand, like, want, belong</em>) don't take the continuous. For duration up to now, use the <strong>present perfect simple</strong>.</p>",
      examples: [
        { en: "I've known Marta since university.", note: "not: I've been knowing" },
        { en: "I've had this laptop for three years.", note: "have = own" },
        { en: "We've been having problems with the CDN.", note: "have = experience → action, continuous OK" }
      ]
    }
  ],
  mistakes: [
    { wrong: "I am learning English for ten years.", right: "I've been learning English for ten years.", why: "Duration from the past up to now → present perfect continuous." },
    { wrong: "I've been knowing about this bug since Monday.", right: "I've known about this bug since Monday.", why: "know is stative → present perfect simple." },
    { wrong: "I've been fixing three bugs today.", right: "I've fixed three bugs today.", why: "A number of completed things → present perfect simple." },
    { wrong: "How long are you waiting for the build?", right: "How long have you been waiting for the build?", why: "How long + up to now → present perfect continuous." },
    { wrong: "It's raining all day.", right: "It's been raining all day.", why: "All day up to now → present perfect continuous." }
  ],
  exercises: [
    { type: "choice", q: "I'm exhausted — I ___ this flaky test all morning.", options: ["have debugged", "have been debugging", "am debugging"], answer: 1, explain: "Activity lasting all morning with a result now (tired) → continuous." },
    { type: "choice", q: "I ___ three bugs today, so the sprint looks better.", options: ["have fixed", "have been fixing", "am fixing"], answer: 0, explain: "A number of completed results → present perfect simple." },
    { type: "choice", q: "You're still flat-hunting? How long ___ for a new place?", options: ["are you looking", "did you look", "have you been looking"], answer: 2, explain: "How long + still going on → present perfect continuous." },
    { type: "choice", q: "I ___ Marta since we were at university together.", options: ["have known", "have been knowing", "know"], answer: 0, explain: "know is stative → present perfect simple for duration." },
    { type: "choice", q: "We ___ on the migration since January and it's still not done.", options: ["are working", "have been working", "worked"], answer: 1, explain: "Started in January, continuing now → present perfect continuous." },
    { type: "gap", q: "I ___ (train) for the half marathon since August.", answers: ["have been training", "'ve been training"], explain: "An activity from August up to now → present perfect continuous." },
    { type: "gap", q: "She ___ (write) the docs all afternoon, and they're nearly done.", answers: ["has been writing", "'s been writing"], explain: "Focus on the activity, not finished yet → continuous." },
    { type: "gap", q: "It ___ (rain) all day, so I'll do my run on the treadmill.", answers: ["has been raining", "'s been raining"], explain: "All day up to now → present perfect continuous." },
    { type: "gap", q: "I ___ (have) this laptop for three years.", answers: ["have had", "'ve had"], explain: "have = own is stative → present perfect simple." },
    { type: "fix", q: "I am learning English for ten years.", answers: ["I have been learning English for ten years.", "I've been learning English for ten years."], explain: "for + up to now → present perfect continuous, not present continuous." },
    { type: "fix", q: "I've been knowing about this bug since Monday.", answers: ["I've known about this bug since Monday.", "I have known about this bug since Monday."], explain: "know is stative → present perfect simple." },
    { type: "fix", q: "I've been reading three articles about Signals today.", answers: ["I've read three articles about Signals today.", "I have read three articles about Signals today."], explain: "A number of completed items → present perfect simple." }
  ]
});
