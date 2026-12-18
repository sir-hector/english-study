GRAMMAR.add({
  id: "future-forms",
  title: "Future: will, going to, present continuous",
  category: "tenses",
  level: "B1",
  summary: "will = decided now / promise / opinion; going to = plan or visible evidence; present continuous = arranged.",
  polishTrap: "Polish has one future (\"zrobię / będę robić\") and often uses the present for plans (\"Jutro spotykam się z klientem\"). So Polish speakers either use will for everything (\"I will meet the client tomorrow\" for a calendar event) or translate the present literally into present simple (\"I meet the client tomorrow\"). Offers are calqued from \"Czy mam…?\" as \"Will I open the window?\" — English uses Shall I…?",
  rules: [
    {
      heading: "will — decided now, promises, offers, opinions",
      body: "<p>Use <strong>will + base form</strong> (<em>'ll</em>, <em>won't</em>) when:</p><ul><li>you decide <strong>at the moment of speaking</strong> (spontaneous decision);</li><li>you <strong>promise</strong>, <strong>offer</strong> or <strong>refuse</strong>;</li><li>you <strong>predict</strong> based on opinion or experience — often with <em>I think, probably, I'm sure, I doubt</em>.</li></ul>",
      examples: [
        { en: "Good question — I'll get back to you by the end of the day.", note: "promise / decided now" },
        { en: "The build is red? I'll take a look.", note: "spontaneous decision" },
        { en: "I think the stakeholders will love the new dashboard.", note: "opinion-based prediction" },
        { en: "The test won't pass until you mock the API.", note: "won't = will not" }
      ]
    },
    {
      heading: "going to — plans and evidence",
      body: "<p>Use <strong>be going to + base form</strong> when:</p><ul><li>the decision was made <strong>before</strong> the moment of speaking (intention, plan);</li><li>you predict something from <strong>present evidence</strong> — you can see it coming.</li></ul>",
      examples: [
        { en: "I'm going to sign up for the Warsaw half marathon.", note: "already decided" },
        { en: "We're going to refactor the checkout next sprint." },
        { en: "Look at the memory graph — the pod is going to crash.", note: "evidence you can see now" }
      ]
    },
    {
      heading: "Present continuous and present simple",
      body: "<p><strong>Present continuous</strong> = a fixed <strong>arrangement</strong>: time and place agreed, often with other people, usually in the calendar. Use a future time expression.</p><p><strong>Present simple</strong> = <strong>timetables and schedules</strong>: trains, flights, events, sprint dates.</p><table><thead><tr><th>Form</th><th>Feels like</th><th>Example</th></tr></thead><tbody><tr><td>will</td><td>decided now / opinion</td><td>I'll send it.</td></tr><tr><td>going to</td><td>my plan / I can see it</td><td>I'm going to send it.</td></tr><tr><td>present continuous</td><td>it's in the calendar</td><td>I'm meeting them at 10.</td></tr><tr><td>present simple</td><td>official timetable</td><td>The train leaves at 7:15.</td></tr></tbody></table>",
      examples: [
        { en: "I'm meeting the CTO at 10 tomorrow.", note: "not: I meet" },
        { en: "We're having a retro on Friday afternoon." },
        { en: "Our flight to Lisbon leaves at 6:40.", note: "timetable" }
      ]
    },
    {
      heading: "Shall I / shall we and future continuous",
      body: "<p><strong>Shall I…? / Shall we…?</strong> = offers and suggestions (questions with I/we only). <em>Will I…?</em> is not an offer — it asks about the future.</p><p><strong>Future continuous</strong> (<em>will be + -ing</em>) = an action <strong>in progress at a future moment</strong>, or something that will happen as a normal part of plans. <em>Will you be…?</em> is also a polite way to ask about someone's plans.</p>",
      examples: [
        { en: "Shall I share my screen?", note: "offer — not: Will I share" },
        { en: "Shall we move the demo to Thursday?", note: "suggestion" },
        { en: "Don't call at 9 — I'll be doing my long run.", note: "in progress then" },
        { en: "Will you be joining the planning meeting?", note: "polite question about plans" }
      ]
    }
  ],
  mistakes: [
    { wrong: "I meet the client tomorrow at 2.", right: "I'm meeting the client tomorrow at 2.", why: "Arranged meeting → present continuous, not present simple." },
    { wrong: "Will I send you the agenda?", right: "Shall I send you the agenda?", why: "Offers with I/we use shall." },
    { wrong: "The phone's ringing. I'm going to answer it.", right: "The phone's ringing. I'll answer it.", why: "Decided at the moment of speaking → will." },
    { wrong: "I think it is raining tomorrow.", right: "I think it will rain tomorrow.", why: "Opinion-based prediction → will." },
    { wrong: "I'll get back to you when I will know more.", right: "I'll get back to you when I know more.", why: "After when (future meaning) use present, not will." }
  ],
  exercises: [
    { type: "choice", q: "The pipeline has failed again? OK, ___ at it right now.", options: ["I'll look", "I'm going to look", "I look"], answer: 0, explain: "Decision made at the moment of speaking → will." },
    { type: "choice", q: "Look at that memory usage — the server ___ crash any minute.", options: ["is going to", "will be", "would"], answer: 0, explain: "Prediction from present evidence → going to." },
    { type: "choice", q: "___ the CTO at 10 tomorrow — it's already in both our calendars.", options: ["I'm meeting", "I meet", "I'd meet"], answer: 0, explain: "Fixed arrangement → present continuous." },
    { type: "choice", q: "It's freezing in here. ___ close the window?", options: ["Shall I", "Will I", "Do I", "Am I going to"], answer: 0, explain: "Offer with I → Shall I." },
    { type: "choice", q: "Don't call me at 9 tomorrow morning — ___ my long run then.", options: ["I'll be doing", "I'll do", "I do"], answer: 0, explain: "Action in progress at a future moment → future continuous." },
    { type: "gap", q: "Don't worry, I promise I ___ (send) you the report by Friday.", answers: ["will send", "'ll send"], explain: "Promise → will." },
    { type: "gap", q: "I'm not sure about the estimate — let me check with the team and I ___ (get) back to you.", answers: ["will get", "'ll get"], explain: "Promise / decision now → will; fixed phrase I'll get back to you." },
    { type: "gap", q: "I've already made up my mind: I ___ (sign up) for the half marathon in spring.", answers: ["am going to sign up", "'m going to sign up", "am signing up", "'m signing up"], explain: "Decision made before now → going to (present continuous also possible)." },
    { type: "gap", q: "This time next week I ___ (lie) on a beach in Croatia.", answers: ["will be lying", "'ll be lying"], explain: "In progress at a future moment → future continuous." },
    { type: "fix", q: "Will I send you the agenda before the meeting?", answers: ["Shall I send you the agenda before the meeting?", "Should I send you the agenda before the meeting?"], explain: "An offer with I → Shall I (or Should I)." },
    { type: "fix", q: "I meet with the client tomorrow at 2.", answers: ["I'm meeting with the client tomorrow at 2.", "I am meeting with the client tomorrow at 2.", "I'm going to meet with the client tomorrow at 2.", "I am going to meet with the client tomorrow at 2."], explain: "Arrangement → present continuous (or going to), not present simple." },
    { type: "fix", q: "Someone's at the door. I'm going to get it.", answers: ["Someone's at the door. I'll get it.", "Someone is at the door. I'll get it.", "Someone's at the door. I will get it.", "Someone is at the door. I will get it."], explain: "Decided at the moment of speaking → will." }
  ]
});
