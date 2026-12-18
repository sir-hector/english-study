GRAMMAR.add({
  id: "plurals-irregular",
  title: "Plurals & irregular nouns (people, persons…)",
  category: "nouns",
  level: "B1",
  summary: "Spelling rules for plurals, irregular nouns, and the agreement traps: people are, the news is, the police are.",
  polishTrap: "Polish counts people with \"osoba/osoby\" (\"pięć osób\"), so learners say \"five persons\" — in English that is legal/notice language; normal English is \"five people\". Polish grammatical number also misleads: \"policja\" is singular (→ \"the police is\" ✗), \"wiadomości\" is plural (→ \"the news are\" ✗), and \"zespół/firma\" take a singular verb, so the British plural (\"the team are\") feels wrong.",
  rules: [
    {
      heading: "Regular plurals: spelling",
      body: "<table><thead><tr><th>Ending</th><th>Rule</th><th>Examples</th></tr></thead><tbody><tr><td>most nouns</td><td>+ <strong>-s</strong></td><td>bug → bugs, test → tests</td></tr><tr><td>-s, -ss, -sh, -ch, -x, -z</td><td>+ <strong>-es</strong></td><td>bus → buses, patch → patches, box → boxes, branch → branches</td></tr><tr><td>consonant + -y</td><td>-y → <strong>-ies</strong></td><td>story → stories, dependency → dependencies</td></tr><tr><td>vowel + -y</td><td>+ <strong>-s</strong></td><td>key → keys, day → days, survey → surveys</td></tr><tr><td>-f / -fe</td><td>often → <strong>-ves</strong></td><td>life → lives, half → halves, shelf → shelves (but: roofs, chiefs, beliefs, proofs)</td></tr><tr><td>-o</td><td>-s or -es</td><td>photos, videos, logos, demos — but heroes, potatoes, tomatoes</td></tr></tbody></table>",
      examples: [
        { en: "We updated three dependencies and fixed two patches.", note: "dependency → dependencies, patch → patches" },
        { en: "We split the backlog into two halves.", note: "half → halves" }
      ]
    },
    {
      heading: "Irregular plurals and same-form nouns",
      body: "<p>Some very common nouns change their vowel or take an old ending. Learn them as pairs.</p><table><thead><tr><th>Singular</th><th>Plural</th></tr></thead><tbody><tr><td>person</td><td><strong>people</strong></td></tr><tr><td>child</td><td><strong>children</strong></td></tr><tr><td>man / woman</td><td><strong>men / women</strong></td></tr><tr><td>foot / tooth</td><td><strong>feet / teeth</strong></td></tr><tr><td>mouse</td><td><strong>mice</strong> (for computer mice, <em>mouses</em> is also accepted)</td></tr><tr><td>sheep, fish, deer, aircraft, series, species</td><td>same form in the plural</td></tr></tbody></table><p>Words from Latin and Greek keep their own plurals: <strong>criterion → criteria</strong>, <strong>phenomenon → phenomena</strong>, <strong>analysis → analyses</strong>, <strong>crisis → crises</strong>, <strong>hypothesis → hypotheses</strong>, <strong>medium → media</strong>. <em>Criteria</em> and <em>phenomena</em> are plural — never \"a criteria\". <strong>Data</strong> is technically the plural of <em>datum</em>, but in tech and everyday English it is used as an uncountable noun with a singular verb (<em>the data is</em>); <em>the data are</em> appears in formal scientific writing.</p>",
      examples: [
        { en: "My feet hurt after the 20 km long run.", note: "not: foots" },
        { en: "There is one criterion we haven't met: performance. The other criteria are fine.", note: "criterion = 1, criteria = 2+" },
        { en: "I read two analyses of the outage.", note: "analysis → analyses" },
        { en: "Netflix released a new series. Both series are worth watching.", note: "same form" }
      ]
    },
    {
      heading: "people vs persons vs peoples",
      body: "<p><strong>People</strong> is the normal plural of <em>person</em> and it is <strong>plural</strong>: <em>people are, people were, people who…, many people, a lot of people</em>. Never <em>people is</em> or <em>much people</em>.</p><ul><li><strong>persons</strong> — only in legal, official or notice language: <em>Maximum 8 persons</em> (in a lift), <em>missing persons</em>, <em>any person or persons</em>. In normal speech and writing, use <em>people</em>.</li><li><strong>a people / peoples</strong> — a nation or ethnic group: <em>the peoples of Central Europe</em>, <em>indigenous peoples</em>.</li><li><strong>people's</strong> — possessive: <em>people's opinions</em> (not <em>peoples'</em>).</li></ul>",
      examples: [
        { en: "People are much more open to AI tools than they were two years ago.", note: "plural verb" },
        { en: "The people who joined the meetup were mostly frontend devs.", note: "who + were" },
        { en: "This lift is certified for 8 persons.", note: "official notice language" },
        { en: "The Slavic peoples share many words.", note: "peoples = nations" }
      ]
    },
    {
      heading: "Always plural vs plural-looking singular",
      body: "<p><strong>Always plural</strong> (plural verb; count them with <em>a pair of</em>): <em>trousers, jeans, shorts, glasses, scissors, headphones, pyjamas</em>. Also plural: <strong>clothes</strong>, <strong>police</strong> (<em>the police are</em>), <strong>cattle</strong>, <strong>thanks</strong>, <strong>earnings</strong>, <strong>savings</strong>. <strong>Staff</strong> usually takes a plural verb in British English (<em>the staff are</em>); for one person say <em>a member of staff / a staff member</em>.</p><p><strong>Look plural but are singular</strong>: <strong>news</strong> (<em>the news is</em>), <strong>mathematics / maths</strong>, <strong>physics</strong>, <strong>economics</strong>, <strong>athletics</strong>, <strong>the United States</strong>.</p>",
      examples: [
        { en: "My new headphones are great for focus.", note: "not: My new headphones is / a new headphones" },
        { en: "I need a new pair of running shorts.", note: "a pair of + always-plural noun" },
        { en: "The police are investigating the data leak.", note: "police = plural" },
        { en: "The news about the layoffs was a shock.", note: "news = singular" }
      ]
    },
    {
      heading: "Collective nouns: team, company, government",
      body: "<p>Nouns for groups — <em>team, company, government, management, family, board, staff</em> — can take a <strong>singular</strong> verb (the group as one unit) or, especially in <strong>British</strong> English, a <strong>plural</strong> verb (the members as individuals). American English almost always uses the singular. Both are correct — just be <strong>consistent</strong> within a sentence.</p>",
      examples: [
        { en: "The team is small but experienced.", note: "one unit — fine everywhere" },
        { en: "The team are arguing about the estimate again.", note: "individuals — British" },
        { en: "The government has announced new AI rules. It wants…", note: "singular verb + it" },
        { en: "Management have changed their minds.", note: "plural verb + their (British)" }
      ]
    }
  ],
  mistakes: [
    { wrong: "The people in my team is great.", right: "The people in my team are great.", why: "people is plural → are." },
    { wrong: "There were about forty persons at the meetup.", right: "There were about forty people at the meetup.", why: "persons is legal/notice language; normal English uses people." },
    { wrong: "The news are really bad today.", right: "The news is really bad today.", why: "news is uncountable and singular." },
    { wrong: "I bought a new headphones.", right: "I bought some new headphones. / I bought a new pair of headphones.", why: "headphones is always plural — no 'a'; use 'a pair of'." },
    { wrong: "This criteria is too vague.", right: "This criterion is too vague. / These criteria are too vague.", why: "criteria is the plural of criterion." },
    { wrong: "The police is looking into the hack.", right: "The police are looking into the hack.", why: "police always takes a plural verb." }
  ],
  exercises: [
    { type: "choice", q: "Most ___ in my team prefer async updates to daily calls.", options: ["people", "persons", "peoples", "person"], answer: 0, explain: "people is the normal plural of person; persons is for legal notices, peoples = nations." },
    { type: "choice", q: "The news about the reorganisation ___ everyone by surprise.", options: ["took", "have taken", "were taking"], answer: 0, explain: "news is singular, so a plural verb (have/were) is wrong; took works for any subject." },
    { type: "choice", q: "My new headphones ___ really good noise cancelling.", options: ["have", "has", "is having"], answer: 0, explain: "headphones is always plural → have." },
    { type: "choice", q: "These acceptance ___ are too vague — we need something measurable.", options: ["criteria", "criterias", "criterion", "criterions"], answer: 0, explain: "criterion → criteria (plural); 'criterias' doesn't exist." },
    { type: "choice", q: "The police ___ investigating the phishing campaign.", options: ["are", "is", "has"], answer: 0, explain: "police is always plural → are." },
    { type: "gap", q: "The audit found three ___ (dependency) with known vulnerabilities.", answers: ["dependencies"], explain: "consonant + y → -ies." },
    { type: "gap", q: "After the 18 km run my ___ (foot) were killing me.", answers: ["feet"], explain: "foot → feet (irregular)." },
    { type: "gap", q: "My sister's ___ (child) love building things with AI tools.", answers: ["children"], explain: "child → children (irregular)." },
    { type: "gap", q: "We compared two ___ (analysis) of the outage before the post-mortem.", answers: ["analyses"], explain: "analysis → analyses (Greek plural: -is → -es)." },
    { type: "fix", q: "There were about fifty persons at the conference talk.", answers: ["There were about fifty people at the conference talk."], explain: "Use people in normal English; persons is for legal/official notices." },
    { type: "fix", q: "Mathematics are not my strong point.", answers: ["Mathematics is not my strong point.", "Mathematics isn't my strong point."], explain: "mathematics looks plural but is singular → is." },
    { type: "fix", q: "The people who joined the call was from the London office.", answers: ["The people who joined the call were from the London office."], explain: "people is plural → were." }
  ]
});
