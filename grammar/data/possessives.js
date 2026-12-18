GRAMMAR.add({
  id: "possessives",
  title: "Possessives: 's, of, whose",
  category: "nouns",
  level: "B1",
  summary: "user's vs users', 's vs of, a friend of mine, and the its/it's, whose/who's, their/they're traps.",
  polishTrap: "Polish shows possession with the genitive case for everything — \"dane użytkownika\", \"dane użytkowników\", \"koniec sprintu\" — and Polish spelling has no apostrophe at all. So learners forget the apostrophe (\"the users data\"), put it in the wrong place (\"the peoples' opinions\"), use it in plain plurals (\"two PR's\"), translate \"kolega ode mnie / jeden z moich kolegów\" as \"a friend of me\", and write \"it's\" for \"jego\" because the apostrophe 'looks possessive'.",
  rules: [
    {
      heading: "Where the apostrophe goes",
      body: "<table><thead><tr><th>Owner</th><th>Rule</th><th>Example</th></tr></thead><tbody><tr><td>singular noun</td><td>+ <strong>'s</strong></td><td>the user's data (one user), my manager's feedback</td></tr><tr><td>singular ending in -s</td><td>+ <strong>'s</strong> (or just ')</td><td>James's PR / James' PR</td></tr><tr><td>regular plural (-s)</td><td>+ <strong>'</strong> only</td><td>the users' data (many users), my colleagues' feedback</td></tr><tr><td>irregular plural</td><td>+ <strong>'s</strong></td><td>people's, children's, women's, men's</td></tr></tbody></table><p>Shared ownership: put 's on the last name only — <em>Anna and Tom's flat</em> (one flat). Separate ownership: on both — <em>Anna's and Tom's laptops</em>. A plain plural never has an apostrophe: <em>two PRs</em>, not <em>two PR's</em>.</p>",
      examples: [
        { en: "The user's session expired.", note: "one user" },
        { en: "All the users' sessions expired after the deploy.", note: "many users → s'" },
        { en: "People's expectations of AI are too high.", note: "not: peoples'" },
        { en: "I reviewed three PRs today.", note: "plural, no apostrophe" }
      ]
    },
    {
      heading: "'s or of?",
      body: "<p>Use <strong>'s</strong> mainly for <strong>people, animals, organisations, countries</strong> and <strong>time</strong>. Use <strong>of</strong> for <strong>things, parts and abstract ideas</strong>. With things, a compound noun is often the most natural option.</p><ul><li>People / organisations: <em>Kasia's idea, the company's revenue, Google's new model, Poland's economy</em></li><li>Time: <em>today's stand-up, yesterday's incident, next week's release, a week's holiday, two weeks' notice</em></li><li>Things / parts: <em>the end of the sprint, the top of the page, the title of the article, the cause of the bug</em></li><li>Compound noun: <em>the file name, the page header, the login form</em> (not <em>the file's name</em>)</li></ul>",
      examples: [
        { en: "Let's discuss it at the end of the sprint.", note: "not: the sprint's end" },
        { en: "Did you read today's summary?", note: "time → 's" },
        { en: "I'm taking a week's holiday in May.", note: "a week's = lasting a week" },
        { en: "The cause of the outage was a misconfigured CDN.", note: "abstract thing → of" }
      ]
    },
    {
      heading: "Possessive adjectives, pronouns and the double possessive",
      body: "<table><thead><tr><th>Before a noun</th><th>Alone (no noun)</th></tr></thead><tbody><tr><td>my</td><td>mine</td></tr><tr><td>your</td><td>yours</td></tr><tr><td>his / her</td><td>his / hers</td></tr><tr><td>its</td><td>—</td></tr><tr><td>our</td><td>ours</td></tr><tr><td>their</td><td>theirs</td></tr></tbody></table><p>Possessive pronouns <strong>never</strong> have an apostrophe: <em>yours, hers, ours, theirs</em>. For 'one of several', use the <strong>double possessive</strong>: <em>a friend of mine</em>, <em>a colleague of ours</em>, <em>a client of my manager's</em> — never <em>a friend of me</em>.</p>",
      examples: [
        { en: "Is this charger yours or hers?", note: "no apostrophes" },
        { en: "Kasia is a friend of mine from university.", note: "not: a friend of me" },
        { en: "That idea was theirs, not ours." }
      ]
    },
    {
      heading: "Sound-alike traps: its/it's, whose/who's, their/there/they're",
      body: "<table><thead><tr><th>Possessive</th><th>Contraction / other</th></tr></thead><tbody><tr><td><strong>its</strong> = belonging to it</td><td><strong>it's</strong> = it is / it has</td></tr><tr><td><strong>whose</strong> = belonging to whom</td><td><strong>who's</strong> = who is / who has</td></tr><tr><td><strong>their</strong> = belonging to them</td><td><strong>they're</strong> = they are; <strong>there</strong> = place / there is</td></tr><tr><td><strong>your</strong> = belonging to you</td><td><strong>you're</strong> = you are</td></tr></tbody></table><p>Test: if you can expand it to <em>it is / who is / they are / you are</em>, use the apostrophe. If not, no apostrophe.</p>",
      examples: [
        { en: "The component lost its state.", note: "its = belonging to it" },
        { en: "It's been a long sprint.", note: "it has been" },
        { en: "Whose branch is this?", note: "belonging to whom" },
        { en: "Who's on call this weekend?", note: "who is" },
        { en: "They're moving their stand-up to 10:00.", note: "they are + their" }
      ]
    }
  ],
  mistakes: [
    { wrong: "The users data is stored in Postgres.", right: "The users' data is stored in Postgres.", why: "Possession needs an apostrophe; many users → users'." },
    { wrong: "The peoples' opinions were mixed.", right: "People's opinions were mixed.", why: "people is already plural (irregular) → people's." },
    { wrong: "The hook returns it's value on the first render.", right: "The hook returns its value on the first render.", why: "its = belonging to it; it's = it is." },
    { wrong: "He's a friend of me.", right: "He's a friend of mine.", why: "Double possessive uses the possessive pronoun: of mine." },
    { wrong: "Who's laptop is this?", right: "Whose laptop is this?", why: "whose = belonging to whom; who's = who is." },
    { wrong: "We merged five PR's yesterday.", right: "We merged five PRs yesterday.", why: "A plain plural never takes an apostrophe." }
  ],
  exercises: [
    { type: "choice", q: "After the breach, all of our ___ passwords were reset.", options: ["users'", "user's", "users's", "users"], answer: 0, explain: "Many users (regular plural) → apostrophe after the s." },
    { type: "choice", q: "The library is popular, but ___ documentation is outdated.", options: ["its", "it's", "it is"], answer: 0, explain: "its = belonging to it; it's = it is." },
    { type: "choice", q: "Do you know ___ commit broke the build?", options: ["whose", "who's", "who", "whom"], answer: 0, explain: "whose = belonging to whom." },
    { type: "choice", q: "I'll send the notes after ___ stand-up.", options: ["today's", "todays", "the today's", "today"], answer: 0, explain: "Time expressions take 's, with no 'the'." },
    { type: "choice", q: "Kasia is ___ — we worked together at my first job.", options: ["a friend of mine", "a friend of me", "my a friend", "a mine friend"], answer: 0, explain: "Double possessive: a friend of mine." },
    { type: "gap", q: "The ___ (children) section of the library has a coding corner.", answers: ["children's"], explain: "Irregular plural → 's." },
    { type: "gap", q: "In my contract I have to give two ___ (week) notice.", answers: ["weeks'"], explain: "Plural time expression ending in -s → s'." },
    { type: "gap", q: "That's not my water bottle — I think it's ___ (she).", answers: ["hers"], explain: "Alone (no noun) → possessive pronoun hers, no apostrophe." },
    { type: "gap", q: "___ going to run the retro tomorrow?", answers: ["Who's", "Who is"], explain: "who's = who is." },
    { type: "fix", q: "The company announced it's quarterly results.", answers: ["The company announced its quarterly results."], explain: "Possessive its has no apostrophe." },
    { type: "fix", q: "The peoples' feedback on the new UI was positive.", answers: ["People's feedback on the new UI was positive.", "The people's feedback on the new UI was positive."], explain: "people is an irregular plural → people's." },
    { type: "fix", q: "Their going to deploy the hotfix tonight.", answers: ["They're going to deploy the hotfix tonight.", "They are going to deploy the hotfix tonight."], explain: "they're = they are; their = belonging to them." }
  ]
});
