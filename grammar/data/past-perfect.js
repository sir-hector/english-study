GRAMMAR.add({
  id: "past-perfect",
  title: "Past perfect",
  category: "tenses",
  level: "B1",
  summary: "had + past participle: something that happened before another moment in the past.",
  polishTrap: "Modern Polish has only one past tense (czas zaprzeszły — \"był zrobił\" — is archaic), so the order of past events comes from context and perfective aspect: \"Kiedy przyszedłem, spotkanie się skończyło\" can mean 'had finished' or 'finished'. Polish speakers therefore either never use the past perfect (\"When I came, they already finished\") or overuse it for anything that feels 'very past' (\"I had studied in Kraków in 2015\"). In English the past perfect is not about distance in time — it marks an earlier past relative to another past point.",
  rules: [
    {
      heading: "Form and core meaning",
      body: "<p><strong>had + past participle</strong> (same form for all persons; contraction <em>'d</em>). Negative: <em>hadn't done</em>. Question: <em>Had you done…?</em></p><p>Use it when you are already talking about a moment in the past and you need to go <strong>one step further back</strong>. Think of two points on a timeline: past simple = the reference point, past perfect = something finished before it.</p>",
      examples: [
        { en: "When I joined the call, they had already made the decision.", note: "decision first, joining second" },
        { en: "I hadn't seen that error before, so I asked on Slack.", note: "no earlier experience up to that past moment" },
        { en: "Had you used Playwright before you joined the team?" }
      ]
    },
    {
      heading: "Typical time markers",
      body: "<p>The past perfect often appears with <strong>by the time</strong>, <strong>already</strong>, <strong>just</strong>, <strong>never… before</strong>, <strong>when</strong>, <strong>after</strong>, <strong>before</strong>.</p><p>With <strong>when</strong>, the tense changes the meaning:</p><table><thead><tr><th>Sentence</th><th>Meaning</th></tr></thead><tbody><tr><td>When I arrived, the stand-up <strong>started</strong>.</td><td>I arrived → then it started</td></tr><tr><td>When I arrived, the stand-up <strong>had started</strong>.</td><td>It started → then I arrived (I was late)</td></tr></tbody></table><p><strong>By the time</strong> + past simple almost always needs past perfect in the main clause.</p>",
      examples: [
        { en: "By the time we rolled back, the bug had affected thousands of users." },
        { en: "The PR had just been merged when someone spotted the typo." },
        { en: "I had never run more than 15 km before that race." }
      ]
    },
    {
      heading: "When past simple is enough",
      body: "<p>Do <strong>not</strong> use the past perfect just because something happened long ago. If there is no second past point to compare with, use past simple.</p><ul><li>A story told <strong>in order</strong> → past simple for every step: <em>I woke up, checked Slack and went for a run.</em></li><li>With <strong>before / after</strong> the order is already clear, so past simple is usually fine too: <em>After the deploy finished, we noticed a spike.</em> (<em>had finished</em> is also correct, just more emphatic.)</li></ul>",
      examples: [
        { en: "I finished university in 2019.", note: "not: I had finished — no other past point" },
        { en: "We deployed, ran the smoke tests and closed the ticket.", note: "events in order → past simple" },
        { en: "We went home after we (had) fixed the incident.", note: "both possible" }
      ]
    },
    {
      heading: "Reported speech and third conditional",
      body: "<p>Two very common places where the past perfect is required:</p><ul><li><strong>Reported speech</strong> — the past simple and present perfect of direct speech usually move back to past perfect: \"I've fixed it\" → <em>He said he <strong>had fixed</strong> it.</em></li><li><strong>Third conditional</strong> (imaginary past) — <em>If + past perfect, would have + past participle</em>. Never put <em>would have</em> in the if-clause.</li></ul>",
      examples: [
        { en: "She told me she had reviewed the PR the day before.", note: "\"I reviewed it yesterday\"" },
        { en: "If I had checked the logs earlier, I would have spotted the bug." },
        { en: "If we'd known about the outage, we'd have warned the client.", note: "first 'd = had, second 'd = would" }
      ]
    }
  ],
  mistakes: [
    { wrong: "When I came to the meeting, they already finished.", right: "When I came to the meeting, they had already finished.", why: "Finishing happened before coming → past perfect." },
    { wrong: "I had finished university in 2019.", right: "I finished university in 2019.", why: "A single past event with a date and no earlier/later past point → past simple." },
    { wrong: "If I would have known, I would have helped.", right: "If I had known, I would have helped.", why: "Third conditional: past perfect in the if-clause, never would have." },
    { wrong: "By the time we noticed, the bug affected thousands of users.", right: "By the time we noticed, the bug had affected thousands of users.", why: "by the time + past → the earlier action takes past perfect." },
    { wrong: "After I had woken up, I had brushed my teeth and had gone for a run.", right: "After I woke up, I brushed my teeth and went for a run.", why: "A chain of events in chronological order → past simple." }
  ],
  exercises: [
    { type: "choice", q: "By the time I joined the call, they ___ the main issue.", options: ["had already discussed", "have already discussed", "are already discussing"], answer: 0, explain: "by the time + past simple → the earlier action is past perfect." },
    { type: "choice", q: "When the alert fired at 3 a.m., I got up and ___ the rollback immediately.", options: ["started", "had started", "have started"], answer: 0, explain: "Events in order (alert → I started) → past simple." },
    { type: "choice", q: "I ___ such a long distance before, so the last 3 km of the race were brutal.", options: ["had never run", "have never run", "never run", "was never running"], answer: 0, explain: "No experience up to a past moment (the race) → past perfect." },
    { type: "choice", q: "\"I reviewed the PR yesterday,\" she said. → She said she ___ the PR the day before.", options: ["had reviewed", "has reviewed", "reviews"], answer: 0, explain: "Reported speech: past simple moves back to past perfect." },
    { type: "choice", q: "If I ___ the logs earlier, I would have spotted the bug.", options: ["had checked", "would check", "have checked", "would have checked"], answer: 0, explain: "Third conditional: if + past perfect." },
    { type: "gap", q: "By the time the hotfix was ready, most users ___ (already / switch) to the old version.", answers: ["had already switched"], explain: "by the time + past → past perfect for the earlier action." },
    { type: "gap", q: "It was my first Preply lesson — I ___ (never / take) an online lesson before.", answers: ["had never taken"], explain: "never … before, relative to a past moment → past perfect." },
    { type: "gap", q: "When I got to the office, the stand-up ___ (already / finish), so I watched the recording.", answers: ["had already finished"], explain: "It finished before I arrived → past perfect." },
    { type: "gap", q: "My manager said she ___ (already / send) the estimate to the client.", answers: ["had already sent"], explain: "Reported speech: \"I've already sent it\" → had already sent." },
    { type: "fix", q: "When I came to the meeting, they already finished.", answers: ["When I came to the meeting, they had already finished.", "When I came to the meeting, they'd already finished."], explain: "Finishing came first → past perfect." },
    { type: "fix", q: "I had moved to Wrocław in 2020.", answers: ["I moved to Wrocław in 2020."], explain: "One past event with a date, no other past point → past simple." },
    { type: "fix", q: "If I would have known about the outage, I would have stayed online.", answers: ["If I had known about the outage, I would have stayed online.", "If I'd known about the outage, I would have stayed online.", "If I had known about the outage, I'd have stayed online.", "If I'd known about the outage, I'd have stayed online."], explain: "Third conditional: if + past perfect, not would have." }
  ]
});
