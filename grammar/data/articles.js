GRAMMAR.add({
  id: "articles",
  title: "Articles: a/an, the, no article",
  category: "nouns",
  level: "B1",
  summary: "a/an = one of many, first mention; the = the specific one we both know; no article = things in general.",
  polishTrap: "Polish has no articles at all — \"Jestem programistą\", \"Kawa jest dobra\", \"Widziałem błąd w kodzie\" carry no a/an/the. Polish uses context, word order and words like \"ten\" / \"jakiś\" instead. So Polish speakers drop articles (\"I'm developer\", \"I found bug\") or, after being corrected, overuse \"the\" for general ideas (\"The life is hard\", \"The coffee is good for you\"). Every singular countable noun in English needs something in front of it: a/an, the, my, this, etc.",
  rules: [
    {
      heading: "The core decision",
      body: "<p>Ask two questions: <strong>Is the noun countable and singular?</strong> and <strong>Does the listener know exactly which one?</strong></p><table><thead><tr><th></th><th>Listener knows which one</th><th>New / one of many / in general</th></tr></thead><tbody><tr><td>Singular countable</td><td><strong>the</strong> bug</td><td><strong>a</strong> bug (never just <em>bug</em>)</td></tr><tr><td>Plural</td><td><strong>the</strong> bugs</td><td>bugs (no article)</td></tr><tr><td>Uncountable</td><td><strong>the</strong> feedback</td><td>feedback (no article)</td></tr></tbody></table><p>A singular countable noun <strong>can never stand alone</strong>: it needs <em>a/an, the, my, this, every…</em></p>",
      examples: [
        { en: "I found a bug. The bug only happens on Safari.", note: "first mention → a; second mention → the" },
        { en: "Bugs are inevitable.", note: "plural, in general → no article" },
        { en: "Thanks for the feedback on my PR.", note: "specific feedback → the" }
      ]
    },
    {
      heading: "a / an",
      body: "<p>Use <strong>a/an</strong> for:</p><ul><li><strong>first mention</strong> of something: <em>We had an incident last night.</em></li><li><strong>one of many</strong> / any one: <em>Can you recommend a good course?</em></li><li><strong>jobs and roles</strong> (very common Polish error): <em>I'm <strong>a</strong> developer. She works as <strong>an</strong> engineer.</em></li><li>describing: <em>It's a tricky problem. He's a great mentor.</em></li><li>rates and frequency: <em>three times a week, 50 złoty an hour</em></li></ul><p><strong>a or an depends on the first SOUND, not the letter:</strong></p><table><thead><tr><th>an (vowel sound)</th><th>a (consonant sound)</th></tr></thead><tbody><tr><td>an hour, an honest answer</td><td>a user, a UI change, a URL</td></tr><tr><td>an MVP (em-), an SQL query (es-), an API</td><td>a European client (you-), a one-off fix (wun-)</td></tr></tbody></table>",
      examples: [
        { en: "I'm a frontend developer.", note: "not: I'm frontend developer" },
        { en: "It took me an hour to find the cause.", note: "h is silent → an" },
        { en: "We're building an MVP for a university.", note: "MVP starts with 'em'; university starts with 'you'" },
        { en: "I run four times a week." }
      ]
    },
    {
      heading: "the",
      body: "<p>Use <strong>the</strong> when the listener knows <em>which one</em>:</p><ul><li><strong>already mentioned</strong> or clear from context: <em>Can you close <strong>the</strong> ticket?</em> (the one we're talking about)</li><li><strong>defined</strong> by what follows: <em>the PR that I opened yesterday, the CEO of our company</em></li><li><strong>unique</strong> things: <em>the internet, the sun, the government, the weather</em></li><li><strong>superlatives and ordinals</strong>: <em>the best, the fastest, the first, the last, the next sprint, the only option, the same</em></li><li><strong>some place names</strong>: plural or 'union' countries (<em>the UK, the US, the Netherlands, the Czech Republic</em>), rivers, seas, oceans, mountain ranges (<em>the Vistula, the Baltic, the Tatras</em>)</li><li><strong>musical instruments</strong> in general: <em>She plays the piano.</em></li></ul>",
      examples: [
        { en: "This is the cleanest component in the whole codebase.", note: "superlative" },
        { en: "Our client is based in the Netherlands, not in Germany." },
        { en: "Who's presenting at the next stand-up?" },
        { en: "I read it on the internet." }
      ]
    },
    {
      heading: "No article (zero article)",
      body: "<p>Use <strong>no article</strong> for:</p><ul><li><strong>plural or uncountable nouns in general</strong>: <em>Developers like coffee. Feedback is important. Life is short.</em></li><li>most <strong>countries, cities, continents, streets, companies</strong>: <em>Poland, Warsaw, Europe, Marszałkowska Street, Google</em></li><li><strong>languages, school subjects, sports</strong>: <em>I'm learning English. I play football.</em></li><li><strong>meals</strong>: <em>Let's have lunch. I skipped breakfast.</em> (but: <em>a quick lunch, the lunch we had</em>)</li><li><strong>fixed phrases</strong> with places/activities: <em>at work, at home, go to work, go home, in bed, go to bed, at school, at university, in hospital (BrE), by bus, by car, on foot</em></li><li><strong>days, months, years</strong>: <em>on Monday, in May, in 2026</em></li></ul>",
      examples: [
        { en: "AI tools are changing how we write code.", note: "plural, general → not 'The AI tools'" },
        { en: "I work at home on Fridays.", note: "not: at the home" },
        { en: "I have lunch at 1 pm.", note: "not: I have a lunch / the lunch" },
        { en: "I'm learning English with a tutor on Preply.", note: "language + company: no article" }
      ]
    },
    {
      heading: "General vs specific: most people vs most of the people",
      body: "<p>The same noun can be general (no article) or specific (<strong>the</strong>). Compare:</p><table><thead><tr><th>General</th><th>Specific</th></tr></thead><tbody><tr><td><em>Coffee</em> keeps me awake.</td><td><em>The coffee</em> in our office is terrible.</td></tr><tr><td><em>Stakeholders</em> want results.</td><td><em>The stakeholders</em> on this project want a demo.</td></tr><tr><td><strong>Most</strong> developers use Git.</td><td><strong>Most of the</strong> developers in my team use Vim.</td></tr></tbody></table><p><strong>most + noun</strong> = in general. <strong>most of the / my / these + noun</strong> = a specific group. Never <em>most of developers</em> and never <em>the most people</em> for 'the majority'. The same goes for <em>some of the, all of the, many of the, none of the</em>.</p>",
      examples: [
        { en: "Most people prefer remote work.", note: "not: The most people / Most of people" },
        { en: "Most of the tests in this repo are outdated." },
        { en: "Life in Poland has changed a lot.", note: "general → no article; 'the life in Poland' is wrong" }
      ]
    }
  ],
  mistakes: [
    { wrong: "I'm frontend developer.", right: "I'm a frontend developer.", why: "Jobs take a/an; a singular countable noun can't stand alone." },
    { wrong: "The life of a developer is stressful sometimes.", right: "Life as a developer is stressful sometimes.", why: "Abstract nouns in general take no article; 'the life of…' suggests one particular life." },
    { wrong: "Most of developers use AI tools.", right: "Most developers use AI tools.", why: "most + noun (general) or most of the + noun (specific group)." },
    { wrong: "I'm still at the work.", right: "I'm still at work.", why: "Fixed phrase: at work / at home / in bed — no article." },
    { wrong: "It was an useful session.", right: "It was a useful session.", why: "useful starts with a 'you' sound → a." },
    { wrong: "Our client is from USA.", right: "Our client is from the USA.", why: "Countries with States / Kingdom / Republic / plural names take the." }
  ],
  exercises: [
    { type: "choice", q: "I'm ___ frontend developer at a logistics company.", options: ["a", "an", "the", "no article"], answer: 0, explain: "Jobs take a/an; frontend starts with a consonant sound." },
    { type: "choice", q: "It took me almost ___ hour to fix the flaky test.", options: ["a", "an", "the", "no article"], answer: 1, explain: "The h in hour is silent, so it starts with a vowel sound → an." },
    { type: "choice", q: "In general, ___ developers hate unnecessary meetings.", options: ["the", "a", "no article", "some of"], answer: 2, explain: "Plural noun in a general statement → no article." },
    { type: "choice", q: "___ people in my team work remotely, but a few come to the office.", options: ["Most of", "Most of the", "The most", "The most of"], answer: 1, explain: "A specific group (in my team) → most of the + noun." },
    { type: "choice", q: "I live in ___ Poland, but my biggest client is in ___ United Kingdom.", options: ["no article / the", "the / the", "no article / no article", "the / no article"], answer: 0, explain: "Most countries take no article; the United Kingdom takes the." },
    { type: "gap", q: "This is ___ fastest build we've had all year.", answers: ["the"], explain: "Superlatives take the." },
    { type: "gap", q: "I usually have ___ lunch at my desk when we're close to a release. (write - for no article)", answers: ["-", "—", "", "no article", "zero", "x"], explain: "Meals in general take no article." },
    { type: "gap", q: "Can you recommend ___ good book about TypeScript?", answers: ["a"], explain: "Any one of many, not a specific book → a." },
    { type: "gap", q: "I go to ___ work by tram, so I listen to podcasts on the way. (write - for no article)", answers: ["-", "—", "", "no article", "zero", "x"], explain: "Fixed phrase: go to work — no article." },
    { type: "fix", q: "I work as frontend developer at a small agency in Kraków.", answers: ["I work as a frontend developer at a small agency in Kraków."], explain: "A job after 'as' needs a/an." },
    { type: "fix", q: "The coffee is essential for developers.", answers: ["Coffee is essential for developers."], explain: "Uncountable noun in a general statement → no article." },
    { type: "fix", q: "Most of developers in our company use AI tools every day.", answers: ["Most of the developers in our company use AI tools every day.", "Most developers in our company use AI tools every day."], explain: "most of the + noun for a specific group (or simply most + noun)." }
  ]
});
