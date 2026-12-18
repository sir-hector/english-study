GRAMMAR.add({
  id: "past-continuous",
  title: "Past continuous",
  category: "tenses",
  level: "B1",
  summary: "was/were + -ing for actions in progress in the past: background, interrupted actions and parallel actions.",
  polishTrap: "Polish shows 'in progress' vs 'completed' with aspect: \"wdrażałem\" (imperfective) vs \"wdrożyłem\" (perfective). That helps — imperfective often maps to the past continuous — but not always: Polish imperfective also covers habits and simple past facts (\"codziennie biegałem\" = I ran / used to run every day, not \"I was running every day\"). Learners also tend to put both verbs in a story in the same form (\"I deployed when the alert was firing\"), losing the background/interruption contrast English needs.",
  rules: [
    {
      heading: "Form and basic meaning",
      body: "<p>Form: <strong>was/were + -ing</strong>. I/he/she/it <em>was</em>; you/we/they <em>were</em>. Negative: <em>wasn't/weren't + -ing</em>. Question: <em>Was she / Were you + -ing?</em> It describes an action <strong>in progress at a point in the past</strong> — it had started and hadn't finished yet.</p>",
      examples: [
        { en: "At 10 am yesterday we were having the sprint review.", note: "in progress at that time" },
        { en: "What were you doing at 9 pm? You didn't answer your phone." },
        { en: "They weren't listening, so I had to repeat the plan." }
      ]
    },
    {
      heading: "Interrupted action: was doing when X happened",
      body: "<p>The longer action (background) is in the <strong>past continuous</strong>; the short event that interrupts it is in the <strong>past simple</strong>. Typically: <em>was doing ... <strong>when</strong> + past simple</em>, or <em><strong>while</strong> + past continuous</em>, past simple.</p>",
      examples: [
        { en: "I was deploying when the alert fired." },
        { en: "While she was presenting the demo, the Wi-Fi died." },
        { en: "I was running along the river when it started to rain." }
      ]
    },
    {
      heading: "Background and parallel actions",
      body: "<p>Use it to <strong>set the scene</strong> in a story (incident reports, anecdotes), and for <strong>two actions in progress at the same time</strong>, often with <em>while</em>.</p>",
      examples: [
        { en: "It was Friday evening, everyone was logging off, and the dashboards were looking fine. Then the pager went off.", note: "scene → event" },
        { en: "While I was checking the logs, Tomek was rolling back the release.", note: "parallel" }
      ]
    },
    {
      heading: "Past continuous vs past simple",
      body: "<table><thead><tr><th>Past simple</th><th>Past continuous</th></tr></thead><tbody><tr><td>complete actions, one after another</td><td>an action in progress, unfinished at that moment</td></tr><tr><td>I reproduced the bug, wrote a fix and opened a PR.</td><td>I was writing a fix when the PM called.</td></tr><tr><td>When the alert fired, I called the on-call engineer. (reaction: alert first, then call)</td><td>When the alert fired, I was calling the on-call engineer. (call already in progress)</td></tr></tbody></table><p>Stative verbs (<em>know, want, need, understand</em>) stay in the past simple: <em>I knew the answer</em>, not <em>I was knowing</em>. Habits and repeated past actions also take the past simple (or <em>used to</em>): <em>I ran every morning that summer</em>.</p>",
      examples: [
        { en: "When the PM joined the call, we changed the topic.", note: "sequence" },
        { en: "I knew something was wrong.", note: "not: I was knowing" }
      ]
    }
  ],
  mistakes: [
    { wrong: "I was deploying when the alert was firing.", right: "I was deploying when the alert fired.", why: "The short interrupting event → past simple." },
    { wrong: "What did you do at 9 pm yesterday? You didn't pick up.", right: "What were you doing at 9 pm yesterday? You didn't pick up.", why: "In progress at a point in time → past continuous." },
    { wrong: "I was knowing the answer, but I kept quiet.", right: "I knew the answer, but I kept quiet.", why: "know is stative → past simple." },
    { wrong: "Last summer I was running every morning.", right: "Last summer I ran every morning.", why: "A repeated habit → past simple (or used to run)." },
    { wrong: "While I deployed, the database was crashing.", right: "While I was deploying, the database crashed.", why: "Background → continuous; interruption → simple." }
  ],
  exercises: [
    { type: "choice", q: "I ___ to production when the alert fired.", options: ["deployed", "was deploying", "have deployed"], answer: 1, explain: "The longer action interrupted by the alert → past continuous." },
    { type: "choice", q: "At 3 am last night I ___, so I missed the pager alert.", options: ["was sleeping", "slept", "have slept"], answer: 0, explain: "In progress at a specific past moment → past continuous." },
    { type: "choice", q: "As soon as the alert fired, I ___ the on-call engineer.", options: ["was calling", "called", "have called"], answer: 1, explain: "A reaction that came after the alert → past simple sequence." },
    { type: "choice", q: "What ___ at the moment the server went down? Were you in the middle of a deploy?", options: ["were you doing", "did you do", "have you done"], answer: 0, explain: "Action in progress at that moment → past continuous." },
    { type: "choice", q: "First I reproduced the bug, then I ___ a fix and opened a PR.", options: ["was writing", "have written", "wrote"], answer: 2, explain: "Completed actions one after another → past simple." },
    { type: "gap", q: "At 10 am yesterday we ___ (have) the sprint review.", answers: ["were having"], explain: "In progress at a point in the past → past continuous." },
    { type: "gap", q: "I ___ (run) along the river when it started to rain.", answers: ["was running"], explain: "Background action interrupted by the rain → past continuous." },
    { type: "gap", q: "While she ___ (present) the demo, the Wi-Fi died.", answers: ["was presenting"], explain: "while + the longer, interrupted action → past continuous." },
    { type: "gap", q: "They ___ (not / listen) when I explained the plan, so I had to repeat it.", answers: ["weren't listening", "were not listening"], explain: "An activity in progress (or not) at that time → past continuous negative." },
    { type: "fix", q: "I was deploying when the alert was firing.", answers: ["I was deploying when the alert fired.", "When the alert fired, I was deploying.", "The alert fired while I was deploying."], explain: "The short event that interrupts → past simple." },
    { type: "fix", q: "I was knowing the answer, but I didn't say anything.", answers: ["I knew the answer, but I didn't say anything.", "I knew the answer, but I did not say anything."], explain: "know is stative → past simple." },
    { type: "fix", q: "What did you do at 9 pm yesterday? You didn't answer your phone.", answers: ["What were you doing at 9 pm yesterday? You didn't answer your phone.", "What were you doing at 9 pm yesterday? You did not answer your phone."], explain: "Asking about an action in progress at a point in time → past continuous." }
  ]
});
