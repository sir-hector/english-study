GRAMMAR.add({
  id: "ed-ing-adjectives",
  title: "-ed vs -ing adjectives (excited vs exciting)",
  category: "modifiers",
  level: "B1",
  summary: "-ed describes how a person feels (I'm excited); -ing describes what causes the feeling (it's exciting).",
  polishTrap: "Polish often expresses feelings with verbs (\"nudzi mi się\", \"interesuję się\", \"cieszę się\") rather than an adjective pair, so learners grab the first English form they know: \"I'm boring\" (= I'm a dull person!) or \"I'm interesting in React\". The -ed ending is also hard to hear in fast speech, so it gets dropped: \"I'm interest in\", \"I was confuse\".",
  rules: [
    {
      heading: "-ed = how you feel, -ing = what makes you feel it",
      body: "<p>An <strong>-ed</strong> adjective describes a <strong>person's feeling</strong> (the result). An <strong>-ing</strong> adjective describes the <strong>thing, situation or person that causes</strong> the feeling.</p><p><strong>I'm excited</strong> about the new project, because the project <strong>is exciting</strong>. Same pattern every time: <em>person + -ed</em>, <em>cause + -ing</em>.</p>",
      examples: [
        { en: "I'm really excited about the new role.", note: "my feeling" },
        { en: "The new role is really exciting.", note: "the role causes the feeling" },
        { en: "I'm excited to start in January.", note: "excited + to-infinitive" },
        { en: "It's exciting to see the app finally in production.", note: "it's exciting to…" }
      ]
    },
    {
      heading: "The common pairs",
      body: "<table><thead><tr><th>Feeling (-ed)</th><th>Cause (-ing)</th></tr></thead><tbody><tr><td>excited</td><td>exciting</td></tr><tr><td>interested</td><td>interesting</td></tr><tr><td>bored</td><td>boring</td></tr><tr><td>tired</td><td>tiring</td></tr><tr><td>confused</td><td>confusing</td></tr><tr><td>frustrated</td><td>frustrating</td></tr><tr><td>overwhelmed</td><td>overwhelming</td></tr><tr><td>surprised</td><td>surprising</td></tr><tr><td>annoyed</td><td>annoying</td></tr><tr><td>disappointed</td><td>disappointing</td></tr><tr><td>exhausted</td><td>exhausting</td></tr><tr><td>embarrassed</td><td>embarrassing</td></tr><tr><td>satisfied</td><td>satisfying</td></tr><tr><td>motivated</td><td>motivating</td></tr></tbody></table>",
      examples: [
        { en: "The error messages are confusing, so users get confused.", note: "cause → feeling" },
        { en: "Long runs are tiring, but I feel motivated afterwards." },
        { en: "The sprint results were disappointing. The client was disappointed." }
      ]
    },
    {
      heading: "Things can't feel — but people can be -ing",
      body: "<p>A meeting, a bug or a book has no feelings, so it can <strong>never</strong> be <em>bored, confused, excited</em>. <em>The meeting was bored</em> is always wrong.</p><p>A <strong>person</strong> can be -ing, but it means they <strong>cause</strong> the feeling in others: <em>He's boring</em> = he makes people bored. So <strong>I'm boring</strong> means 'I'm a dull person' — when you mean you have nothing to do, say <strong>I'm bored</strong>.</p>",
      examples: [
        { en: "The retro was boring.", note: "not: was bored" },
        { en: "I'm bored — is there a ticket I can pick up?", note: "my feeling" },
        { en: "Our new PM is really interesting — she worked at SpaceX.", note: "she makes people interested" }
      ]
    },
    {
      heading: "Prepositions after -ed adjectives",
      body: "<table><thead><tr><th>Adjective</th><th>Preposition</th><th>Example</th></tr></thead><tbody><tr><td>interested</td><td>in</td><td>interested in TypeScript</td></tr><tr><td>excited</td><td>about</td><td>excited about the conference</td></tr><tr><td>tired</td><td>of (= fed up) / from (= physically)</td><td>tired of flaky tests; tired from the run</td></tr><tr><td>bored</td><td>with / of</td><td>bored with the same tasks</td></tr><tr><td>frustrated / annoyed</td><td>with (person, thing) / about (situation)</td><td>annoyed with the vendor; frustrated about the delay</td></tr><tr><td>disappointed / satisfied</td><td>with</td><td>satisfied with the result</td></tr><tr><td>confused / surprised / overwhelmed</td><td>by (also: confused about, surprised at)</td><td>overwhelmed by notifications</td></tr><tr><td>embarrassed</td><td>about / by</td><td>embarrassed about the typo</td></tr></tbody></table>",
      examples: [
        { en: "I'm interested in moving into a tech lead role.", note: "not: interesting in / interested about" },
        { en: "I'm tired of fixing the same bug every week.", note: "fed up" },
        { en: "I was overwhelmed by the number of Slack messages after my holiday." }
      ]
    },
    {
      heading: "Pronounce the -ed",
      body: "<p>Don't drop the ending. After <em>t</em> or <em>d</em> it is a full extra syllable /ɪd/: <strong>excit-ed, interest-ed, frustrat-ed, disappoint-ed, exhaust-ed, motivat-ed</strong>. Elsewhere it's a short /d/ or /t/: <strong>bored, tired, surprised</strong> (/d/), <strong>embarrassed</strong> (/t/). Without it, <em>I'm interest</em> or <em>I was confuse</em> sounds like a mistake.</p>",
      examples: [
        { en: "I'm interested. /ˈɪntrəstɪd/", note: "-ed = /ɪd/" },
        { en: "I was embarrassed. /ɪmˈbærəst/", note: "-ed = /t/" }
      ]
    }
  ],
  mistakes: [
    { wrong: "I'm very exciting about the new project.", right: "I'm very excited about the new project.", why: "Your feeling → -ed." },
    { wrong: "The sprint review was really bored.", right: "The sprint review was really boring.", why: "A meeting causes the feeling → -ing; things can't feel." },
    { wrong: "I'm interesting in Web Components.", right: "I'm interested in Web Components.", why: "Your feeling → interested in." },
    { wrong: "I was very confusing by the new API docs.", right: "I was very confused by the new API docs.", why: "Your feeling → -ed; the docs are confusing." },
    { wrong: "This flaky test is so frustrated.", right: "This flaky test is so frustrating.", why: "The test causes the feeling → -ing." },
    { wrong: "I'm boring, can I pick up another ticket?", right: "I'm bored, can I pick up another ticket?", why: "'I'm boring' means you are a dull person." }
  ],
  exercises: [
    { type: "choice", q: "I'm really ___ about joining the new team in January.", options: ["excited", "exciting", "excite"], answer: 0, explain: "Your feeling → -ed." },
    { type: "choice", q: "The keynote was so ___ that half the audience was on their phones.", options: ["boring", "bored", "bore"], answer: 0, explain: "The keynote causes the feeling → -ing." },
    { type: "choice", q: "After 18 km in the rain, I was completely ___.", options: ["exhausted", "exhausting", "exhaust"], answer: 0, explain: "Your physical state → -ed." },
    { type: "choice", q: "The error message is really ___ — it doesn't say which file failed.", options: ["confusing", "confused", "confuse"], answer: 0, explain: "The message causes confusion → -ing." },
    { type: "choice", q: "Are you ___ in joining the AI guild at work?", options: ["interested", "interesting", "interest"], answer: 0, explain: "Your feeling → interested in." },
    { type: "gap", q: "The new AI features are ___ (excite), but I'm not sure we need them.", answers: ["exciting"], explain: "The features cause the feeling → -ing." },
    { type: "gap", q: "I was ___ (surprise) that the client approved the estimate so quickly.", answers: ["surprised"], explain: "Your feeling → -ed." },
    { type: "gap", q: "Waiting forty minutes for CI to finish is really ___ (frustrate).", answers: ["frustrating"], explain: "The waiting causes the feeling → -ing." },
    { type: "gap", q: "I'm ___ (tire) of fixing the same flaky test every week.", answers: ["tired"], explain: "Your feeling → tired of (= fed up with)." },
    { type: "fix", q: "I'm so exciting about the half marathon in April.", answers: ["I'm so excited about the half marathon in April.", "I am so excited about the half marathon in April."], explain: "Your feeling → excited." },
    { type: "fix", q: "The stand-up was really bored today.", answers: ["The stand-up was really boring today."], explain: "A meeting can't feel → boring." },
    { type: "fix", q: "I was really embarrassing when I realised my mic was on.", answers: ["I was really embarrassed when I realised my mic was on.", "I was really embarrassed when I realized my mic was on."], explain: "Your feeling → embarrassed." }
  ]
});
