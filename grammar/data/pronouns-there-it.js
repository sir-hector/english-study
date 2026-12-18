GRAMMAR.add({
  id: "pronouns-there-it",
  title: "Pronouns, 'there is' & 'it is'",
  category: "nouns",
  level: "B1",
  summary: "English always needs a subject: 'there is' for existence, 'it is' for weather, time and opinions — plus myself, each other and one/ones.",
  polishTrap: "Polish drops subjects: \"Pada.\" \"Jest problem z buildem.\" \"Są trzy bugi.\" \"Ważne jest, żeby…\". Translated word for word this gives \"Is raining\", \"Is a problem with the build\", \"Are three bugs\" — English never allows a verb without a subject, so it needs a dummy \"it\" or \"there\". Polish \"się\" also tempts learners to add -self where English has none (\"I relax myself\", \"I feel myself tired\", \"we met ourselves\").",
  rules: [
    {
      heading: "English sentences need a subject",
      body: "<p>Every English sentence (except imperatives) needs a subject, even when it carries no meaning. Where Polish starts with the verb, English uses an <strong>empty subject</strong>: <strong>there</strong> (something exists) or <strong>it</strong> (weather, time, an opinion about an action). Never start a statement with <em>Is…</em> or <em>Are…</em> — that's a question.</p><p>The opposite mistake also happens: don't add a pronoun after a noun subject. <em>The deploy failed</em>, not <em>The deploy it failed</em>.</p>",
      examples: [
        { en: "It's raining, so I'll run on the treadmill.", note: "Pada. — not: Is raining" },
        { en: "There's a problem with the build.", note: "Jest problem… — not: Is a problem" },
        { en: "The deployment failed twice.", note: "not: The deployment it failed" }
      ]
    },
    {
      heading: "there is / there are: something exists",
      body: "<p>Use <strong>there + be</strong> to say that something exists or to mention it for the <strong>first time</strong>. The verb agrees with the noun that follows:</p><ul><li><strong>there is / there's</strong> + singular or uncountable: <em>there's a bug, there's no time</em></li><li><strong>there are</strong> + plural: <em>there are three failing tests</em></li><li>with a list, the verb usually agrees with the first item: <em>there's a meeting and two workshops</em></li></ul><p>It works in every tense: <em>there was / there were, there has been, there will be, there's going to be</em>. After the first mention, switch to <strong>it / they</strong>: <em>There's a bug in the date picker. It only happens in Safari.</em></p>",
      examples: [
        { en: "There are two open PRs waiting for review.", note: "plural noun → are" },
        { en: "There was a lot of discussion in the retro.", note: "uncountable → was" },
        { en: "There's been an incident on production.", note: "present perfect: there has been" },
        { en: "Is there a way to skip the E2E tests locally?", note: "question: is there" }
      ]
    },
    {
      heading: "it is: weather, time, distance and opinions",
      body: "<p>Use <strong>it</strong> as an empty subject for:</p><ul><li>weather and temperature: <em>it's cold, it's snowing</em></li><li>time, days, dates: <em>it's 9 am, it's Friday</em></li><li>distance: <em>it's 5 km to the office</em></li><li>evaluations + to-infinitive / that-clause: <em>it's important to…, it's a good idea to…, it's clear that…</em></li><li>verbs like <em>take, seem, look, turn out</em>: <em>it takes 15 minutes to deploy, it seems that…</em></li></ul><p>Compare: <strong>there is a problem</strong> (a problem exists) vs <strong>it is a problem</strong> (the thing we were talking about is problematic).</p>",
      examples: [
        { en: "It's important to write the summary before the meeting.", note: "not: Is important / This is important to" },
        { en: "It takes about ten minutes to run the whole test suite." },
        { en: "How far is it to the start line? — It's about 2 km.", note: "distance" },
        { en: "The release is on Friday. It's a problem because half the team is off.", note: "it = the Friday release" }
      ]
    },
    {
      heading: "Reflexive pronouns and each other",
      body: "<p><strong>myself, yourself, himself, herself, itself, ourselves, yourselves, themselves</strong> are used when:</p><ul><li>the subject and object are the same person: <em>I cut myself, teach yourself React, enjoy yourself, help yourself</em></li><li>you add emphasis (= personally): <em>I fixed it myself</em></li><li><strong>by + -self</strong> = alone, without help: <em>I live by myself, she built the app by herself</em></li></ul><p>Many verbs with Polish <em>się</em> take <strong>no</strong> reflexive in English: <em>relax, feel, meet, concentrate, worry, get up, wash, shave, dress, remember</em>.</p><p><strong>each other / one another</strong> = reciprocal (A → B and B → A). <strong>themselves</strong> = each person → him/herself.</p>",
      examples: [
        { en: "I taught myself TypeScript from the docs.", note: "subject = object" },
        { en: "I need to relax after this sprint.", note: "not: relax myself" },
        { en: "Kasia and Marek reviewed each other's code.", note: "A ↔ B" },
        { en: "After the outage, they blamed themselves.", note: "each blamed him/herself" }
      ]
    },
    {
      heading: "one / ones and it / this / that",
      body: "<p>Use <strong>one</strong> (singular) or <strong>ones</strong> (plural) to avoid repeating a countable noun: <em>the blue one, the new ones, which one?</em> Don't use it for uncountable nouns: <em>I prefer white wine to red</em> (not <em>red one</em>).</p><p>To refer back: <strong>it</strong> continues talking about the same thing; <strong>this / that</strong> points to a whole idea or situation, often adding emphasis.</p>",
      examples: [
        { en: "I don't like these headphones. Can I see the black ones?", note: "ones = headphones" },
        { en: "Which laptop is yours? — The silver one.", note: "one = laptop" },
        { en: "CI was down for three hours. That's why we missed the release.", note: "that = the whole situation" }
      ]
    }
  ],
  mistakes: [
    { wrong: "Is raining again.", right: "It's raining again.", why: "Weather needs the empty subject it." },
    { wrong: "Is a problem with the staging environment.", right: "There's a problem with the staging environment.", why: "Existence → there is." },
    { wrong: "It are three open PRs waiting for review.", right: "There are three open PRs waiting for review.", why: "Existence of something → there are, not it." },
    { wrong: "There is two new people in the team.", right: "There are two new people in the team.", why: "The verb agrees with the plural noun that follows." },
    { wrong: "I need to relax myself after the release.", right: "I need to relax after the release.", why: "relax is not reflexive in English, even though Polish says 'zrelaksować się'." },
    { wrong: "The new feature it breaks on Safari.", right: "The new feature breaks on Safari.", why: "Don't repeat the subject with a pronoun." }
  ],
  exercises: [
    { type: "choice", q: "___ two failing tests in the pipeline — can you take a look?", options: ["There are", "There is", "It is", "Are"], answer: 0, explain: "Existence of a plural noun → there are." },
    { type: "choice", q: "___ really important to update the docs before the release.", options: ["It's", "There's", "Is", "That"], answer: 0, explain: "Evaluation + to-infinitive → it's." },
    { type: "choice", q: "Have a great time in Lisbon, Ania — enjoy ___!", options: ["yourself", "you", "yourselves"], answer: 0, explain: "enjoy + reflexive; one person → yourself." },
    { type: "choice", q: "Kasia reviewed Marek's PR and Marek reviewed Kasia's — they reviewed ___ code.", options: ["each other's", "themselves", "their self"], answer: 0, explain: "A ↔ B = each other." },
    { type: "choice", q: "These running shoes are too narrow. Do you have any wider ___?", options: ["ones", "one", "it"], answer: 0, explain: "Replacing a plural noun (shoes) → ones." },
    { type: "gap", q: "___ raining, so I'll do my intervals on the treadmill.", answers: ["It's", "It is"], explain: "Weather → it as the subject." },
    { type: "gap", q: "___ (there + be) a lot of people at yesterday's meetup.", answers: ["There were"], explain: "Past existence of a plural noun → there were." },
    { type: "gap", q: "I didn't use any AI tools — I wrote the whole script by ___.", answers: ["myself"], explain: "by myself = alone, without help." },
    { type: "gap", q: "___ takes about fifteen minutes to deploy to production.", answers: ["It"], explain: "it takes + time + to-infinitive." },
    { type: "fix", q: "Is a problem with the staging environment.", answers: ["There's a problem with the staging environment.", "There is a problem with the staging environment."], explain: "Existence → there is; English needs a subject." },
    { type: "fix", q: "I can't concentrate myself with all these Slack notifications.", answers: ["I can't concentrate with all these Slack notifications.", "I cannot concentrate with all these Slack notifications.", "I can not concentrate with all these Slack notifications."], explain: "concentrate is not reflexive in English." },
    { type: "fix", q: "My tech lead he wants us to add more tests.", answers: ["My tech lead wants us to add more tests."], explain: "Don't repeat the subject with a pronoun." }
  ]
});
