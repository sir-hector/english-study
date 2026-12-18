GRAMMAR.add({
  id: "confusing-words",
  title: "Commonly confused words (fun/funny, make/do, say/tell…)",
  category: "modifiers",
  level: "B1",
  summary: "Pairs that look or feel alike — fun/funny, make/do, say/tell, distance/length — and Polish false friends like actually, eventually, sympathetic.",
  polishTrap: "Many English words look like Polish ones but mean something else: aktualnie = currently (not actually), ewentualnie = possibly / alternatively (not eventually), sympatyczny = nice (not sympathetic), kontrolować often = check (not control), sensowny/rozsądny = sensible (not sensitive). Polish also uses one verb where English has two: robić = make or do, mówić = say, tell, speak or talk, pożyczać = lend or borrow, uczyć się / uczyć = learn / teach, pamiętać / przypominać = remember / remind. And Polish długość covers both a route and an object, so learners say \"the length of my run\" instead of distance.",
  rules: [
    {
      heading: "From my Preply lessons: fun/funny, distance/length, reply/replay",
      body: "<table><thead><tr><th>Word</th><th>Meaning</th><th>Example</th></tr></thead><tbody><tr><td><strong>fun</strong></td><td>enjoyable, a good time (fajne, przyjemne)</td><td>The offsite was really fun. / Running with a group is a lot of fun.</td></tr><tr><td><strong>funny</strong></td><td>makes you laugh (śmieszne, zabawne) — or strange</td><td>His demo had a funny meme in it. / That's funny — it worked yesterday.</td></tr><tr><td><strong>distance</strong></td><td>how far you go between two points — runs, travel</td><td>What distance are you running on Sunday? — A half marathon, 21.1 km.</td></tr><tr><td><strong>length</strong></td><td>how long an object or period is</td><td>the length of a cable, the length of the meeting, the length of a string</td></tr><tr><td><strong>reply (to)</strong></td><td>answer a message — always <em>reply to</em> someone/something</td><td>I'll reply to the client's email after lunch.</td></tr><tr><td><strong>replay</strong></td><td>play a recording again</td><td>Let's replay the user session in the analytics tool.</td></tr></tbody></table><p><em>Fun</em> is mainly an uncountable noun: say <em>a lot of fun, great fun</em>, or <em>really fun</em>. <em>Very fun</em> is common in informal US English but many teachers avoid it.</p>",
      examples: [
        { en: "The hackathon was a lot of fun.", note: "enjoyable → fun" },
        { en: "The comedian was really funny.", note: "made people laugh → funny" },
        { en: "I increased the distance of my long run to 18 km.", note: "not: the length of my run" },
        { en: "Did you reply to the PM's message?", note: "not: replay to" }
      ]
    },
    {
      heading: "make vs do",
      body: "<p>Rough idea: <strong>make</strong> = create / produce / cause a result; <strong>do</strong> = perform an activity, work, tasks. But many are just fixed collocations — learn them as chunks.</p><table><thead><tr><th>make</th><th>do</th></tr></thead><tbody><tr><td>a decision, a mistake, progress, an effort, a change, a plan, a suggestion, a complaint, money, a call, an appointment, sure, a difference, sense, coffee</td><td>research, your best, a favour, homework, the dishes, a course, business, a job, a task, work, exercise, a review (do a code review), damage, harm, good</td></tr></tbody></table><p>Note: <em>take a decision</em> is also used in British English, but <em>make a decision</em> is the safe default everywhere.</p>",
      examples: [
        { en: "We need to make a decision about the framework by Friday." },
        { en: "I'm making good progress with my English." },
        { en: "Could you do me a favour and review my PR?" },
        { en: "I did some research before choosing the library." }
      ]
    },
    {
      heading: "say / tell / speak / talk",
      body: "<table><thead><tr><th>Verb</th><th>Pattern</th><th>Example</th></tr></thead><tbody><tr><td><strong>say</strong></td><td>say something (to someone); say that…</td><td>She said (that) the build was green. He said hi to me.</td></tr><tr><td><strong>tell</strong></td><td>tell <em>someone</em> something; tell someone to do; fixed: tell a story/a joke/the truth/a lie</td><td>She told <em>me</em> the build was green. Tell him to restart the server.</td></tr><tr><td><strong>speak</strong></td><td>languages; formal or one-way: speak at a conference, speak to a manager</td><td>I speak Polish and English. Can I speak to the person in charge?</td></tr><tr><td><strong>talk</strong></td><td>conversation, informal: talk to/with someone, talk about something</td><td>Let's talk about it after stand-up.</td></tr></tbody></table><p>Key rule: <strong>tell</strong> needs a person right after it — <em>He told me that…</em>, never <em>He told that…</em>. <strong>say</strong> does not take a person directly — <em>He said me</em> ✗ → <em>He said to me</em>.</p>",
      examples: [
        { en: "He said he would be late.", note: "no person → say" },
        { en: "He told us he would be late.", note: "person (us) → tell" },
        { en: "I'm speaking at a frontend meetup next month." }
      ]
    },
    {
      heading: "Polish false friends",
      body: "<table><thead><tr><th>English word</th><th>Real meaning</th><th>Polish word that tricks you</th><th>What you probably mean</th></tr></thead><tbody><tr><td>actual / actually</td><td>real / in fact, really (often contrasting)</td><td>aktualny / aktualnie</td><td><strong>current / currently</strong>, at the moment</td></tr><tr><td>eventually</td><td>in the end, after a long time</td><td>ewentualnie</td><td><strong>possibly, alternatively, if necessary</strong></td></tr><tr><td>sympathetic</td><td>showing understanding of someone's problems (współczujący)</td><td>sympatyczny</td><td><strong>nice, friendly, likeable</strong></td></tr><tr><td>control</td><td>have power over, direct</td><td>kontrolować (sprawdzać)</td><td><strong>check, monitor, inspect</strong></td></tr><tr><td>sensible</td><td>reasonable, practical (rozsądny): a sensible estimate</td><td>looks like sensitive</td><td><strong>sensitive</strong> = wrażliwy: sensitive data, a sensitive topic</td></tr><tr><td>possibility</td><td>something that might happen or be true</td><td>możliwość (both meanings)</td><td><strong>opportunity</strong> = a chance to do something good (a job opportunity)</td></tr></tbody></table><p><em>Eventually vs finally</em>: <strong>finally</strong> = at last, often with relief (<em>We finally fixed it!</em>) or the last item in a list; <strong>eventually</strong> = in the end, after delays (<em>We eventually found the cause in a third-party script</em>).</p>",
      examples: [
        { en: "I'm currently working on the checkout redesign.", note: "aktualnie → currently, not actually" },
        { en: "We could possibly move the meeting to Thursday.", note: "ewentualnie → possibly, not eventually" },
        { en: "The new PM is really nice and easy to talk to.", note: "sympatyczny → nice, not sympathetic" },
        { en: "Can you check the logs for errors?", note: "not: control the logs" },
        { en: "This is a great opportunity to learn Rust.", note: "not: possibility" }
      ]
    },
    {
      heading: "Other pairs to keep apart",
      body: "<table><thead><tr><th>Pair</th><th>Difference</th><th>Example</th></tr></thead><tbody><tr><td><strong>lend / borrow</strong></td><td>lend = give for a time; borrow = take for a time</td><td>Can you lend me your charger? / Can I borrow your charger?</td></tr><tr><td><strong>rise / raise</strong></td><td>rise (rose, risen) = go up by itself, no object; raise (raised) = lift something</td><td>Prices have risen. / She raised an important point.</td></tr><tr><td><strong>lose / loose</strong></td><td>lose (lost) = verb; loose = adjective, not tight</td><td>Don't lose your progress. / These shorts are too loose.</td></tr><tr><td><strong>affect / effect</strong></td><td>affect = verb (wpływać); effect = noun (skutek)</td><td>The outage affected 10% of users. / It had a big effect on sales.</td></tr><tr><td><strong>learn / teach</strong></td><td>learn = get knowledge; teach = give knowledge</td><td>My tutor teaches me phrasal verbs. I'm learning them.</td></tr><tr><td><strong>remember / remind</strong></td><td>remember = keep in your memory; remind someone = make them remember</td><td>Remind me to update the ticket. / I remembered to update it.</td></tr><tr><td><strong>economic / economical</strong></td><td>economic = about the economy; economical = saves money/resources</td><td>economic growth / an economical car</td></tr><tr><td><strong>become / get</strong></td><td>both = change state; get + adjective is more informal; only become + noun</td><td>It's getting late. / She became a senior developer.</td></tr></tbody></table>",
      examples: [
        { en: "Inflation in Poland has risen again, the article says.", note: "rise: no object" },
        { en: "The new caching strategy really affected load times.", note: "affect = verb" },
        { en: "Please remind me about the retro tomorrow." }
      ]
    }
  ],
  mistakes: [
    { wrong: "I'll replay to your email tomorrow.", right: "I'll reply to your email tomorrow.", why: "reply = answer; replay = play a recording again." },
    { wrong: "The team-building day was very funny — kayaking and a barbecue.", right: "The team-building day was a lot of fun — kayaking and a barbecue.", why: "Enjoyable = fun; funny = makes you laugh." },
    { wrong: "The length of my Sunday run was 18 km.", right: "The distance of my Sunday run was 18 km. / My Sunday run was 18 km.", why: "Use distance for how far you run or travel." },
    { wrong: "Actually I'm working on the payments module.", right: "Currently I'm working on the payments module.", why: "aktualnie = currently; actually = in fact." },
    { wrong: "We can eventually move the call to Friday.", right: "We could possibly move the call to Friday. / Alternatively, we can move the call to Friday.", why: "ewentualnie ≠ eventually (= in the end)." },
    { wrong: "He told that the deploy failed.", right: "He said that the deploy failed. / He told me that the deploy failed.", why: "tell needs a person after it; otherwise use say." }
  ],
  exercises: [
    { type: "choice", q: "The team offsite was great — we went go-karting and it was really ___.", options: ["funny", "fun", "funnily"], answer: 1, explain: "Enjoyable = fun; funny means it made you laugh." },
    { type: "choice", q: "\"What ___ are you running on Sunday?\" \"A half marathon.\"", options: ["length", "distance", "range"], answer: 1, explain: "How far you run = distance, not length." },
    { type: "choice", q: "Polish 'Aktualnie pracuję nad nowym checkoutem' = '___ I'm working on the new checkout.'", options: ["Actually,", "Eventually,", "Currently,"], answer: 2, explain: "aktualnie = currently; actually = in fact." },
    { type: "choice", q: "We need to ___ a decision about the state management library by Friday.", options: ["do", "make", "give"], answer: 1, explain: "Fixed collocation: make a decision." },
    { type: "choice", q: "Can you ___ me to update the Jira ticket after the call?", options: ["remember", "remind", "recall"], answer: 1, explain: "remind someone to do something = make them remember." },
    { type: "gap", q: "I still need to ___ to the client's email (= answer it).", answers: ["reply", "respond"], explain: "reply to = answer a message (not replay)." },
    { type: "gap", q: "My tutor says I'm ___ good progress with articles.", answers: ["making"], explain: "Fixed collocation: make progress." },
    { type: "gap", q: "Sorry, can I ___ your pen for a second? I'll give it back.", answers: ["borrow", "use"], explain: "You borrow from someone; they lend to you." },
    { type: "gap", q: "In our last lesson my Preply tutor ___ (learn / teach) me three new phrasal verbs.", answers: ["taught"], explain: "The tutor gives knowledge → teach (taught)." },
    { type: "fix", q: "We should replay to the stakeholders today.", answers: ["We should reply to the stakeholders today.", "We should respond to the stakeholders today."], explain: "reply to = answer; replay = play again." },
    { type: "fix", q: "Tomek told that he would be late for stand-up.", answers: ["Tomek said that he would be late for stand-up.", "Tomek said he would be late for stand-up.", "Tomek told us that he would be late for stand-up.", "Tomek told us he would be late for stand-up.", "Tomek told me that he would be late for stand-up.", "Tomek told me he would be late for stand-up."], explain: "tell needs a person (told me/us); without a person use say." },
    { type: "fix", q: "The new PM is very sympathetic — always friendly and easy to talk to.", answers: ["The new PM is very nice — always friendly and easy to talk to.", "The new PM is really nice — always friendly and easy to talk to.", "The new PM is very likeable — always friendly and easy to talk to.", "The new PM is very pleasant — always friendly and easy to talk to.", "The new PM is very approachable — always friendly and easy to talk to.", "The new PM is very nice - always friendly and easy to talk to.", "The new PM is really nice - always friendly and easy to talk to.", "The new PM is nice — always friendly and easy to talk to.", "The new PM is lovely — always friendly and easy to talk to.", "The new PM is really lovely — always friendly and easy to talk to."], explain: "sympatyczny = nice/likeable; sympathetic = współczujący." }
  ]
});
