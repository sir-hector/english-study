GRAMMAR.add({
  id: "quantifiers",
  title: "Quantifiers: much, many, a lot of, few, little",
  category: "nouns",
  level: "B1",
  summary: "many/few + countable, much/little + uncountable; a few/a little = some (positive), few/little = not enough (negative).",
  polishTrap: "Polish \"dużo\" and \"mało\" work with every noun (\"dużo ludzi\", \"dużo czasu\"), so Polish speakers mix up much/many and few/little, or fall back on \"a lot of\" for everything. The difference between \"a few\" (kilka — positive) and \"few\" (niewiele — negative) has no grammar equivalent in Polish, so the \"a\" gets dropped or added randomly — and that changes the meaning. Polish double negation (\"nikt nic nie zrobił\") also leads to \"I don't have no time\" and \"None of them didn't reply\".",
  rules: [
    {
      heading: "Countable vs uncountable quantifiers",
      body: "<table><thead><tr><th>+ plural countable</th><th>+ uncountable</th><th>+ both</th></tr></thead><tbody><tr><td><strong>many</strong> bugs</td><td><strong>much</strong> time</td><td><strong>a lot of / lots of</strong> bugs / time</td></tr><tr><td><strong>(a) few</strong> users</td><td><strong>(a) little</strong> feedback</td><td><strong>plenty of</strong> options / time</td></tr><tr><td><strong>several</strong> PRs</td><td><strong>a great deal of</strong> effort (formal)</td><td><strong>some / any / no / enough / more / most / all</strong></td></tr><tr><td><strong>a number of</strong> issues</td><td><strong>an amount of</strong> data</td><td></td></tr><tr><td><strong>fewer</strong> meetings</td><td><strong>less</strong> stress</td><td></td></tr></tbody></table><p><strong>much / many</strong> are most natural in <strong>questions and negatives</strong> (<em>How much time do we have? We don't have many users yet.</em>). In positive sentences, <em>a lot of</em> sounds more natural in speech, except after <em>too / so / as</em> (<em>too many meetings</em>) and in formal writing (<em>Many companies have adopted AI.</em>).</p>",
      examples: [
        { en: "How many tickets are left in the sprint?" },
        { en: "We don't have much time before the release." },
        { en: "There are too many meetings in my calendar.", note: "too many — natural in positive sentences" },
        { en: "We spent a significant amount of time on the migration.", note: "amount + uncountable" }
      ]
    },
    {
      heading: "a few / few, a little / little",
      body: "<p>The article changes the meaning:</p><table><thead><tr><th></th><th>Positive: some, enough</th><th>Negative: not many / not much, not enough</th></tr></thead><tbody><tr><td>Countable</td><td><strong>a few</strong> = kilka</td><td><strong>few</strong> = niewiele</td></tr><tr><td>Uncountable</td><td><strong>a little</strong> = trochę</td><td><strong>little</strong> = niewiele, mało</td></tr></tbody></table><p><em>Few</em> and <em>little</em> alone sound formal; in speech people often say <em>not many / not much / very few / very little</em>. <strong>quite a few</strong> = quite a lot (!).</p>",
      examples: [
        { en: "I've got a few questions about the spec.", note: "some questions — neutral" },
        { en: "Few people read the documentation.", note: "almost nobody — negative" },
        { en: "Can you give me a little more time?" },
        { en: "There's little evidence that the change helped.", note: "hardly any evidence" },
        { en: "Quite a few users reported the bug.", note: "= a fairly large number" }
      ]
    },
    {
      heading: "some / any / no / none, enough",
      body: "<ul><li><strong>some</strong>: positive sentences, and <strong>offers and requests</strong> where you expect 'yes': <em>Would you like some coffee? Can I have some feedback?</em></li><li><strong>any</strong>: negatives and most questions: <em>Are there any blockers? I don't have any questions.</em> Also 'it doesn't matter which': <em>Pick any ticket.</em></li><li><strong>no</strong> + noun = not any (with a positive verb): <em>There are no blockers.</em> Don't double it: <em>I don't have <strong>no</strong> time</em> is wrong.</li><li><strong>none</strong> stands alone or with <em>of</em>: <em>None of the tests failed. – How many bugs? – None.</em></li><li><strong>enough</strong> goes <em>before</em> a noun but <em>after</em> an adjective: <em>enough time</em>, <em>fast enough</em>.</li></ul>",
      examples: [
        { en: "Would you like some help with the deployment?", note: "offer → some" },
        { en: "Are there any questions before we wrap up?" },
        { en: "None of the stakeholders replied.", note: "not: None of them didn't reply" },
        { en: "Is the build fast enough, or do we need more runners?" }
      ]
    },
    {
      heading: "each / every, all / both / either / neither",
      body: "<ul><li><strong>every</strong> + singular noun = all of them as a group: <em>Every PR needs two approvals.</em> <strong>each</strong> = one by one, also for two: <em>Each of the two teams presented.</em> Both take a <strong>singular verb</strong>.</li><li><strong>all</strong> + plural/uncountable: <em>All tests passed. All of the data is backed up.</em></li><li>For <strong>two</strong> things: <strong>both</strong> (+ plural verb), <strong>either</strong> (one or the other), <strong>neither</strong> (not one and not the other). <em>Either / neither</em> + singular noun: <em>Either option works. Neither solution is ideal.</em></li><li>With <em>of</em>: <em>each of / all of / both of / either of / neither of</em> + <strong>the / my / these</strong> + noun or a pronoun: <em>both of them, neither of the options</em>.</li></ul>",
      examples: [
        { en: "Every developer on the team has access to production logs." },
        { en: "Both approaches have trade-offs." },
        { en: "Neither of the candidates had used Next.js before." },
        { en: "You can use either library — they're both fine." }
      ]
    },
    {
      heading: "Beyond \"a lot of\" and \"very\": more precise quantifiers",
      body: "<p>To sound more C1, replace <em>a lot of</em> with a word that shows the exact size or tone:</p><table><thead><tr><th>Meaning</th><th>Instead of 'a lot of' / 'a few'</th></tr></thead><tbody><tr><td>more than enough</td><td><strong>plenty of</strong> time / options</td></tr><tr><td>large, important (formal)</td><td><strong>a significant number of</strong> users, <strong>a substantial amount of</strong> work, <strong>a great deal of</strong> effort</td></tr><tr><td>a large number (neutral)</td><td><strong>a number of</strong> issues (+ plural verb), <strong>numerous</strong> complaints, <strong>countless</strong> hours</td></tr><tr><td>small group</td><td><strong>a handful of</strong> bugs, <strong>a couple of</strong> comments, <strong>hardly any</strong> tests</td></tr></tbody></table><p><strong>a number of</strong> + plural noun + <strong>plural verb</strong> (<em>A number of users <strong>have</strong> complained</em>). <strong>the number of</strong> + plural noun + <strong>singular verb</strong> (<em>The number of errors <strong>has</strong> dropped</em>).</p>",
      examples: [
        { en: "We still have plenty of time before the deadline." },
        { en: "A handful of users are still on the old version." },
        { en: "The number of 500 errors has dropped since the fix.", note: "the number of → singular verb" }
      ]
    }
  ],
  mistakes: [
    { wrong: "How much users do we have?", right: "How many users do we have?", why: "users is countable → many." },
    { wrong: "I have few time today, sorry.", right: "I have little time today, sorry.", why: "time (uncountable) → little; or more naturally: I don't have much time." },
    { wrong: "I don't have no questions.", right: "I don't have any questions.", why: "No double negatives: don't + any, or 'I have no questions'." },
    { wrong: "Every developers need a code review.", right: "Every developer needs a code review.", why: "every + singular noun + singular verb." },
    { wrong: "There are less bugs in this release.", right: "There are fewer bugs in this release.", why: "fewer + countable, less + uncountable (in careful English)." },
    { wrong: "A number of issues has been reported.", right: "A number of issues have been reported.", why: "a number of + plural verb; the number of + singular verb." }
  ],
  exercises: [
    { type: "fix", q: "I don't have no time for a call today.", answers: ["I don't have any time for a call today.", "I do not have any time for a call today.", "I have no time for a call today.", "I don't have time for a call today.", "I do not have time for a call today.", "I don't have much time for a call today.", "I do not have much time for a call today."], explain: "No double negatives: don't + any, or have + no." },
    { type: "choice", q: "Don't worry, I've still got ___ ideas for the workshop.", options: ["few", "little", "a few", "a little"], answer: 2, explain: "Countable + positive meaning (some) → a few." },
    { type: "choice", q: "Sadly, ___ people came to the meetup, so we cancelled the second talk.", options: ["a few", "few", "a little", "little"], answer: 1, explain: "Countable + negative meaning (not enough) → few." },
    { type: "choice", q: "___ of the two proposals was accepted, so we're starting over.", options: ["Neither", "Both", "Each", "Either"], answer: 0, explain: "Two things, negative meaning, singular verb → neither." },
    { type: "choice", q: "Would you like ___ help with the release notes?", options: ["many", "some", "a few", "few"], answer: 1, explain: "help is uncountable, and offers normally use some." },
    { type: "choice", q: "The ___ of failed deployments has fallen since we added smoke tests.", options: ["amount", "number", "deal", "plenty"], answer: 1, explain: "Countable noun (deployments) → the number of." },
    { type: "gap", q: "Are there ___ blockers before we start the sprint?", answers: ["any"], explain: "Neutral question → any." },
    { type: "gap", q: "I have very ___ free time before the half marathon — I'm training every day. (one word)", answers: ["little"], explain: "Uncountable + negative meaning → (very) little." },
    { type: "gap", q: "Relax — we have ___ of time; the demo isn't until Friday. (one word)", answers: ["plenty", "lots"], explain: "plenty of = more than enough." },
    { type: "gap", q: "___ of the tests failed, so the pipeline went green. (one word)", answers: ["None"], explain: "none of + the + noun = not one of them." },
    { type: "fix", q: "There are too much meetings in my calendar this week.", answers: ["There are too many meetings in my calendar this week."], explain: "meetings is countable → too many." },
    { type: "fix", q: "Every stakeholders have to sign off on the design.", answers: ["Every stakeholder has to sign off on the design.", "All stakeholders have to sign off on the design.", "All the stakeholders have to sign off on the design.", "All of the stakeholders have to sign off on the design.", "Each stakeholder has to sign off on the design."], explain: "every + singular noun + singular verb (or all + plural)." }
  ]
});
