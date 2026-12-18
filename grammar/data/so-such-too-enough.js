GRAMMAR.add({
  id: "so-such-too-enough",
  title: "so, such, too, enough & intensifiers",
  category: "modifiers",
  level: "B1",
  summary: "so + adjective, such (a) + noun, too = more than OK, adjective + enough — and stronger words instead of 'very'.",
  polishTrap: "Polish uses one word, tak/taki, in both patterns (tak szybki, taki szybki laptop), and taki can stand before a bare adjective — so learners say \"so a long day\" or \"such good\". Polish za (za wolny) maps onto too, but learners also use too as a stronger very (\"the talk was too interesting\"), which in English sounds like a complaint. Wystarczająco duży puts the adverb first, giving \"enough big\". And bardzo combines with anything in Polish (bardzo wspaniały), so \"very amazing\" and \"very excellent\" feel natural — in English they sound wrong.",
  rules: [
    {
      heading: "so vs such",
      body: "<table><thead><tr><th>Pattern</th><th>Example</th></tr></thead><tbody><tr><td><strong>so</strong> + adjective / adverb</td><td>The new laptop is <em>so fast</em>. She codes <em>so quickly</em>.</td></tr><tr><td><strong>such a/an</strong> + (adjective) + singular countable noun</td><td>It was <em>such a long day</em>. He's <em>such a nice guy</em>.</td></tr><tr><td><strong>such</strong> + (adjective) + plural / uncountable noun</td><td><em>such good results</em>, <em>such bad weather</em></td></tr><tr><td><strong>so many / so much / so few / so little</strong> + noun</td><td><em>so many meetings</em>, <em>so much tech debt</em></td></tr></tbody></table><p>Look at what comes <strong>after</strong>: if there is a noun, use <em>such</em>; if the phrase ends with an adjective, use <em>so</em>. Note the article goes after such: <em>such a</em>, never <em>a such</em> or <em>so a</em>.</p>",
      examples: [
        { en: "The meeting was so boring.", note: "ends with an adjective → so" },
        { en: "It was such a boring meeting.", note: "noun (meeting) → such a" },
        { en: "We've had such good feedback from users.", note: "uncountable noun → such, no a" }
      ]
    },
    {
      heading: "so … that / such … that (result)",
      body: "<p>Add a <em>that</em>-clause to say what the result was. <em>that</em> is often dropped in speech.</p><ul><li><strong>so</strong> + adjective/adverb + <strong>that</strong>: The incident was <em>so serious (that)</em> we woke up the CTO.</li><li><strong>such (a)</strong> + adjective + noun + <strong>that</strong>: It was <em>such a serious incident (that)</em> we woke up the CTO.</li></ul>",
      examples: [
        { en: "The fix was so simple that I was embarrassed it took me two days." },
        { en: "We had such a good time at the offsite that nobody wanted to leave." },
        { en: "I was so tired I fell asleep during the retro.", note: "that dropped — very common" }
      ]
    },
    {
      heading: "too vs very, and too much / too many",
      body: "<p><strong>very</strong> just makes an adjective stronger. <strong>too</strong> means <em>more than is acceptable</em> — it is negative and implies a problem.</p><table><thead><tr><th>very</th><th>too</th></tr></thead><tbody><tr><td>The API is very slow, but we can live with it.</td><td>The API is too slow to use in production. (so we can't)</td></tr><tr><td>The talk was very interesting. ✓</td><td>The talk was too interesting. ✗ (a complaint?)</td></tr></tbody></table><p>Patterns: <strong>too + adjective + to + infinitive</strong> (<em>too heavy to ship</em>), <strong>too + adjective + for + someone/something</strong> (<em>too big for our bundle</em>).</p><p>Before nouns: <strong>too many</strong> + plural countable (<em>too many meetings, too many bugs</em>), <strong>too much</strong> + uncountable (<em>too much work, too much noise</em>). <em>Too much</em> is never used before an adjective: <em>too much tall</em> ✗.</p>",
      examples: [
        { en: "This file is too big to upload.", note: "not: very big to upload" },
        { en: "There are too many meetings in my calendar this week." },
        { en: "I drank too much coffee before the run." }
      ]
    },
    {
      heading: "enough: adjective + enough, enough + noun",
      body: "<p><strong>enough</strong> means <em>as much as needed</em>. Its position changes:</p><ul><li><strong>after</strong> an adjective or adverb: <em>fast enough, good enough, clearly enough</em></li><li><strong>before</strong> a noun: <em>enough time, enough people, enough tests</em></li></ul><p>Add <em>to + infinitive</em> or <em>for + someone</em>: <em>I'm not fit enough to run a marathon yet. Is this text clear enough for the client?</em></p>",
      examples: [
        { en: "Our team isn't big enough to take on another project.", note: "not: enough big" },
        { en: "We don't have enough time to refactor it before the release." },
        { en: "The coverage is good enough for now." }
      ]
    },
    {
      heading: "Gradable vs extreme adjectives — and stronger words than 'very'",
      body: "<p><strong>Gradable</strong> adjectives (good, tired, big) can be <em>more or less</em> — use <em>very, really, extremely, quite, a bit</em>. <strong>Extreme</strong> adjectives (amazing, excellent, exhausted, huge) already mean <em>very X</em> — use <em>absolutely, completely, totally, really</em>, but <strong>not</strong> <em>very</em> or <em>extremely</em>. <em>really</em> works with both.</p><table><thead><tr><th>Instead of…</th><th>Say (extreme adjective)</th><th>Intensifier that fits</th></tr></thead><tbody><tr><td>very tired</td><td>exhausted, shattered (UK, informal)</td><td>absolutely / completely exhausted</td></tr><tr><td>very important</td><td>crucial, essential, vital</td><td>absolutely crucial / essential</td></tr><tr><td>very bad</td><td>terrible, awful, unacceptable</td><td>absolutely terrible / completely unacceptable</td></tr><tr><td>very good</td><td>excellent, outstanding, brilliant</td><td>absolutely brilliant</td></tr><tr><td>very big</td><td>huge, enormous, massive</td><td>absolutely huge</td></tr><tr><td>very small</td><td>tiny</td><td>really tiny</td></tr><tr><td>very interesting</td><td>fascinating</td><td>absolutely fascinating</td></tr><tr><td>very surprised</td><td>astonished, amazed</td><td>completely astonished</td></tr><tr><td>very nice (person / thing)</td><td>lovely, great, kind / impressive, well designed</td><td>really lovely</td></tr></tbody></table><p>Also prefer precise words over <em>good/nice</em>: a <em>clean</em> codebase, a <em>clear</em> explanation, a <em>solid</em> PR, a <em>productive</em> meeting, a <em>strong</em> candidate.</p>",
      examples: [
        { en: "After 21 km I was absolutely exhausted.", note: "not: very exhausted" },
        { en: "Code review is crucial for quality.", note: "instead of: very important" },
        { en: "The demo was absolutely brilliant — the client loved it.", note: "not: very brilliant" },
        { en: "The difference in bundle size is tiny.", note: "instead of: very small" }
      ]
    }
  ],
  mistakes: [
    { wrong: "It was so a long day.", right: "It was such a long day. / The day was so long.", why: "Before a + noun use such: such a long day." },
    { wrong: "That's such good idea!", right: "That's such a good idea!", why: "Singular countable noun needs a after such." },
    { wrong: "The talk was too interesting.", right: "The talk was really interesting.", why: "too means 'more than acceptable' — it is negative, not a stronger very." },
    { wrong: "The explanation isn't enough clear.", right: "The explanation isn't clear enough.", why: "enough goes after an adjective." },
    { wrong: "We have too much bugs.", right: "We have too many bugs.", why: "bugs is plural countable → too many." },
    { wrong: "The results were very amazing.", right: "The results were absolutely amazing.", why: "amazing is extreme — use absolutely or really, not very." }
  ],
  exercises: [
    { type: "choice", q: "It was ___ boring meeting that I nearly fell asleep.", options: ["so", "such a", "so a", "a such"], answer: 1, explain: "A noun follows (meeting), so use such a." },
    { type: "choice", q: "We can't upload it — the file is ___ big to send by email.", options: ["very", "so", "too"], answer: 2, explain: "too + adjective + to-infinitive = so much that it's not possible." },
    { type: "choice", q: "The demo went perfectly — it was ___.", options: ["very brilliant", "absolutely brilliant", "extremely brilliant", "absolutely good"], answer: 1, explain: "brilliant is extreme → absolutely; good is gradable → not absolutely." },
    { type: "choice", q: "Our team isn't ___ to take on another project.", options: ["enough big", "big enough", "too big", "so big"], answer: 1, explain: "enough goes after an adjective: big enough." },
    { type: "choice", q: "There are ___ meetings in my calendar this week — I can't get any coding done.", options: ["too much", "very much", "too many", "so much"], answer: 2, explain: "meetings is plural countable → too many." },
    { type: "gap", q: "We had ___ good time at the team offsite that nobody wanted to leave.", answers: ["such a"], explain: "such a + adjective + singular noun (a good time)." },
    { type: "gap", q: "The incident was ___ serious that we had to wake up the CTO.", answers: ["so"], explain: "so + adjective (+ that)." },
    { type: "gap", q: "After the 21 km run I wasn't just tired — I was ___ (one word, = extremely tired).", answers: ["exhausted", "shattered", "knackered", "drained", "spent", "dead", "beat", "wrecked"], explain: "exhausted is the extreme form of tired — no need for very." },
    { type: "gap", q: "Good code review is ___ (one word, stronger than 'very important') for long-term quality.", answers: ["crucial", "essential", "vital", "critical", "key", "fundamental", "indispensable", "paramount"], explain: "crucial / essential / vital are stronger and more precise than very important." },
    { type: "fix", q: "The keynote was very excellent.", answers: ["The keynote was excellent.", "The keynote was absolutely excellent.", "The keynote was really excellent.", "The keynote was truly excellent."], explain: "excellent is extreme — drop very or use absolutely/really." },
    { type: "fix", q: "It was so a stressful release.", answers: ["It was such a stressful release.", "The release was so stressful."], explain: "Before a + adjective + noun, use such: such a stressful release." },
    { type: "fix", q: "Is this summary enough clear for the stakeholders?", answers: ["Is this summary clear enough for the stakeholders?"], explain: "enough comes after the adjective: clear enough." }
  ]
});
