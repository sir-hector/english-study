GRAMMAR.add({
  id: "conditionals-0-1",
  title: "Conditionals: zero & first",
  category: "sentences",
  level: "B1",
  summary: "Real conditions: if + present, then present (always true) or will/can/imperative (likely future). Never will after if.",
  polishTrap: "Polish uses the future tense in both halves: \"Jeśli będzie padać, zostanę w domu\", \"Kiedy skończę, dam ci znać\". Translated word for word this gives \"If it will rain…\", \"When I will finish…\" — the most common conditional error. Polish \"chyba że\" is often followed by a negative idea, which produces a double negative with unless (\"unless you don't…\"). And \"w razie gdyby\" (in case) gets mixed up with \"jeśli\" (if).",
  rules: [
    {
      heading: "Zero conditional: things that are always true",
      body: "<p><strong>if/when + present simple, present simple</strong>. Use it for general truths, rules and how a system behaves. <em>If</em> here means almost the same as <em>when / whenever</em>.</p>",
      examples: [
        { en: "If you push to main, the pipeline runs automatically." },
        { en: "If the token expires, the user gets logged out." },
        { en: "When I run in the heat, my pace drops." },
        { en: "If you don't save your changes, they disappear on refresh." }
      ]
    },
    {
      heading: "First conditional: real future possibility",
      body: "<p><strong>if + present simple</strong> (or present continuous / present perfect), <strong>will / can / might / should / imperative</strong> + base form. Use it for a specific situation in the future that you think is realistic.</p><p>Either clause can come first. When the <em>if</em>-clause comes first, put a comma after it.</p>",
      examples: [
        { en: "If the tests pass, we'll deploy this afternoon." },
        { en: "If it rains on Sunday, I might do my long run on the treadmill." },
        { en: "If you finish early, ping me.", note: "imperative in the main clause" },
        { en: "If you're still working on the PR, I'll review it tomorrow.", note: "present continuous in the if-clause" },
        { en: "We can start on Monday if the client has signed the contract.", note: "present perfect in the if-clause" }
      ]
    },
    {
      heading: "No will in the if-clause (or after when, as soon as, until…)",
      body: "<p>In clauses about the future after <strong>if, when, as soon as, before, after, until, unless, as long as, in case</strong>, English uses a <strong>present</strong> tense, not <em>will</em> — even though the meaning is future.</p><table><thead><tr><th>Polish logic (wrong)</th><th>English</th></tr></thead><tbody><tr><td>If the build will fail, …</td><td>If the build <strong>fails</strong>, …</td></tr><tr><td>When I will finish, I'll call you.</td><td>When I <strong>finish</strong> / <strong>have finished</strong>, I'll call you.</td></tr><tr><td>Call me as soon as you will land.</td><td>Call me as soon as you <strong>land</strong>.</td></tr></tbody></table><p>(<em>Will</em> after <em>if</em> is possible only when it means willingness, as in the polite <em>If you'll follow me, I'll show you the office</em> — you don't need this pattern to talk about the future.)</p>",
      examples: [
        { en: "If the deploy fails, we'll roll back." },
        { en: "I'll send you the link as soon as I've finished the refactor." },
        { en: "Don't merge until CI is green." }
      ]
    },
    {
      heading: "unless, as long as, provided (that)",
      body: "<p><strong>unless</strong> = if … not. It already contains the negative, so don't add another <em>not</em>. <strong>as long as</strong> and <strong>provided (that)</strong> / <strong>providing (that)</strong> = only if, on condition that (<em>provided</em> is more formal). All of them take a present tense for the future.</p>",
      examples: [
        { en: "We can't merge it unless someone approves it.", note: "= if nobody approves it" },
        { en: "Unless you reply by Friday, I'll assume it's OK.", note: "not: unless you don't reply" },
        { en: "You can work remotely as long as you join the stand-up on time." },
        { en: "Provided that the client signs by Monday, we'll start in January.", note: "formal" }
      ]
    },
    {
      heading: "in case vs if",
      body: "<p><strong>if</strong>: I'll do it only when the situation happens. <strong>in case</strong>: I'll do it now / beforehand, as a precaution, because the situation <em>might</em> happen.</p>",
      examples: [
        { en: "I'll take an energy gel in case I get tired.", note: "I take it anyway, as a precaution" },
        { en: "I'll eat the gel if I get tired.", note: "I eat it only when I get tired" },
        { en: "Save a backup in case the migration fails." }
      ]
    }
  ],
  mistakes: [
    { wrong: "If the build will fail, I'll let you know.", right: "If the build fails, I'll let you know.", why: "No will in the if-clause — use the present simple." },
    { wrong: "When I will finish the PR, I'll ping you.", right: "When I finish the PR, I'll ping you.", why: "Future time clauses after when use a present tense." },
    { wrong: "Unless you don't approve it, we can't merge.", right: "Unless you approve it, we can't merge.", why: "unless already means 'if not' — no double negative." },
    { wrong: "Save your work in case the app will crash.", right: "Save your work in case the app crashes.", why: "in case is followed by a present tense, not will." },
    { wrong: "If the token will expire, the user is logged out.", right: "If the token expires, the user is logged out.", why: "Zero conditional: present simple in both clauses." }
  ],
  exercises: [
    { type: "choice", q: "If the tests ___, we'll deploy to production this afternoon.", options: ["pass", "will pass", "would pass"], answer: 0, explain: "First conditional: present simple in the if-clause, no will." },
    { type: "choice", q: "We can't merge it ___ someone approves it.", options: ["unless", "if", "in case"], answer: 0, explain: "unless = if not: we can't merge if nobody approves it." },
    { type: "choice", q: "I'll take an energy gel with me ___ I hit the wall at kilometre 15.", options: ["in case", "unless", "as long as"], answer: 0, explain: "A precaution taken beforehand → in case." },
    { type: "choice", q: "If a user ___ the wrong password three times, the account gets locked.", options: ["enters", "will enter", "would enter"], answer: 0, explain: "Zero conditional (how the system works): present simple in both clauses." },
    { type: "choice", q: "You can work from home ___ you join the stand-up on time.", options: ["as long as", "unless", "in case"], answer: 0, explain: "as long as = only on this condition." },
    { type: "gap", q: "When I ___ (finish) the refactor, I'll send you the link.", answers: ["finish", "have finished", "'ve finished"], explain: "Future time clause after when → present simple or present perfect, not will." },
    { type: "gap", q: "If it ___ (rain) on Sunday, I'll do my long run on the treadmill.", answers: ["rains"], explain: "First conditional: present simple after if." },
    { type: "gap", q: "If you ___ (not / save) your changes, they disappear when you refresh the page.", answers: ["don't save", "do not save"], explain: "Zero conditional: present simple in both clauses." },
    { type: "gap", q: "Provided that the client ___ (sign) the contract by Monday, we'll start in January.", answers: ["signs", "has signed"], explain: "provided that + present tense for a future condition." },
    { type: "fix", q: "If the deploy will fail, we will roll back.", answers: ["If the deploy fails, we will roll back.", "If the deploy fails, we'll roll back.", "If the deploy fails we will roll back.", "If the deploy fails we'll roll back."], explain: "No will in the if-clause." },
    { type: "fix", q: "Unless you don't reply by Friday, I'll assume it's OK.", answers: ["Unless you reply by Friday, I'll assume it's OK.", "Unless you reply by Friday, I will assume it's OK.", "Unless you reply by Friday I'll assume it's OK.", "Unless you reply by Friday I will assume it's OK.", "If you don't reply by Friday, I'll assume it's OK.", "If you don't reply by Friday, I will assume it's OK.", "If you don't reply by Friday I'll assume it's OK.", "If you don't reply by Friday I will assume it's OK.", "Unless you reply by Friday, I'll assume it is OK.", "If you don't reply by Friday, I'll assume it is OK."], explain: "unless already means 'if not' — remove the extra negative." },
    { type: "fix", q: "Call me as soon as you will land.", answers: ["Call me as soon as you land.", "Call me as soon as you have landed.", "Call me as soon as you've landed."], explain: "After as soon as, use a present tense for the future." }
  ]
});
