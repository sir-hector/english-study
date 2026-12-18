GRAMMAR.add({
  id: "comparatives",
  title: "Comparatives & superlatives",
  category: "modifiers",
  level: "B1",
  summary: "-er/-est vs more/most, irregular forms, than/as…as, much faster (not very faster), fewer vs less, the more…the better.",
  polishTrap: "Polish \"dużo szybszy\" and \"bardzo dobry\" lead to \"very faster\"; mixing \"szybszy\" with \"bardziej\" gives \"more faster\". \"Mniej\" covers both uncountable and countable, so learners say \"less bugs\". \"Im więcej, tym lepiej\" has no article, so \"the\" disappears: \"More you practise, better you get\". Superlatives lose \"the\" too (\"it's best solution\") because Polish has no articles, and \"niż\" is often misspelt as \"then\".",
  rules: [
    {
      heading: "-er/-est or more/most?",
      body: "<table><thead><tr><th>Adjective</th><th>Comparative</th><th>Superlative</th></tr></thead><tbody><tr><td>one syllable: fast, cheap, nice</td><td>faster, cheaper, nicer</td><td>the fastest, the cheapest, the nicest</td></tr><tr><td>one syllable, consonant-vowel-consonant: big, hot, slim</td><td>bigger, hotter, slimmer</td><td>the biggest, the hottest</td></tr><tr><td>two syllables ending in -y: easy, busy, happy</td><td>easier, busier, happier</td><td>the easiest, the busiest</td></tr><tr><td>most other two-syllable and all longer adjectives: modern, useful, reliable, expensive</td><td>more modern, more reliable</td><td>the most modern, the most reliable</td></tr><tr><td>some two-syllable words: clever, narrow, quiet, simple</td><td>both: simpler / more simple</td><td>the simplest / the most simple</td></tr></tbody></table><p>Adverbs ending in -ly use <strong>more/most</strong>: <em>more quickly, more carefully</em>. Same-form adverbs take -er: <em>faster, harder, earlier</em>.</p>",
      examples: [
        { en: "The new laptop is much faster and lighter.", note: "one syllable → -er" },
        { en: "Small PRs are easier to review.", note: "-y → -ier" },
        { en: "The new API is more reliable than the old one.", note: "three syllables → more" }
      ]
    },
    {
      heading: "Irregular forms",
      body: "<table><thead><tr><th>Base</th><th>Comparative</th><th>Superlative</th></tr></thead><tbody><tr><td>good / well</td><td>better</td><td>the best</td></tr><tr><td>bad / badly</td><td>worse</td><td>the worst</td></tr><tr><td>far</td><td>farther / further</td><td>the farthest / the furthest</td></tr><tr><td>little (amount)</td><td>less</td><td>the least</td></tr><tr><td>much / many</td><td>more</td><td>the most</td></tr></tbody></table><p><strong>further</strong> also means <em>additional / more</em>: <em>further questions, without further delay</em> — <em>farther</em> can't be used like that.</p>",
      examples: [
        { en: "The demo went better than I expected.", note: "not: more good / gooder" },
        { en: "This is the worst outage we've had this year.", note: "bad → worst" },
        { en: "Let me know if you have any further questions.", note: "further = additional" }
      ]
    },
    {
      heading: "than, as … as, not as … as",
      body: "<ul><li>Comparative + <strong>than</strong>: <em>faster than Webpack</em>. Don't confuse with <strong>then</strong> (= next, after that).</li><li>Equality: <strong>as + adjective + as</strong>: <em>as fast as</em>. Multiples: <em>twice as fast as, three times as expensive as</em>.</li><li>Negative: <strong>not as … as</strong> (also <em>not so … as</em>): <em>The new UI isn't as intuitive as the old one.</em></li><li>After <em>than / as</em>, informal English uses object pronouns (<em>than me</em>); formal English prefers <em>than I am / than I do</em>.</li><li><strong>the same as</strong>, <strong>different from</strong> (not <em>the same like</em>, <em>different than</em> is American).</li></ul>",
      examples: [
        { en: "Vite is much faster than Webpack.", note: "than, not then" },
        { en: "The new pipeline is twice as fast as the old one.", note: "multiple + as … as" },
        { en: "My 10K pace isn't as good as it was last year.", note: "not as … as" },
        { en: "She's more experienced than me. / than I am.", note: "informal / formal" }
      ]
    },
    {
      heading: "Superlatives",
      body: "<p>Superlatives need <strong>the</strong> (or a possessive): <em>the best, our biggest client</em>. After a superlative use <strong>in</strong> + a place or group (<em>the best team <strong>in</strong> the company</em>) and <strong>of</strong> + a period or a list (<em>the busiest week <strong>of</strong> the year, the cheapest <strong>of</strong> the three options</em>). Typical patterns: <em>the best … I've ever …</em>, <em>one of the + superlative + plural noun</em>.</p>",
      examples: [
        { en: "It's the best talk I've ever seen at a conference.", note: "superlative + present perfect + ever" },
        { en: "She's the most experienced developer in our team.", note: "in + group" },
        { en: "It's one of the most common mistakes in React.", note: "one of the + plural" }
      ]
    },
    {
      heading: "much faster, fewer vs less, the more … the better",
      body: "<p><strong>Modify</strong> a comparative with <strong>much, far, a lot, significantly, even</strong> (big difference) or <strong>a bit, a little, slightly</strong> (small difference) — <strong>never very</strong>: <em>much faster</em>, not <em>very faster</em>. Never double: <em>more faster</em> ✗.</p><p><strong>fewer</strong> + plural countable nouns (<em>fewer bugs, fewer meetings</em>); <strong>less</strong> + uncountable nouns (<em>less time, less code</em>).</p><p><strong>The + comparative …, the + comparative</strong> = one thing changes with another: <em>The more you practise, the better you get.</em> Repetition shows gradual change: <em>better and better, more and more popular</em>.</p>",
      examples: [
        { en: "The build is significantly faster after the upgrade.", note: "not: very faster / more faster" },
        { en: "We had fewer incidents and spent less time firefighting.", note: "fewer + plural, less + uncountable" },
        { en: "The earlier we test, the cheaper the fixes.", note: "the …, the …" },
        { en: "AI tools are getting better and better." }
      ]
    }
  ],
  mistakes: [
    { wrong: "The new build is more faster.", right: "The new build is faster.", why: "Don't double: fast → faster, without more." },
    { wrong: "This solution is very better.", right: "This solution is much better.", why: "Comparatives take much/far/a lot, not very." },
    { wrong: "Vite is faster then Webpack.", right: "Vite is faster than Webpack.", why: "Comparisons use than; then = next." },
    { wrong: "We have less bugs this sprint.", right: "We have fewer bugs this sprint.", why: "Plural countable noun → fewer." },
    { wrong: "It's the most easy way to do it.", right: "It's the easiest way to do it.", why: "Two syllables ending in -y → -iest." },
    { wrong: "More you practise, better you speak.", right: "The more you practise, the better you speak.", why: "The double comparative needs 'the' in both parts." }
  ],
  exercises: [
    { type: "choice", q: "After the upgrade, the new bundler is ___ than the old one.", options: ["much faster", "more faster", "very faster", "most faster"], answer: 0, explain: "Modify comparatives with much; never very or more + -er." },
    { type: "choice", q: "This is ___ PR I've ever reviewed — over 3,000 lines.", options: ["the biggest", "the most big", "biggest", "the bigger"], answer: 0, explain: "One-syllable superlative: the + -est (double the g)." },
    { type: "choice", q: "We had ___ incidents this quarter than last quarter.", options: ["fewer", "less", "littler"], answer: 0, explain: "incidents is a plural countable noun → fewer." },
    { type: "choice", q: "The ___ we automate, the fewer mistakes we make.", options: ["more", "most", "much", "many"], answer: 0, explain: "The + comparative …, the + comparative." },
    { type: "choice", q: "The client demo went ___ than I expected.", options: ["better", "more good", "best", "gooder"], answer: 0, explain: "good → better (irregular)." },
    { type: "gap", q: "Small PRs are much ___ (easy) to review than big ones.", answers: ["easier"], explain: "Two syllables ending in -y → -ier." },
    { type: "gap", q: "Writing the tests first made our code much ___ (reliable).", answers: ["more reliable"], explain: "Long adjective → more + adjective." },
    { type: "gap", q: "This is the ___ (bad) outage we've had this year.", answers: ["worst"], explain: "bad → worse → the worst." },
    { type: "gap", q: "Our new CI pipeline is twice ___ fast as the old one.", answers: ["as"], explain: "Multiples use twice as … as." },
    { type: "fix", q: "Vite is faster then Webpack.", answers: ["Vite is faster than Webpack."], explain: "Comparisons use than, not then." },
    { type: "fix", q: "We had less bugs in this release than in the last one.", answers: ["We had fewer bugs in this release than in the last one."], explain: "bugs is plural countable → fewer." },
    { type: "fix", q: "More you practise speaking, more fluent you become.", answers: ["The more you practise speaking, the more fluent you become.", "The more you practice speaking, the more fluent you become."], explain: "The double comparative needs 'the' in both parts." }
  ]
});
