GRAMMAR.add({
  id: "modals-deduction",
  title: "Modals of possibility & deduction (hedging)",
  category: "verbs",
  level: "B2",
  summary: "might/could/must/can't (+ have done) say how sure you are — and make your statements sound tentative.",
  polishTrap: "Polish expresses uncertainty mostly with adverbs (\"może\", \"chyba\", \"pewnie\"), so learners say \"Maybe it is the cache\" and sound blunt instead of using might/could. Polish \"nie może być\" vs \"nie musi być\" leads to \"it mustn't be\" — but the opposite of deductive must is can't. And because Polish just puts \"musiał\" in the past, learners say \"he must forgot\" or \"he had to forget\" instead of must + have + past participle. \"Powinienem był\" also needs the perfect form: should have done.",
  rules: [
    {
      heading: "Present: how sure are you?",
      body: "<p>Use a modal + base form (or + <em>be -ing</em> for something in progress) to show how certain you are about the present.</p><table><thead><tr><th>Certainty</th><th>Modal</th><th>Example</th></tr></thead><tbody><tr><td>almost sure it's true</td><td><strong>must</strong></td><td>She must be exhausted.</td></tr><tr><td>possible</td><td><strong>might / may / could</strong></td><td>It might be a caching issue.</td></tr><tr><td>possibly not</td><td><strong>might not / may not</strong></td><td>He may not know about it.</td></tr><tr><td>almost sure it's not true</td><td><strong>can't / couldn't</strong></td><td>It can't be the API.</td></tr></tbody></table><p>The opposite of deductive <em>must</em> is <strong>can't</strong>, not <em>mustn't</em>. And don't use <em>can</em> for a specific possibility now: <em>It could be the cache</em>, not <em>It can be the cache</em>. (<em>Can</em> is for general possibility: <em>Caching can cause strange bugs.</em>)</p>",
      examples: [
        { en: "Marta's been on calls since 8 am. She must be tired.", note: "logical conclusion" },
        { en: "Kasia isn't answering. She might be having lunch.", note: "might + be + -ing" },
        { en: "The bug appears in the old build too, so it can't be yesterday's commit.", note: "not: mustn't be" },
        { en: "It could be a DNS problem.", note: "not: It can be" }
      ]
    },
    {
      heading: "Past: modal + have + past participle",
      body: "<p>For guesses about the past, use <strong>modal + have + past participle</strong>. The modal itself never changes to a past form.</p><table><thead><tr><th>Form</th><th>Meaning</th></tr></thead><tbody><tr><td><strong>must have done</strong></td><td>I'm almost sure it happened</td></tr><tr><td><strong>might / may / could have done</strong></td><td>it possibly happened</td></tr><tr><td><strong>can't / couldn't have done</strong></td><td>I'm almost sure it didn't happen</td></tr></tbody></table><p>Note: <em>had to</em> is about past obligation, not deduction — <em>He had to forget</em> means someone forced him to forget.</p>",
      examples: [
        { en: "The PR is gone. Someone must have closed it by mistake." },
        { en: "The on-call engineer might have missed the alert." },
        { en: "He can't have read my message — he replied about something else.", note: "not: can't have read → can't read" },
        { en: "The cache could have served the old bundle." }
      ]
    },
    {
      heading: "should have and could have: regret, criticism, missed chances",
      body: "<p><strong>should have done</strong> = it was the right thing, but it didn't happen (regret or criticism). <strong>shouldn't have done</strong> = it happened, but it was wrong.</p><p><strong>could have done</strong> has two meanings: (1) a possibility we're not sure about (<em>It could have been the cache</em>), (2) something that was possible but <strong>didn't happen</strong> — a missed chance or a complaint (<em>You could have told me!</em>).</p>",
      examples: [
        { en: "We should have tested the rollback plan.", note: "regret" },
        { en: "We shouldn't have run the migration on a Friday.", note: "criticism" },
        { en: "You could have told me the meeting was cancelled!", note: "complaint — you didn't" },
        { en: "I could have finished under two hours if I hadn't stopped.", note: "possible, but didn't happen" }
      ]
    },
    {
      heading: "Hedging: tentative language at work",
      body: "<p>In incident updates, code review and stakeholder emails, you often aren't 100% sure — or you want to sound less direct. Instead of a flat statement, <strong>hedge</strong> with <em>might / may / could</em>, softening verbs (<em>seem, appear, suggest</em>) and adverbs (<em>possibly, probably</em>). <strong>Would</strong> softens opinions and suggestions: <em>I would suggest…, I'd say…, I would argue…, It would be good to…</em></p><ul><li>Blunt: <em>The last deploy broke it.</em></li><li>Hedged: <em>It might be related to the last deploy.</em></li><li>Blunt: <em>We must roll back.</em></li><li>Hedged: <em>I would suggest rolling back while we investigate.</em></li></ul>",
      examples: [
        { en: "It might be related to the last deploy." },
        { en: "It could be a caching issue — let's clear the CDN first." },
        { en: "The logs seem to suggest a timeout in the payment service." },
        { en: "I would suggest splitting this PR into two.", note: "softer than: You must split" },
        { en: "I'd say the root cause is probably the config change." }
      ]
    }
  ],
  mistakes: [
    { wrong: "It mustn't be the API — it returned 200.", right: "It can't be the API — it returned 200.", why: "The opposite of deductive must is can't." },
    { wrong: "She must forget about the meeting yesterday.", right: "She must have forgotten about the meeting yesterday.", why: "Deduction about the past → must have + past participle." },
    { wrong: "I should check the logs before the deploy, sorry.", right: "I should have checked the logs before the deploy, sorry.", why: "Regret about the past → should have + past participle." },
    { wrong: "He can't have saw the message.", right: "He can't have seen the message.", why: "After have use the past participle (seen), not the past simple." },
    { wrong: "It can be a caching issue.", right: "It could be a caching issue.", why: "For a specific possibility now use could/might/may, not can." },
    { wrong: "He had to forget his password.", right: "He must have forgotten his password.", why: "had to = past obligation; deduction needs must have done." }
  ],
  exercises: [
    { type: "choice", q: "The bug also appears in a build from three months ago, so it ___ be caused by yesterday's commit.", options: ["can't", "mustn't", "must"], answer: 0, explain: "Certain it's not true → can't (not mustn't)." },
    { type: "choice", q: "I'm not sure what's wrong. It ___ be a DNS issue, but let's check the logs first.", options: ["might", "must", "can't"], answer: 0, explain: "Not sure → might (possibility)." },
    { type: "choice", q: "The on-call engineer ___ the alert — his phone was on silent.", options: ["must have missed", "must miss", "had to miss"], answer: 0, explain: "Confident deduction about the past → must have + past participle." },
    { type: "choice", q: "You're writing an incident update and you don't know the cause yet. Which version is appropriately hedged?", options: ["It might be related to the last deploy.", "It is related to the last deploy.", "It must be related to the last deploy."], answer: 0, explain: "might shows a possibility, not a certainty." },
    { type: "choice", q: "You ___ told me the meeting was cancelled! I came to the office for nothing.", options: ["could have", "could", "can have"], answer: 0, explain: "Complaint about something possible that didn't happen → could have + past participle." },
    { type: "gap", q: "We ___ (should / test) the rollback plan before the release — now we're improvising.", answers: ["should have tested", "should've tested"], explain: "Regret about the past → should have + past participle." },
    { type: "gap", q: "Kasia isn't answering on Slack. She ___ (might / have) lunch right now.", answers: ["might be having"], explain: "Possibility about something in progress now → might be + -ing." },
    { type: "gap", q: "The PR has disappeared. Someone ___ (must / close) it by mistake.", answers: ["must have closed", "must've closed"], explain: "Deduction about the past → must have + past participle." },
    { type: "gap", q: "He ___ (can't / read) my message — he replied about something completely different.", answers: ["can't have read", "cannot have read", "couldn't have read"], explain: "Certain it didn't happen → can't have + past participle." },
    { type: "fix", q: "It mustn't be a frontend bug if the API returns a 500.", answers: ["It can't be a frontend bug if the API returns a 500.", "It cannot be a frontend bug if the API returns a 500.", "It couldn't be a frontend bug if the API returns a 500."], explain: "Negative deduction → can't, not mustn't." },
    { type: "fix", q: "She must forget about the demo yesterday.", answers: ["She must have forgotten about the demo yesterday.", "She must've forgotten about the demo yesterday."], explain: "Past deduction → must have + past participle." },
    { type: "fix", q: "I think it can be the cache.", answers: ["I think it could be the cache.", "I think it might be the cache.", "I think it may be the cache."], explain: "Specific possibility now → could/might/may, not can." }
  ]
});
