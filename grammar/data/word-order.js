GRAMMAR.add({
  id: "word-order",
  title: "Word order: SVO, adverbs, adjectives",
  category: "modifiers",
  level: "B1",
  summary: "English word order is fixed: Subject–Verb–Object, adverbs in set positions, adjectives in a set order.",
  polishTrap: "Polish marks who does what with case endings (Kot je mysz = Mysz je kot), so word order is free and is used for emphasis — \"Bardzo lubię ten framework\", \"Często chodzę na siłownię\". English has almost no endings, so word order carries the grammar: the subject must come before the verb, the object straight after it, and adverbs like very much, often or also have fixed slots. Translating Polish order word by word gives \"I like very much this framework\" or \"I go often to the gym\".",
  rules: [
    {
      heading: "Subject – Verb – Object, and nothing between the verb and its object",
      body: "<p>A normal English sentence is <strong>Subject + Verb + Object</strong>, then extra information (how, where, when). Word order shows who does what, so you can't move parts around for emphasis the way you can in Polish.</p><p>The most common B2 mistake: putting an adverb <strong>between the verb and its object</strong>. Keep the verb and the object together and move the adverb to the end (or use <em>really</em> before the verb).</p><table><thead><tr><th>Wrong (Polish order)</th><th>Right</th></tr></thead><tbody><tr><td>I like very much this framework.</td><td>I like this framework very much. / I really like this framework.</td></tr><tr><td>She speaks very well English.</td><td>She speaks English very well.</td></tr><tr><td>We tested carefully the new flow.</td><td>We tested the new flow carefully.</td></tr><tr><td>This bug I fixed yesterday.</td><td>I fixed this bug yesterday.</td></tr></tbody></table>",
      examples: [
        { en: "I really like the new design system.", note: "really goes before the verb" },
        { en: "I like the new design system a lot.", note: "a lot / very much go after the object" },
        { en: "Our tech lead explains complex ideas very clearly.", note: "not: explains very clearly complex ideas" }
      ]
    },
    {
      heading: "Adverbs of frequency: before the main verb, after be and auxiliaries",
      body: "<p><em>always, usually, often, sometimes, rarely, hardly ever, never, ever</em> go in the <strong>middle</strong> of the sentence:</p><ul><li><strong>before a main verb</strong>: I <em>usually</em> run before work.</li><li><strong>after the verb be</strong>: I'm <em>always</em> late for the Monday stand-up.</li><li><strong>after the first auxiliary/modal</strong> (have, will, can, should…): I have <em>never</em> seen such a clean codebase. You should <em>always</em> write tests.</li></ul><p><em>Sometimes, usually, often</em> can also start the sentence for emphasis (<em>Sometimes I skip the gym</em>). <em>Always</em> and <em>never</em> normally cannot — <em>Never I am late</em> is wrong.</p>",
      examples: [
        { en: "I usually run five times a week.", note: "before the main verb" },
        { en: "The pipeline is often slow on Mondays.", note: "after be" },
        { en: "I have never deployed on a Friday afternoon.", note: "after the auxiliary have" },
        { en: "Do you ever use Copilot for writing tests?", note: "ever after the subject in questions" }
      ]
    },
    {
      heading: "Manner – Place – Time, and where time expressions go",
      body: "<p>When you have several adverbials at the end of a sentence, the usual order is <strong>how → where → when</strong>.</p><table><thead><tr><th>Subject + verb (+ object)</th><th>Manner</th><th>Place</th><th>Time</th></tr></thead><tbody><tr><td>I worked</td><td>hard</td><td>at the office</td><td>yesterday.</td></tr><tr><td>We ran</td><td>slowly</td><td>in the park</td><td>this morning.</td></tr></tbody></table><p>Time expressions (<em>yesterday, last week, on Monday, every morning</em>) go at the <strong>end</strong> or at the <strong>start</strong> of the sentence — never between the verb and the object: <em>Yesterday I merged the PR</em> or <em>I merged the PR yesterday</em>, not <em>I merged yesterday the PR</em>.</p><p>With verbs of movement (go, come, arrive), place usually comes before manner: <em>I went to the gym by bike</em>.</p>",
      examples: [
        { en: "I worked hard at the office yesterday." },
        { en: "Last week we migrated the whole app to Next.js.", note: "time at the start for emphasis" },
        { en: "We migrated the whole app to Next.js last week.", note: "time at the end — the default" }
      ]
    },
    {
      heading: "also, only, even, still, already",
      body: "<p>These focus adverbs follow the same <strong>middle position</strong> as frequency adverbs: before the main verb, after <em>be</em> and after the first auxiliary.</p><table><thead><tr><th>Word</th><th>Example</th><th>Note</th></tr></thead><tbody><tr><td>also</td><td>I've <em>also</em> updated the docs. / She is <em>also</em> on the team.</td><td>not: I've updated also the docs</td></tr><tr><td>only</td><td>We <em>only</em> need one more approval.</td><td>can also go before the word it limits: <em>Only Anna</em> has access.</td></tr><tr><td>even</td><td>He <em>even</em> fixed the flaky tests.</td><td>goes right before the surprising part</td></tr><tr><td>still</td><td>The PR <em>still</em> hasn't been approved.</td><td>before a negative auxiliary: <em>still hasn't / still can't</em></td></tr><tr><td>already</td><td>We've <em>already</em> deployed the hotfix.</td><td>can also go at the end: <em>We've deployed it already.</em></td></tr></tbody></table>",
      examples: [
        { en: "I'm also working on the onboarding flow.", note: "after be" },
        { en: "I still can't reproduce the bug.", note: "still before can't" },
        { en: "Only two people have reviewed it so far." }
      ]
    },
    {
      heading: "Adjective order",
      body: "<p>When you use several adjectives before a noun, native speakers follow this order (it sounds wrong otherwise, even if they can't explain why):</p><table><thead><tr><th>Opinion</th><th>Size</th><th>Age</th><th>Shape</th><th>Colour</th><th>Origin</th><th>Material</th><th>Purpose</th><th>Noun</th></tr></thead><tbody><tr><td>nice</td><td></td><td>new</td><td></td><td>black</td><td></td><td>leather</td><td></td><td>bag</td></tr><tr><td>lovely</td><td></td><td></td><td></td><td>red</td><td></td><td></td><td>running</td><td>jacket</td></tr><tr><td></td><td>big</td><td>old</td><td>round</td><td></td><td>Italian</td><td>wooden</td><td>dining</td><td>table</td></tr></tbody></table><p>In practice you rarely use more than two or three. Opinion always comes first, purpose (what it's for) always comes right before the noun.</p>",
      examples: [
        { en: "a nice new black leather bag" },
        { en: "a comfortable old Polish apartment" },
        { en: "a beautiful small wooden desk" }
      ]
    }
  ],
  mistakes: [
    { wrong: "I like very much this framework.", right: "I like this framework very much. / I really like this framework.", why: "Never put an adverb between the verb and its object." },
    { wrong: "She speaks very well English.", right: "She speaks English very well.", why: "The object (English) comes straight after the verb; manner goes after it." },
    { wrong: "I go often to the gym.", right: "I often go to the gym.", why: "Frequency adverbs go before the main verb." },
    { wrong: "I am late always for stand-up.", right: "I am always late for stand-up.", why: "Frequency adverbs go right after be." },
    { wrong: "I've updated also the tests.", right: "I've also updated the tests.", why: "also goes after the auxiliary, before the main verb." },
    { wrong: "a black leather new bag", right: "a new black leather bag", why: "Order: age → colour → material." }
  ],
  exercises: [
    { type: "choice", q: "I ___ the new component library.", options: ["really like", "like very much", "very like"], answer: 0, explain: "really goes before the verb; very much must go after the object; 'very like' is impossible." },
    { type: "choice", q: "Which sentence is correct?", options: ["I have seen never such a clean codebase.", "I have never seen such a clean codebase.", "I have seen such a clean codebase never."], answer: 1, explain: "never goes after the auxiliary have, before the main verb." },
    { type: "choice", q: "Which sentence has the natural word order?", options: ["I worked at the office hard yesterday.", "I worked yesterday hard at the office.", "I worked hard at the office yesterday."], answer: 2, explain: "Order: manner (hard) → place (at the office) → time (yesterday)." },
    { type: "choice", q: "She bought a ___ jacket for her half marathon.", options: ["red lovely running", "lovely red running", "running lovely red"], answer: 1, explain: "Opinion (lovely) → colour (red) → purpose (running)." },
    { type: "choice", q: "It's been three days and the PR ___ approved.", options: ["hasn't still been", "hasn't been still", "still hasn't been"], answer: 2, explain: "still goes before a negative auxiliary: still hasn't." },
    { type: "gap", q: "I ___ (am / always) late for the Monday stand-up.", answers: ["am always"], explain: "Frequency adverbs go after the verb be." },
    { type: "gap", q: "I ___ (run / usually) five times a week.", answers: ["usually run"], explain: "Frequency adverbs go before the main verb." },
    { type: "gap", q: "My wife gave me a ___ (leather / brown / beautiful) wallet for Christmas.", answers: ["beautiful brown leather"], explain: "Opinion → colour → material." },
    { type: "gap", q: "Good news: we ___ (already / deployed / have) the hotfix.", answers: ["have already deployed"], explain: "already goes after the auxiliary have, before the main verb." },
    { type: "fix", q: "I like very much this new framework.", answers: ["I like this new framework very much.", "I really like this new framework.", "I like this new framework a lot."], explain: "Don't separate the verb from its object — very much goes at the end." },
    { type: "fix", q: "I go often to the gym in the evening.", answers: ["I often go to the gym in the evening.", "In the evening I often go to the gym.", "In the evening, I often go to the gym."], explain: "often goes before the main verb go." },
    { type: "fix", q: "Our tech lead speaks very well German.", answers: ["Our tech lead speaks German very well."], explain: "The object (German) comes straight after the verb; very well goes after it." }
  ]
});
