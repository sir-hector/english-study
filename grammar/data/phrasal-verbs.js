GRAMMAR.add({
  id: "phrasal-verbs",
  title: "Phrasal verbs: grammar & word order",
  category: "verbs",
  level: "B1",
  summary: "Verb + particle: pronouns go in the middle of separable verbs (turn it off), never in inseparable or three-part ones.",
  polishTrap: "Polish changes meaning with prefixes glued to the verb (wy-łączyć, od-łożyć, wy-myślić), so there's no particle to position and learners put the pronoun at the end: \"turn off it\", \"loop in her\". Polish \"zaopiekować się nim\" or \"wymyślić coś\" has no preposition, so the last part of three-part verbs gets dropped: \"come up an idea\", \"run out time\". Polish speakers also tend to avoid phrasal verbs altogether and use Latinate verbs, which can sound stiff in speech.",
  rules: [
    {
      heading: "What a phrasal verb is",
      body: "<p>A phrasal verb is a verb + one or two <strong>particles</strong> (<em>up, off, in, out, back, with, on…</em>). The meaning is often not literal: <em>come up with</em> = invent, <em>step up</em> = take more responsibility. Grammatically there are four types:</p><table><thead><tr><th>Type</th><th>Examples</th><th>Pronoun position</th></tr></thead><tbody><tr><td>Intransitive (no object)</td><td>show up, break down, step up, catch up</td><td>—</td></tr><tr><td>Separable</td><td>turn off, set up, loop in, figure out, cut back</td><td>turn <strong>it</strong> off</td></tr><tr><td>Inseparable</td><td>look after, go with, deal with, look into</td><td>look after <strong>him</strong></td></tr><tr><td>Three-part</td><td>get back to, come up with, run out of, cut back on, piggyback off</td><td>get back to <strong>you</strong></td></tr></tbody></table><p>A good dictionary shows the type: <em>turn sth off</em> (separable) vs <em>look after sb</em> (inseparable).</p>",
      examples: [
        { en: "Two people didn't show up to the planning meeting.", note: "intransitive" },
        { en: "Someone needs to step up and own the release process.", note: "intransitive" },
        { en: "Our CI runner broke down again.", note: "intransitive" }
      ]
    },
    {
      heading: "Separable verbs: pronouns go in the middle",
      body: "<p>With a <strong>noun</strong> object you can put it before or after the particle. With a <strong>pronoun</strong> (<em>it, them, me, her…</em>) it <strong>must</strong> go between the verb and the particle. Long noun phrases usually go after the particle.</p><table><thead><tr><th>Noun</th><th>Pronoun</th></tr></thead><tbody><tr><td>turn off the alerts / turn the alerts off</td><td>turn <strong>them</strong> off (not: turn off them)</td></tr><tr><td>loop in Anna / loop Anna in</td><td>loop <strong>her</strong> in (not: loop in her)</td></tr><tr><td>set up the environment / set the environment up</td><td>set <strong>it</strong> up (not: set up it)</td></tr></tbody></table>",
      examples: [
        { en: "Can you loop me in on that thread?" },
        { en: "I can't figure it out — can we pair on it?" },
        { en: "We need to set up a staging environment for the new client.", note: "long object after the particle" },
        { en: "The budget was cut back, so we cut the scope back too." }
      ]
    },
    {
      heading: "Inseparable verbs: the object always comes after",
      body: "<p>With inseparable verbs the verb and particle stay together and the object — noun or pronoun — always comes <strong>after</strong> the particle.</p>",
      examples: [
        { en: "Who's looking after the new intern?", note: "look after him, not: look him after" },
        { en: "We decided to go with option B. Let's go with it.", note: "go with = choose" },
        { en: "I'll look into it after the stand-up.", note: "look into = investigate" },
        { en: "Can you deal with this ticket?" }
      ]
    },
    {
      heading: "Three-part verbs: keep all the parts, object at the end",
      body: "<p>Three-part verbs (verb + adverb + preposition) can't be split, and the object goes at the end. Don't drop the final preposition — that's what links the verb to the object. Some verbs work with or without it: <em>We need to cut back</em> (no object) vs <em>We need to cut back on meetings</em>. <em>Take care of</em> works the same way (verb + noun + preposition).</p>",
      examples: [
        { en: "I'll get back to you by Friday.", note: "not: get back you" },
        { en: "We came up with a simpler solution.", note: "not: came up a solution" },
        { en: "We've run out of time — let's take it offline.", note: "not: run out time" },
        { en: "We should cut back on ad-hoc meetings." },
        { en: "Can we piggyback off the existing auth service?", note: "piggyback off/on = reuse something existing" },
        { en: "Don't worry, I'll take care of it." }
      ]
    },
    {
      heading: "Phrasal verb or single verb?",
      body: "<p>Phrasal verbs are natural in speech, Slack and stand-ups. In formal writing (reports, contracts, emails to senior stakeholders) a single Latinate verb is often more appropriate. Related idioms like <em>touch base (with someone)</em> are also informal.</p><table><thead><tr><th>Phrasal verb</th><th>Formal equivalent</th></tr></thead><tbody><tr><td>find out</td><td>discover</td></tr><tr><td>look into</td><td>investigate</td></tr><tr><td>put off</td><td>postpone</td></tr><tr><td>come up with</td><td>devise / propose</td></tr><tr><td>cut back on</td><td>reduce</td></tr><tr><td>set up</td><td>establish</td></tr><tr><td>get back to (sb)</td><td>reply to / respond to</td></tr></tbody></table>",
      examples: [
        { en: "Let's touch base on Thursday.", note: "informal" },
        { en: "We are investigating the root cause.", note: "formal incident report" },
        { en: "We're looking into it.", note: "the same idea, informal" }
      ]
    }
  ],
  mistakes: [
    { wrong: "Can you turn off it?", right: "Can you turn it off?", why: "With separable verbs a pronoun goes between the verb and the particle." },
    { wrong: "Let's loop in her.", right: "Let's loop her in.", why: "Pronoun in the middle: loop her in." },
    { wrong: "I'll get back you tomorrow.", right: "I'll get back to you tomorrow.", why: "get back to sb — don't drop the preposition." },
    { wrong: "We came up a new idea.", right: "We came up with a new idea.", why: "come up with sth is a three-part verb." },
    { wrong: "Can you look him after?", right: "Can you look after him?", why: "look after is inseparable — the object goes after it." },
    { wrong: "We ran out time.", right: "We ran out of time.", why: "run out of sth needs of before the object." }
  ],
  exercises: [
    { type: "choice", q: "The notifications are driving me crazy. Can you ___?", options: ["turn them off", "turn off them", "turn off"], answer: 0, explain: "Separable verb + pronoun → turn them off." },
    { type: "choice", q: "Anna knows the payment flow — let's ___ on this thread.", options: ["loop her in", "loop in her", "loop in she"], answer: 0, explain: "Pronoun object goes in the middle of a separable verb." },
    { type: "choice", q: "I don't know the answer yet, but I'll ___ by Friday.", options: ["get back to you", "get back you", "get you back to"], answer: 0, explain: "get back to + person — the parts stay together, object at the end." },
    { type: "choice", q: "Who's going to ___ the onboarding of the new developer?", options: ["take care of", "take care", "take of care"], answer: 0, explain: "take care of sth — keep the preposition." },
    { type: "choice", q: "Half the team didn't ___ for the planning meeting.", options: ["show up", "show it up", "show up it"], answer: 0, explain: "show up is intransitive — no object." },
    { type: "gap", q: "We've ___ (run out) budget for this quarter, so the redesign has to wait.", answers: ["run out of"], explain: "Three-part verb: run out of + object." },
    { type: "gap", q: "I can't solve this bug on my own. Can you help me figure ___?", answers: ["it out"], explain: "figure out is separable; the pronoun goes in the middle." },
    { type: "gap", q: "The client wants fewer meetings, so we're going to cut back ___ them.", answers: ["on"], explain: "cut back on + object." },
    { type: "gap", q: "Who ___ (come up with) this naming convention? It's brilliant.", answers: ["came up with", "has come up with"], explain: "come up with = invent; all three parts stay together." },
    { type: "fix", q: "Can you set up it again on staging?", answers: ["Can you set it up again on staging?"], explain: "Separable verb + pronoun → set it up." },
    { type: "fix", q: "I'll take care them after lunch.", answers: ["I'll take care of them after lunch.", "I will take care of them after lunch."], explain: "take care of sth — the preposition can't be dropped." },
    { type: "fix", q: "We came up a better solution.", answers: ["We came up with a better solution."], explain: "come up with is a three-part verb." }
  ]
});
