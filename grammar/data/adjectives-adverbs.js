GRAMMAR.add({
  id: "adjectives-adverbs",
  title: "Adjectives vs adverbs (good/well, hard/hardly)",
  category: "modifiers",
  level: "B1",
  summary: "Adjectives describe nouns, adverbs describe actions — but linking verbs (feel, look, sound) take adjectives, and hard/hardly mean different things.",
  polishTrap: "Polish uses adverbs after linking verbs: \"czuję się źle\", \"wygląda dobrze\", \"brzmi świetnie\". Translated directly this gives \"I feel badly\", \"it looks well\", \"it sounds greatly\" — English uses adjectives there. Polish \"ciężko pracuję\" becomes \"I work hardly\" (= I almost don't work!), and \"ostatnio\" gets confused with \"late\" instead of \"lately\".",
  rules: [
    {
      heading: "Adjective or adverb?",
      body: "<p>An <strong>adjective</strong> describes a <strong>noun</strong>: <em>a quick fix, a careful review</em>. An <strong>adverb</strong> describes a <strong>verb</strong> (how something happens), an <strong>adjective</strong>, another <strong>adverb</strong> or a <strong>whole sentence</strong>: <em>fix it quickly, really slow, surprisingly well, fortunately, …</em></p>",
      examples: [
        { en: "She's a careful reviewer. She reviews code carefully.", note: "adjective + noun / verb + adverb" },
        { en: "The page is incredibly slow on mobile.", note: "adverb + adjective" },
        { en: "Fortunately, the rollback worked.", note: "adverb for the whole sentence" }
      ]
    },
    {
      heading: "Forming -ly adverbs",
      body: "<table><thead><tr><th>Adjective</th><th>Rule</th><th>Adverb</th></tr></thead><tbody><tr><td>quick, careful, clear</td><td>+ <strong>-ly</strong></td><td>quickly, carefully, clearly</td></tr><tr><td>easy, happy, lucky</td><td>-y → <strong>-ily</strong></td><td>easily, happily, luckily</td></tr><tr><td>simple, possible, terrible</td><td>-le → <strong>-ly</strong></td><td>simply, possibly, terribly</td></tr><tr><td>automatic, basic, dramatic</td><td>-ic → <strong>-ically</strong></td><td>automatically, basically (exception: public → publicly)</td></tr><tr><td>full, true, due</td><td>irregular spelling</td><td>fully, truly, duly</td></tr></tbody></table>",
      examples: [
        { en: "The tests run automatically on every push.", note: "not: automaticly" },
        { en: "I passed the exam easily.", note: "easy → easily" }
      ]
    },
    {
      heading: "Irregular adverbs and false friends",
      body: "<p><strong>good → well</strong>. These have the <strong>same form</strong> as the adjective: <strong>fast, hard, late, early, straight, daily, high, low</strong> (<em>work hard, arrive late, run fast</em>).</p><p>Some words also have an -ly form with a <strong>different meaning</strong>:</p><table><thead><tr><th>Word</th><th>Meaning</th><th>-ly form</th><th>Meaning</th></tr></thead><tbody><tr><td>hard</td><td>with effort</td><td>hardly</td><td>almost not</td></tr><tr><td>late</td><td>not on time</td><td>lately</td><td>recently</td></tr><tr><td>near</td><td>close</td><td>nearly</td><td>almost</td></tr><tr><td>high</td><td>to a high point</td><td>highly</td><td>very (highly recommended)</td></tr><tr><td>free</td><td>without paying</td><td>freely</td><td>without restriction</td></tr></tbody></table><p><strong>well</strong> can also be an adjective meaning <em>healthy</em>: <em>I'm not well today.</em></p>",
      examples: [
        { en: "I work hard, but I hardly have time to run.", note: "with effort / almost no time" },
        { en: "Have you been running much lately?", note: "lately = recently" },
        { en: "We nearly missed the release window.", note: "nearly = almost" },
        { en: "I'd highly recommend this course.", note: "highly = very much" }
      ]
    },
    {
      heading: "Linking verbs take adjectives",
      body: "<p>After <strong>be, feel, look, seem, sound, smell, taste, become, get, stay</strong>, use an <strong>adjective</strong> — it describes the subject, not the action.</p><ul><li><em>I feel <strong>bad</strong> about missing the deadline</em> (not <em>badly</em>)</li><li><em>The new design looks <strong>great</strong></em> (not <em>greatly</em>)</li><li><em>That sounds <strong>good</strong></em> (not <em>well</em>)</li></ul><p><strong>I feel good</strong> = I'm in a good mood / I feel fine. <strong>I feel well</strong> = I'm healthy (well as an adjective). When the verb is an action, use an adverb: <em>Look <strong>carefully</strong> at the diff.</em></p>",
      examples: [
        { en: "Your plan sounds great.", note: "Brzmi świetnie — but adjective in English" },
        { en: "I felt really bad about breaking the build.", note: "not: felt badly" },
        { en: "I didn't feel well, so I skipped the long run.", note: "well = healthy" },
        { en: "She looked carefully at the logs.", note: "look = action → adverb" }
      ]
    },
    {
      heading: "-ly adjectives and adverb position",
      body: "<p>Some words ending in -ly are <strong>adjectives</strong> with no adverb form: <strong>friendly, lovely, likely, lonely, silly, costly, timely, elderly</strong>. Use a phrase instead: <em>in a friendly way</em>.</p><p>Position: don't put an adverb <strong>between a verb and its object</strong>. <em>I like this library very much</em>, not <em>I like very much this library</em>. Frequency adverbs (<em>always, usually, often, never</em>) go before the main verb but after <em>be</em>: <em>I usually review PRs in the morning; I'm always late on Mondays.</em></p>",
      examples: [
        { en: "He answered in a friendly way.", note: "not: answered friendly / friendlily" },
        { en: "I speak English quite well.", note: "not: I speak quite well English" },
        { en: "We usually deploy on Tuesdays." }
      ]
    }
  ],
  mistakes: [
    { wrong: "She speaks English very good.", right: "She speaks English very well.", why: "Describing how she speaks (a verb) → adverb well." },
    { wrong: "I feel badly about missing your stand-up.", right: "I feel bad about missing your stand-up.", why: "feel is a linking verb → adjective." },
    { wrong: "I'm working hardly on the migration.", right: "I'm working hard on the migration.", why: "hard is already the adverb; hardly = almost not." },
    { wrong: "Have you talked to the client late?", right: "Have you talked to the client lately?", why: "lately = recently; late = not on time." },
    { wrong: "The new landing page looks greatly.", right: "The new landing page looks great.", why: "look (= seem) is a linking verb → adjective." },
    { wrong: "I like very much this design system.", right: "I like this design system very much.", why: "Don't put an adverb between the verb and its object." }
  ],
  exercises: [
    { type: "choice", q: "After the refactor, the app runs really ___ on older Android phones.", options: ["well", "good", "goodly"], answer: 0, explain: "Describing how it runs (a verb) → adverb well." },
    { type: "choice", q: "I ___ slept last night — the neighbours had a party.", options: ["hardly", "hard", "hardily"], answer: 0, explain: "hardly = almost not." },
    { type: "choice", q: "Your proposal sounds ___ — let's go with it.", options: ["great", "greatly", "greatful"], answer: 0, explain: "sound is a linking verb → adjective." },
    { type: "choice", q: "Have you spoken to the product owner ___? I haven't heard from her in weeks.", options: ["lately", "late", "latest", "lastly"], answer: 0, explain: "lately = recently." },
    { type: "choice", q: "I'd ___ recommend this course to any frontend developer.", options: ["highly", "high", "higher"], answer: 0, explain: "highly = very much (with recommend, praised, skilled)." },
    { type: "gap", q: "The tests run ___ (automatic) on every push to main.", answers: ["automatically"], explain: "-ic → -ically." },
    { type: "gap", q: "I felt really ___ (bad) about forgetting to review your PR.", answers: ["bad"], explain: "feel is a linking verb → adjective, not badly." },
    { type: "gap", q: "We ___ (near) missed the release window — we deployed at 16:58.", answers: ["nearly"], explain: "nearly = almost." },
    { type: "gap", q: "I passed my B2 exam ___ (easy), so now I'm aiming for C1.", answers: ["easily"], explain: "-y → -ily; describes how I passed." },
    { type: "fix", q: "She explains complex topics very good.", answers: ["She explains complex topics very well."], explain: "Describing a verb → adverb well." },
    { type: "fix", q: "I'm working very hardly on the migration.", answers: ["I'm working very hard on the migration.", "I am working very hard on the migration."], explain: "The adverb of hard is hard; hardly = almost not." },
    { type: "fix", q: "I like very much the new design system.", answers: ["I like the new design system very much.", "I really like the new design system."], explain: "Don't put very much between the verb and its object." }
  ]
});
