GRAMMAR.add({
  id: "linking-words",
  title: "Linking words: contrast, cause, result, addition",
  category: "sentences",
  level: "B2",
  summary: "Although + clause, despite + noun/-ing, however + new sentence; because + clause, because of + noun.",
  polishTrap: "Polish \"chociaż\", \"mimo że\" and \"mimo\" all feel like one idea, and \"bo\" / \"przez\" are used freely — so Polish speakers write \"despite it was late\", \"because the traffic\" or \"although of the bug\". Polish also lets \"jednak\" sit inside a sentence joined by a comma, which leads to \"The tests passed, however the build failed\" (a comma splice). In English the grammar of the linker decides what follows: a full clause, a noun, or a new sentence.",
  rules: [
    {
      heading: "Contrast: clause vs noun vs new sentence",
      body: "<table><thead><tr><th>Linker</th><th>Followed by</th><th>Example</th></tr></thead><tbody><tr><td><strong>although / even though / though</strong></td><td>subject + verb</td><td><em>Although</em> the tests passed, the build failed.</td></tr><tr><td><strong>despite / in spite of</strong></td><td>noun / -ing / <em>the fact that</em> + clause</td><td><em>Despite</em> the delay, we shipped. <em>Despite</em> testing it, we missed the bug.</td></tr><tr><td><strong>however / nevertheless</strong></td><td>a new sentence (or after a semicolon), followed by a comma</td><td>The tests passed. <em>However,</em> the build failed.</td></tr><tr><td><strong>whereas / while</strong></td><td>clause — compares two different facts</td><td>Frontend uses TypeScript, <em>whereas</em> the backend is in Go.</td></tr></tbody></table><p><em>Even though</em> is stronger than <em>although</em>. <em>Though</em> is informal and can also go at the end: <em>It's slow. It works, though.</em> Never say <em>despite of</em>.</p>",
      examples: [
        { en: "Even though I'd tested it twice, it broke in production." },
        { en: "In spite of the rain, I did my 15 km tempo run." },
        { en: "Despite having little time, we finished the migration.", note: "despite + -ing" },
        { en: "The fix was small; however, it took a day to review.", note: "semicolon before, comma after" }
      ]
    },
    {
      heading: "Cause: because vs because of / due to / owing to",
      body: "<p><strong>because / as / since</strong> + clause (subject + verb). <strong>because of / due to / owing to</strong> + noun phrase. <em>Due to</em> and <em>owing to</em> are more formal — great for incident reports and emails to stakeholders.</p><table><thead><tr><th>+ clause</th><th>+ noun</th></tr></thead><tbody><tr><td>We rolled back <strong>because</strong> the API was down.</td><td>We rolled back <strong>because of</strong> the API outage.</td></tr><tr><td><strong>As</strong> the client was late, we started without them.</td><td>The release was postponed <strong>due to</strong> a security issue.</td></tr></tbody></table><p>A common formal pattern: <em>due to the fact that</em> + clause (but <em>because</em> is usually better).</p>",
      examples: [
        { en: "The meeting was cancelled due to a scheduling conflict." },
        { en: "Owing to high demand, the service was slow all morning." },
        { en: "Since you're already in the code, could you fix the typo too?", note: "since = because" }
      ]
    },
    {
      heading: "Result: so, therefore, as a result, consequently",
      body: "<p><strong>so</strong> joins two clauses with a comma (informal, spoken). <strong>therefore / as a result / consequently</strong> usually start a new sentence and are followed by a comma; <em>therefore</em> can also go mid-sentence (<em>We therefore decided…</em>).</p><p>Useful verbs for results: <strong>X led to Y</strong>, <strong>X resulted in Y</strong>, <strong>Y resulted from X</strong> — all followed by a noun or -ing.</p>",
      examples: [
        { en: "The PR was huge, so nobody wanted to review it." },
        { en: "We didn't add monitoring. As a result, nobody noticed the errors for hours." },
        { en: "The config change led to a spike in 500 errors.", note: "lead to + noun" },
        { en: "This resulted in users being logged out.", note: "result in + noun/-ing" }
      ]
    },
    {
      heading: "Addition: in addition, moreover, furthermore, on top of that",
      body: "<p>These start a new sentence (or follow a semicolon) and take a comma. <strong>Moreover / furthermore</strong> are formal and written; <strong>on top of that</strong> and <strong>what's more</strong> are natural in speech; <strong>also</strong> normally goes in the middle of the sentence. <strong>In addition to / as well as / besides</strong> are prepositions → + noun or -ing.</p>",
      examples: [
        { en: "The new design is faster. On top of that, it's more accessible.", note: "spoken" },
        { en: "Furthermore, the vendor has not provided an SLA.", note: "written report" },
        { en: "In addition to fixing the bug, she wrote three regression tests.", note: "not: in addition to fix" },
        { en: "It's a good idea. Having said that, we don't have the budget.", note: "having said that = however (spoken)" }
      ]
    },
    {
      heading: "Purpose: in order to, so as to, so that",
      body: "<p><strong>to / in order to / so as to</strong> + base verb (same subject). <strong>so that</strong> + clause, usually with <em>can / could / will / would</em>, especially when the subject changes. Negative purpose: <strong>so as not to / in order not to</strong> + verb, or <strong>so that … won't</strong>. Never say <em>for to do</em>. <em>for + -ing</em> describes what a thing is used for (<em>a tool for testing</em>), not why a person does something (<em>I came here <strong>to</strong> learn</em>, not <em>for learning</em>).</p>",
      examples: [
        { en: "I added logging in order to debug the issue." },
        { en: "I wrote a short summary so that the stakeholders could follow." },
        { en: "We deployed at night so as not to disturb users." }
      ]
    }
  ],
  mistakes: [
    { wrong: "Despite it was late, we deployed.", right: "Although it was late, we deployed.", why: "despite + noun/-ing; for a clause use although (or despite the fact that)." },
    { wrong: "We were late because the traffic.", right: "We were late because of the traffic.", why: "because + clause, because of + noun." },
    { wrong: "The tests passed, however the build failed.", right: "The tests passed. However, the build failed.", why: "however starts a new sentence (or follows a semicolon) — not a comma." },
    { wrong: "In spite of the bug was critical, nobody noticed.", right: "Although the bug was critical, nobody noticed.", why: "in spite of can't take a full clause." },
    { wrong: "I'm learning English for to get a better job.", right: "I'm learning English to get a better job.", why: "Purpose = to / in order to + base verb." },
    { wrong: "This resulted to a data loss.", right: "This resulted in data loss.", why: "result in (cause), result from (be caused by); data loss is uncountable." }
  ],
  exercises: [
    { type: "choice", q: "___ the outage, we still hit our monthly uptime target.", options: ["Although", "Despite", "However", "Even though"], answer: 1, explain: "Followed by a noun (the outage) → despite." },
    { type: "fix", q: "The tests passed, however the build failed on staging.", answers: ["The tests passed. However, the build failed on staging.", "The tests passed; however, the build failed on staging.", "The tests passed. However the build failed on staging.", "The tests passed; however the build failed on staging.", "The tests passed, but the build failed on staging.", "Although the tests passed, the build failed on staging.", "Even though the tests passed, the build failed on staging."], explain: "however can't join two clauses with a comma: start a new sentence (or use a semicolon), or use but/although." },
    { type: "choice", q: "The flight was cancelled ___ a strike at the airport.", options: ["because", "due to", "so", "although"], answer: 1, explain: "Followed by a noun phrase → due to (= because of)." },
    { type: "choice", q: "The PR is ready. ___, I'd like one more pair of eyes on it.", options: ["Despite", "Although", "However", "Whereas"], answer: 2, explain: "New sentence + comma → however." },
    { type: "choice", q: "My Preply lessons are on Tuesdays, ___ my long runs are on Sundays.", options: ["whereas", "despite", "however", "because of"], answer: 0, explain: "Comparing two different facts in one sentence → whereas." },
    { type: "choice", q: "I set a reminder ___ forget the retro.", options: ["so that not to", "so as not to", "for not to", "in order to not to"], answer: 1, explain: "Negative purpose → so as not to + base verb." },
    { type: "gap", q: "In spite ___ the bad weather, the half marathon went ahead. (one word)", answers: ["of"], explain: "in spite of — but just 'despite' with no 'of'." },
    { type: "gap", q: "The misconfigured load balancer resulted ___ two hours of downtime.", answers: ["in"], explain: "result in = cause." },
    { type: "gap", q: "I shared my screen ___ that everyone could see the error. (one word)", answers: ["so"], explain: "so that + clause for purpose." },
    { type: "gap", q: "The API was rate-limited. As a ___, half of the requests failed.", answers: ["result"], explain: "As a result, … = therefore." },
    { type: "fix", q: "Despite of the tight deadline, we didn't cut corners.", answers: ["Despite the tight deadline, we didn't cut corners.", "In spite of the tight deadline, we didn't cut corners.", "Despite the tight deadline, we did not cut corners.", "In spite of the tight deadline, we did not cut corners."], explain: "despite has no 'of' (in spite of does)." },
    { type: "fix", q: "We postponed the release because of the QA team found a blocker.", answers: ["We postponed the release because the QA team found a blocker.", "We postponed the release as the QA team found a blocker.", "We postponed the release since the QA team found a blocker."], explain: "A clause follows (the QA team found…) → because, not because of." }
  ]
});
