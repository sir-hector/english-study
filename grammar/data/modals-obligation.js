GRAMMAR.add({
  id: "modals-obligation",
  title: "Modals: ability, permission, obligation, advice",
  category: "verbs",
  level: "B1",
  summary: "can, must, have to, should, need: modal + base form, and mustn't is not the same as don't have to.",
  polishTrap: "Polish \"musieć\" covers both must and have to, and \"nie musisz\" (no need) is easy to translate as \"you mustn't\", which in English means \"nie wolno ci\". Polish modal verbs also inflect and take an infinitive (\"musisz to zrobić\"), so learners add -s (\"she cans\") or \"to\" (\"must to do\"). Finally, \"mogłem\" covers both could and was able to, but English doesn't use could for one specific success in the past.",
  rules: [
    {
      heading: "Modal grammar: base form, no -s, no do",
      body: "<p>Pure modals (<em>can, could, may, might, must, should, will, would</em>) are followed by the <strong>base form without to</strong>. They have <strong>no -s</strong> in the third person and form questions and negatives <strong>without do</strong>. <em>Have to, need to, be able to</em> and <em>ought to</em> are different: they include <strong>to</strong>, and <em>have to / need to</em> behave like normal verbs (<em>does she have to…?</em>).</p><table><thead><tr><th>Wrong</th><th>Right</th></tr></thead><tbody><tr><td>She cans deploy.</td><td>She can deploy.</td></tr><tr><td>You must to check it.</td><td>You must check it.</td></tr><tr><td>Do you can help?</td><td>Can you help?</td></tr><tr><td>He doesn't must come.</td><td>He doesn't have to come.</td></tr></tbody></table>",
      examples: [
        { en: "She can review your PR after lunch.", note: "no -s, no to" },
        { en: "Does he have to join the client call?", note: "have to uses do in questions" },
        { en: "You should update the README.", note: "not: should to update" }
      ]
    },
    {
      heading: "Ability and permission: can, could, be able to, may",
      body: "<p><strong>Ability:</strong> <em>can</em> (present), <em>could</em> (general ability in the past). For <strong>one specific success</strong> in the past, use <em>was/were able to</em> or <em>managed to</em> — not <em>could</em>. In the negative, <em>couldn't</em> is fine for both. Use <em>be able to</em> for tenses <em>can</em> doesn't have: <em>will be able to, have been able to</em>.</p><p><strong>Permission:</strong> <em>can</em> (neutral), <em>could</em> (more polite request), <em>may</em> (formal). Answer with <em>can</em>, not <em>could</em>: <em>Yes, of course you can.</em></p>",
      examples: [
        { en: "I could code a bit in high school.", note: "general past ability" },
        { en: "After two hours we were able to restore the database.", note: "one specific success — not: could restore" },
        { en: "We managed to ship it before the freeze.", note: "success after difficulty" },
        { en: "I couldn't reproduce the bug.", note: "negative: couldn't is fine" },
        { en: "Next sprint users will be able to export reports.", note: "future → will be able to" },
        { en: "Could I share my screen for a moment?", note: "polite request" },
        { en: "May I ask a question about the budget?", note: "formal" }
      ]
    },
    {
      heading: "Obligation: must vs have to, mustn't vs don't have to",
      body: "<p><em>Must</em> usually expresses the <strong>speaker's own</strong> feeling that something is necessary (and written rules). <em>Have to</em> is more neutral and often <strong>external</strong> (rules, the company, the client). In everyday speech <em>have to</em> is more common. <em>Must</em> has no past or future: use <em>had to</em> and <em>will have to</em>.</p><p>The negatives mean completely different things:</p><table><thead><tr><th>English</th><th>Meaning</th><th>Polish</th></tr></thead><tbody><tr><td><strong>mustn't</strong></td><td>it's forbidden / don't do it</td><td>nie wolno</td></tr><tr><td><strong>don't have to</strong> / <strong>don't need to</strong> / <strong>needn't</strong></td><td>it isn't necessary (you can if you want)</td><td>nie musisz</td></tr></tbody></table>",
      examples: [
        { en: "I must start running in the mornings.", note: "my own decision" },
        { en: "We have to log our hours in Jira.", note: "company rule" },
        { en: "You mustn't share production credentials on Slack.", note: "forbidden" },
        { en: "You don't have to come to the retro if you're on leave.", note: "not necessary" },
        { en: "I had to work late yesterday because the deploy failed.", note: "past of must/have to" },
        { en: "We'll have to postpone the release.", note: "future" }
      ]
    },
    {
      heading: "Advice and necessity: should, ought to, had better, need",
      body: "<p><em>Should</em> and <em>ought to</em> give advice or say what's right (<em>ought to</em> is a bit more formal and less common; its negative <em>ought not to</em> is rare). <em>Had better</em> ('d better) is stronger — advice for a <strong>specific situation</strong> with a warning that something bad will happen otherwise. It is followed by the base form: <em>you'd better check</em>, negative <em>you'd better not</em>.</p><p><em>Need to</em> = it's necessary; <em>don't need to</em> / <em>needn't</em> (+ base form) = it's not necessary. In the past: <em>didn't need to do</em> = it wasn't necessary (so probably I didn't do it); <em>needn't have done</em> = I did it, but it was unnecessary.</p>",
      examples: [
        { en: "You should take a rest day before the half marathon." },
        { en: "We ought to document this decision." },
        { en: "You'd better tell the client before they find out themselves.", note: "warning implied" },
        { en: "We'd better not deploy on Friday afternoon." },
        { en: "You needn't stay — I'll finish the release notes.", note: "needn't + base form" },
        { en: "I needn't have prepared slides — nobody looked at them.", note: "I did it, but it was unnecessary" }
      ]
    }
  ],
  mistakes: [
    { wrong: "You must to update the dependencies.", right: "You must update the dependencies.", why: "must is followed by the base form without to." },
    { wrong: "She cans deploy on her own.", right: "She can deploy on her own.", why: "Modals have no -s in the third person." },
    { wrong: "You mustn't come to the retro if you're busy.", right: "You don't have to come to the retro if you're busy.", why: "mustn't = forbidden; for 'nie musisz' use don't have to." },
    { wrong: "I must work late yesterday.", right: "I had to work late yesterday.", why: "must has no past form — use had to." },
    { wrong: "After two hours I could fix the bug.", right: "After two hours I was able to fix the bug.", why: "One specific success in the past → was able to / managed to, not could." },
    { wrong: "You had better to check the logs.", right: "You had better check the logs.", why: "had better is followed by the base form without to." }
  ],
  exercises: [
    { type: "choice", q: "The stand-up is optional this week — you ___ join if you're busy.", options: ["don't have to", "mustn't", "haven't to"], answer: 0, explain: "It's not necessary → don't have to; mustn't would mean it's forbidden." },
    { type: "choice", q: "You ___ push directly to main — it's a protected branch and it breaks the pipeline.", options: ["mustn't", "don't have to", "needn't"], answer: 0, explain: "It's forbidden → mustn't." },
    { type: "choice", q: "The server went down, but after an hour we ___ restore it from a backup.", options: ["were able to", "could", "can"], answer: 0, explain: "One specific success in the past → was/were able to, not could." },
    { type: "choice", q: "Last year I ___ run 10 km, but now I can do a half marathon.", options: ["couldn't", "can't", "wasn't able"], answer: 0, explain: "Past ability in the negative → couldn't (wasn't able needs to)." },
    { type: "choice", q: "The client is already annoyed. We'd better ___ them about the delay today.", options: ["tell", "to tell", "telling"], answer: 0, explain: "had better + base form without to." },
    { type: "gap", q: "I ___ (have to) work late yesterday because the deploy failed.", answers: ["had to"], explain: "Past obligation → had to (must has no past)." },
    { type: "gap", q: "You ___ (not / need) to review this PR — Anna has already approved it.", answers: ["don't need", "do not need"], explain: "Not necessary → don't need to." },
    { type: "gap", q: "From next sprint, users ___ (be able to) export reports as PDF.", answers: ["will be able to", "are going to be able to"], explain: "can has no future form → will be able to." },
    { type: "gap", q: "It's a long run tomorrow, so you ___ (ought) drink plenty of water today.", answers: ["ought to"], explain: "ought is always followed by to." },
    { type: "fix", q: "You must to sign the NDA before the meeting.", answers: ["You must sign the NDA before the meeting.", "You have to sign the NDA before the meeting."], explain: "must + base form, no to." },
    { type: "fix", q: "He cans join the call at 10.", answers: ["He can join the call at 10."], explain: "Modals don't take -s in the third person." },
    { type: "fix", q: "I must finish the report yesterday.", answers: ["I had to finish the report yesterday."], explain: "must has no past — use had to." }
  ]
});
