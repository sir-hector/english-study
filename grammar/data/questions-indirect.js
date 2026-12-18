GRAMMAR.add({
  id: "questions-indirect",
  title: "Questions & indirect questions",
  category: "sentences",
  level: "B1",
  summary: "Direct questions invert the auxiliary (Did you merge it?); indirect questions keep normal word order (Do you know if you merged it?).",
  polishTrap: "Polish makes a question with intonation or by adding \"czy\" at the front — the word order doesn't change and there is no auxiliary: \"Ty to zmergowałeś?\" / \"Czy to działa?\". So Polish speakers say \"You merged it?\" or \"Why it doesn't work?\". Then, once inversion is learned, they over-apply it inside polite questions: \"Do you know where is the config?\" — because Polish \"Wiesz, gdzie jest config?\" looks the same either way.",
  rules: [
    {
      heading: "Direct questions: auxiliary before the subject",
      body: "<p>English needs an <strong>auxiliary</strong> before the subject. If the sentence already has <em>be</em>, <em>have</em> (perfect) or a modal, move it to the front. If not, add <strong>do / does / did</strong> — and the main verb goes back to the base form.</p><table><thead><tr><th>Statement</th><th>Question</th></tr></thead><tbody><tr><td>The build <strong>is</strong> failing.</td><td><strong>Is</strong> the build failing?</td></tr><tr><td>She <strong>has</strong> reviewed it.</td><td><strong>Has</strong> she reviewed it?</td></tr><tr><td>We <strong>can</strong> ship today.</td><td><strong>Can</strong> we ship today?</td></tr><tr><td>It work<strong>s</strong> on Safari.</td><td><strong>Does</strong> it work on Safari?</td></tr><tr><td>You deploy<strong>ed</strong> it.</td><td><strong>Did</strong> you deploy it?</td></tr></tbody></table><p>With a question word the pattern is the same: <em>question word + auxiliary + subject + verb</em>.</p>",
      examples: [
        { en: "Why doesn't the test pass locally?", note: "not: Why the test doesn't pass" },
        { en: "When did you push the fix?", note: "not: When you pushed / When did you pushed" },
        { en: "How long have you been running?", note: "perfect continuous: have goes first" }
      ]
    },
    {
      heading: "Subject questions vs object questions",
      body: "<p>When <strong>who / what / which</strong> is the <strong>subject</strong> (the one doing the action), there is <strong>no do/does/did</strong> and no inversion — the word order is like a statement. When it is the <strong>object</strong>, use the normal auxiliary.</p><ul><li>Subject: <em>Someone broke the build.</em> → <strong>Who broke</strong> the build?</li><li>Object: <em>You asked someone.</em> → <strong>Who did you ask</strong>?</li></ul>",
      examples: [
        { en: "What happened during the deployment?", note: "not: What did happen" },
        { en: "Who approved this PR?", note: "subject: someone approved it" },
        { en: "Who did the client complain to?", note: "object: the client complained to someone" },
        { en: "Which test fails on CI?", note: "subject → present simple -s, no does" }
      ]
    },
    {
      heading: "Prepositions at the end",
      body: "<p>In everyday English, a preposition that belongs to the verb stays at the <strong>end</strong> of the question. Putting it first (<em>On what does it depend?</em>) is very formal and sounds odd in speech.</p>",
      examples: [
        { en: "What does it depend on?" },
        { en: "Who are you waiting for?" },
        { en: "Which branch did you merge it into?" },
        { en: "What are you working on today?", note: "classic stand-up question" }
      ]
    },
    {
      heading: "Negative questions and question tags",
      body: "<p><strong>Negative questions</strong> (<em>Isn't it…? Didn't you…?</em>) show surprise or that you expect a 'yes'. Answer about the facts: <em>\"Didn't you test it?\" – \"Yes, I did.\"</em> (= I tested it) / <em>\"No, I didn't.\"</em> (= I didn't test it). Note that Polish answers the opposite way (\"Nie, testowałem\").</p><p><strong>Question tags</strong> repeat the auxiliary: positive sentence → negative tag, negative sentence → positive tag. Use a pronoun in the tag. <em>I am</em> → <strong>aren't I</strong>.</p><table><thead><tr><th>Sentence</th><th>Tag</th></tr></thead><tbody><tr><td>You've pushed it,</td><td>haven't you?</td></tr><tr><td>The demo is tomorrow,</td><td>isn't it?</td></tr><tr><td>She didn't approve it,</td><td>did she?</td></tr><tr><td>You can join,</td><td>can't you?</td></tr><tr><td>It works now,</td><td>doesn't it?</td></tr><tr><td>Let's start,</td><td>shall we?</td></tr></tbody></table>",
      examples: [
        { en: "Haven't you updated the dependencies yet?", note: "surprise" },
        { en: "The staging server is down again, isn't it?" },
        { en: "Nobody reviewed it, did they?", note: "nobody = negative → positive tag, 'they'" }
      ]
    },
    {
      heading: "Indirect (polite) questions: normal word order, no do",
      body: "<p>After an opening like <em>Could you tell me…? Do you know…? I wonder… I'm not sure… Can you check…?</em> the question becomes part of a statement. Use <strong>subject + verb</strong> order and <strong>no do/does/did</strong>. For yes/no questions use <strong>if</strong> or <strong>whether</strong>.</p><table><thead><tr><th>Direct</th><th>Indirect</th></tr></thead><tbody><tr><td>Where <strong>is</strong> the config?</td><td>Could you tell me where the config <strong>is</strong>?</td></tr><tr><td>When <strong>does</strong> the sprint <strong>end</strong>?</td><td>Do you know when the sprint <strong>ends</strong>?</td></tr><tr><td>Why <strong>did</strong> it <strong>fail</strong>?</td><td>I'm not sure why it <strong>failed</strong>.</td></tr><tr><td><strong>Has</strong> he merged it?</td><td>Can you check <strong>if/whether</strong> he has merged it?</td></tr></tbody></table><p>The question mark depends only on the opening: <em>Do you know…?</em> has one, <em>I wonder…</em> doesn't.</p>",
      examples: [
        { en: "Do you know what time the stand-up starts?", note: "not: what time does the stand-up start" },
        { en: "I wonder whether we should roll back.", note: "no question mark" },
        { en: "Could you let me know when you're free for a call?" }
      ]
    }
  ],
  mistakes: [
    { wrong: "Why it doesn't work?", right: "Why doesn't it work?", why: "Direct question: the auxiliary goes before the subject." },
    { wrong: "Do you know where is the staging URL?", right: "Do you know where the staging URL is?", why: "Indirect question: normal word order, no inversion." },
    { wrong: "Who did break the build?", right: "Who broke the build?", why: "who is the subject → no did." },
    { wrong: "Could you tell me when does the meeting start?", right: "Could you tell me when the meeting starts?", why: "No do/does in an indirect question; the verb takes -s instead." },
    { wrong: "Did you saw my message?", right: "Did you see my message?", why: "After did, the main verb is in the base form." },
    { wrong: "On what does it depend?", right: "What does it depend on?", why: "In natural English the preposition goes to the end." }
  ],
  exercises: [
    { type: "choice", q: "Who ___ the outage last night? The on-call engineer?", options: ["did notice", "noticed", "did noticed"], answer: 1, explain: "who is the subject here, so no did: Who noticed…?" },
    { type: "choice", q: "Who ___ for help with the migration?", options: ["asked you", "did you ask", "you asked"], answer: 1, explain: "who is the object (you asked someone), so use did + subject." },
    { type: "choice", q: "Could you tell me where ___?", options: ["is the design doc", "the design doc is", "does the design doc be"], answer: 1, explain: "Indirect question: subject + verb, no inversion." },
    { type: "choice", q: "You've already reviewed my PR, ___?", options: ["haven't you", "didn't you", "don't you", "have you"], answer: 0, explain: "Positive sentence with have → negative tag with have." },
    { type: "choice", q: "I'm the one presenting the demo, ___?", options: ["amn't I", "aren't I", "isn't I", "isn't it"], answer: 1, explain: "The standard tag for I am is aren't I." },
    { type: "gap", q: "What does the deadline depend ___?", answers: ["on"], explain: "depend on — the preposition stays at the end." },
    { type: "gap", q: "Where ___ you go for your long run last Sunday?", answers: ["did"], explain: "Past simple question → did + subject + base verb." },
    { type: "gap", q: "Nobody has tested it on mobile, ___ they?", answers: ["have"], explain: "nobody makes the sentence negative → positive tag 'have they'." },
    { type: "gap", q: "I wonder ___ the client will accept the new estimate. (one word, yes/no question)", answers: ["if", "whether"], explain: "Indirect yes/no questions use if or whether." },
    { type: "fix", q: "Why you didn't tell me about the incident?", answers: ["Why didn't you tell me about the incident?", "Why did you not tell me about the incident?"], explain: "Direct question: auxiliary (didn't) before the subject." },
    { type: "fix", q: "Can you tell me what time does the stand-up start?", answers: ["Can you tell me what time the stand-up starts?"], explain: "Indirect question: no does, so the verb takes -s." },
    { type: "fix", q: "Did she merged the PR before the freeze?", answers: ["Did she merge the PR before the freeze?"], explain: "After did, the main verb goes back to the base form." }
  ]
});
