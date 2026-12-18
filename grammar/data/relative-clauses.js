GRAMMAR.add({
  id: "relative-clauses",
  title: "Relative clauses (who, which, that, whose)",
  category: "sentences",
  level: "B1",
  summary: "Add information about a noun with who/which/that/whose/where — with or without commas, and never with an extra pronoun.",
  polishTrap: "Polish uses one flexible word, \"który\", with case endings (którego, któremu, którym) and always puts a comma before it. So Polish speakers put commas everywhere (\"The PR, that I reviewed, …\"), use \"that\" after a comma, can't drop the pronoun, and add a second pronoun the way Polish sometimes repeats it (\"the PR that I reviewed it\"). \"Whose\" also gets replaced by \"which's\" or \"who's\", because \"którego\" covers both meanings.",
  rules: [
    {
      heading: "Which pronoun?",
      body: "<table><thead><tr><th>Pronoun</th><th>Use for</th><th>Example</th></tr></thead><tbody><tr><td><strong>who</strong></td><td>people</td><td>the developer <em>who</em> wrote it</td></tr><tr><td><strong>which</strong></td><td>things, animals, ideas</td><td>the bug <em>which</em> crashed the app</td></tr><tr><td><strong>that</strong></td><td>people or things — <strong>defining clauses only</strong></td><td>the library <em>that</em> we use</td></tr><tr><td><strong>whose</strong></td><td>possession (= his/her/its/their)</td><td>the user <em>whose</em> account was locked</td></tr><tr><td><strong>where</strong></td><td>places (= in/at which)</td><td>the office <em>where</em> I work</td></tr><tr><td><strong>when</strong></td><td>times</td><td>the day <em>when</em> we launched</td></tr></tbody></table><p><em>Whose</em> works for things too: <em>a component whose props keep changing</em>. Don't confuse it with <em>who's</em> (= who is / who has).</p>",
      examples: [
        { en: "The engineer who was on call fixed it in ten minutes." },
        { en: "That's the service whose logs we couldn't find.", note: "not: which's logs / who's logs" },
        { en: "Kraków is the city where I did my first frontend job." }
      ]
    },
    {
      heading: "Defining vs non-defining clauses",
      body: "<p>A <strong>defining</strong> clause tells you <em>which one</em> — without it the sentence is incomplete or means something else. <strong>No commas.</strong> <em>That</em> is common here (especially for things).</p><p>A <strong>non-defining</strong> clause adds extra information about something already identified. <strong>Commas</strong> around it, and <strong>never <em>that</em></strong> — only <em>who / which / whose / where / when</em>.</p><table><thead><tr><th>Defining</th><th>Non-defining</th></tr></thead><tbody><tr><td>The developers <strong>who</strong> use Vim are faster. <em>(only those)</em></td><td>The developers, <strong>who</strong> use Vim, are faster. <em>(all of them use Vim)</em></td></tr><tr><td>The test <strong>that</strong> failed is flaky.</td><td>Our test suite, <strong>which</strong> takes 20 minutes, needs work.</td></tr></tbody></table><p>Names and unique things (<em>my manager, Next.js, Warsaw</em>) are already identified, so the clause after them is non-defining.</p>",
      examples: [
        { en: "My manager, who joined last month, wants weekly demos.", note: "not: , that joined" },
        { en: "React, which Meta maintains, is still our main framework." },
        { en: "The ticket that I picked up yesterday is blocked.", note: "defining → no commas" }
      ]
    },
    {
      heading: "Dropping the pronoun (object clauses)",
      body: "<p>In defining clauses you can <strong>leave out who/which/that when it is the object</strong> — i.e. when another subject follows it. This is very common in speech.</p><ul><li>the PR <strong>(that)</strong> I reviewed — <em>I</em> is the subject → you can drop <em>that</em></li><li>the PR <strong>that</strong> broke the build — <em>that</em> is the subject → you must keep it</li></ul><p>And never add a second pronoun: the relative pronoun <em>already is</em> the object. <em>the PR that I reviewed it</em> is wrong.</p><p>You can't drop the pronoun in non-defining clauses.</p>",
      examples: [
        { en: "The feedback I got from my Preply tutor was really useful.", note: "= the feedback that I got" },
        { en: "Is this the article you mentioned?" },
        { en: "The person who called you is the new PM.", note: "who is the subject → must stay" }
      ]
    },
    {
      heading: "Prepositions in relative clauses",
      body: "<p>In everyday English the preposition goes at the <strong>end</strong> of the clause, and the pronoun is usually dropped. In formal English it goes before <em>which</em> / <em>whom</em> — never before <em>that</em> or <em>who</em>.</p><table><thead><tr><th>Informal (most common)</th><th>Formal</th></tr></thead><tbody><tr><td>the team I work <strong>with</strong></td><td>the team <strong>with whom</strong> I work</td></tr><tr><td>the tool (that) we rely <strong>on</strong></td><td>the tool <strong>on which</strong> we rely</td></tr><tr><td>the office I work <strong>in</strong> / the office <strong>where</strong> I work</td><td>the office <strong>in which</strong> I work</td></tr></tbody></table>",
      examples: [
        { en: "That's the API we're waiting for.", note: "not: for that we're waiting" },
        { en: "The stakeholders to whom the report was sent did not reply.", note: "formal, written" }
      ]
    },
    {
      heading: "\"which\" referring to a whole clause",
      body: "<p>After a comma, <strong>which</strong> can refer to the <strong>whole previous idea</strong>, not just one noun. This is extremely useful for describing consequences. Only <em>which</em> works here — not <em>what</em> and not <em>that</em>.</p>",
      examples: [
        { en: "The cache wasn't invalidated, which caused the outage.", note: "not: what caused / that caused" },
        { en: "She fixed it before the demo, which was a huge relief." },
        { en: "I ran 18 km on Sunday, which is my longest run so far." }
      ]
    }
  ],
  mistakes: [
    { wrong: "This is the PR that I reviewed it yesterday.", right: "This is the PR (that) I reviewed yesterday.", why: "The relative pronoun is already the object — no extra 'it'." },
    { wrong: "Our CTO, that is very technical, joined the call.", right: "Our CTO, who is very technical, joined the call.", why: "No 'that' in non-defining clauses (with commas)." },
    { wrong: "The migration failed, what delayed the release.", right: "The migration failed, which delayed the release.", why: "Use which (not what) to refer to a whole clause." },
    { wrong: "That's the user who's password was leaked.", right: "That's the user whose password was leaked.", why: "Possession = whose; who's means who is / who has." },
    { wrong: "The developer which wrote this left the company.", right: "The developer who wrote this left the company.", why: "which is for things; use who or that for people." },
    { wrong: "The library, that we use for charts, is deprecated.", right: "The library that we use for charts is deprecated.", why: "Defining clause (which library?) → no commas." }
  ],
  exercises: [
    { type: "choice", q: "Agnieszka, ___ leads the design team, will join the review.", options: ["that", "who", "which", "whose"], answer: 1, explain: "Non-defining clause about a person → who; that is not allowed after a comma." },
    { type: "choice", q: "The backend was down for two hours, ___ meant we missed the deadline.", options: ["what", "that", "which", "it"], answer: 2, explain: "which after a comma can refer to the whole previous clause." },
    { type: "choice", q: "We need to contact the customer ___ invoice was generated twice.", options: ["who", "who's", "which", "whose"], answer: 3, explain: "Possession (the customer's invoice) → whose." },
    { type: "fix", q: "The migration took three days, what nobody had expected.", answers: ["The migration took three days, which nobody had expected."], explain: "To refer back to a whole clause, use which — not what." },
    { type: "choice", q: "Which sentence means that ONLY some of the tests were rewritten?", options: ["The tests, which were flaky, were rewritten.", "The tests which were flaky were rewritten.", "The tests, that were flaky, were rewritten."], answer: 1, explain: "No commas = defining: only the flaky tests were rewritten." },
    { type: "choice", q: "This is the coworking space ___ I usually work on Fridays.", options: ["which", "where", "that", "when"], answer: 1, explain: "where = in which; 'which/that I work' would need 'in' at the end." },
    { type: "gap", q: "The engineer ___ fixed the memory leak got a shout-out at the all-hands.", answers: ["who", "that"], explain: "Subject pronoun for a person in a defining clause → who or that (cannot be dropped)." },
    { type: "gap", q: "Is this the library you were telling me ___? (preposition)", answers: ["about"], explain: "tell someone about something — the preposition goes to the end." },
    { type: "gap", q: "Next.js, ___ we migrated to last year, has made our builds faster.", answers: ["which"], explain: "Non-defining clause about a thing → which (not that, can't be dropped)." },
    { type: "gap", q: "I'll never forget the day ___ I pushed straight to production by accident. (use a relative adverb, not 'that')", answers: ["when"], explain: "Times → when." },
    { type: "fix", q: "The stakeholder that I sent the report to him hasn't replied.", answers: ["The stakeholder that I sent the report to hasn't replied.", "The stakeholder I sent the report to hasn't replied.", "The stakeholder who I sent the report to hasn't replied.", "The stakeholder whom I sent the report to hasn't replied.", "The stakeholder to whom I sent the report hasn't replied.", "The stakeholder that I sent the report to has not replied.", "The stakeholder I sent the report to has not replied.", "The stakeholder who I sent the report to has not replied.", "The stakeholder whom I sent the report to has not replied.", "The stakeholder to whom I sent the report has not replied."], explain: "The relative pronoun is already the object of 'to' — drop 'him'." },
    { type: "fix", q: "My Preply tutor, that lives in Manchester, corrects my articles all the time.", answers: ["My Preply tutor, who lives in Manchester, corrects my articles all the time."], explain: "Non-defining clause about a person → who, never that." }
  ]
});
