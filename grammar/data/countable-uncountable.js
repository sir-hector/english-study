GRAMMAR.add({
  id: "countable-uncountable",
  title: "Countable vs uncountable nouns",
  category: "nouns",
  level: "B1",
  summary: "feedback, information, advice, news, software, equipment: no a/an, no plural, singular verb.",
  polishTrap: "Many nouns that are uncountable in English are countable in Polish: \"informacja / informacje\", \"rada / rady\", \"wiadomość / wiadomości\", \"mebel / meble\", \"bagaż / bagaże\", \"praca / prace\" (jobs). Polish speakers translate the plural directly — \"informations\", \"advices\", \"feedbacks\", \"two news\". Also \"wiadomości\" is plural in Polish, so \"the news are\" feels right, but in English news takes a singular verb.",
  rules: [
    {
      heading: "What uncountable means",
      body: "<p><strong>Countable</strong> nouns have a singular and plural form and can take <em>a/an</em> and numbers: <em>a bug, two bugs</em>. <strong>Uncountable</strong> nouns have <strong>no plural</strong>, <strong>no a/an</strong>, and take a <strong>singular verb</strong>.</p><table><thead><tr><th></th><th>Countable</th><th>Uncountable</th></tr></thead><tbody><tr><td>a/an</td><td>a suggestion</td><td>feedback (not: a feedback)</td></tr><tr><td>plural</td><td>suggestions</td><td>feedback (not: feedbacks)</td></tr><tr><td>verb</td><td>The suggestions are useful.</td><td>The feedback is useful.</td></tr><tr><td>quantity</td><td>many / a few suggestions</td><td>much / a little feedback</td></tr></tbody></table>",
      examples: [
        { en: "Thanks for the feedback — it was really helpful.", note: "not: the feedbacks were" },
        { en: "The news is good: the client signed.", note: "news + singular verb" }
      ]
    },
    {
      heading: "Uncountables that trip up Polish speakers",
      body: "<table><thead><tr><th>Group</th><th>Uncountable nouns</th></tr></thead><tbody><tr><td>Work &amp; tech</td><td><strong>feedback, information, advice, knowledge, research, progress, evidence, software, hardware, equipment, data, work, homework, documentation</strong></td></tr><tr><td>Everyday</td><td><strong>news, money, traffic, accommodation, furniture, luggage, baggage, weather, transport</strong></td></tr></tbody></table><p><strong>data</strong>: in modern everyday and tech English treat it as uncountable with a singular verb: <em>The data <strong>shows</strong>…, How <strong>much</strong> data…</em> (<em>The data show</em> exists in formal science writing).</p><p><strong>work</strong> (uncountable, the activity) vs <strong>a job</strong> (countable, the position): <em>I have a lot of work. I've got a new job.</em> <em>a work</em> only means a piece of art/writing: <em>a work of art</em>.</p>",
      examples: [
        { en: "We've made a lot of progress this sprint.", note: "not: many progresses" },
        { en: "Is there any documentation for this API?", note: "not: documentations" },
        { en: "I'm looking for a new job.", note: "not: a new work" },
        { en: "The data suggests that users drop off at checkout." }
      ]
    },
    {
      heading: "How to count uncountables",
      body: "<p>To talk about one item or a number of items, use a <strong>unit word</strong>:</p><ul><li><strong>a piece of</strong> advice / information / feedback / software / equipment / furniture / luggage / evidence / news</li><li><strong>an item of</strong> news / information (more formal)</li><li><strong>a bit of</strong> feedback / advice / luck (informal)</li><li>specific units: <em>a news <strong>story</strong>, a <strong>tip</strong> (= a piece of advice), a <strong>suggestion</strong> / a <strong>comment</strong> (= a piece of feedback), a <strong>fact</strong>, a <strong>tool</strong>, an <strong>app</strong>, a <strong>bag</strong>, a <strong>suitcase</strong></em></li></ul><p>Often the simplest fix is a countable synonym: <em>Can I give you a tip?</em> / <em>I left three comments on your PR.</em></p>",
      examples: [
        { en: "Can I give you a piece of advice?", note: "not: an advice" },
        { en: "My tutor gave me two useful tips on pronunciation." },
        { en: "I left a couple of comments on your PR.", note: "countable alternative to 'feedbacks'" }
      ]
    },
    {
      heading: "Nouns with both uses",
      body: "<p>Some nouns are uncountable in a general sense and countable for a single instance or type:</p><table><thead><tr><th>Uncountable</th><th>Countable</th></tr></thead><tbody><tr><td>I don't have much <strong>time</strong>.</td><td>I've watched it three <strong>times</strong>. We had <strong>a great time</strong>.</td></tr><tr><td>She has a lot of <strong>experience</strong> with React. (knowledge)</td><td>The hackathon was <strong>an amazing experience</strong>. (an event)</td></tr><tr><td>I drink too much <strong>coffee</strong>.</td><td>Can I get <strong>a coffee</strong>? (a cup)</td></tr><tr><td>We use less <strong>paper</strong> now.</td><td>She published <strong>a paper</strong> on LLMs. / I read it in <strong>the paper</strong>. (article / newspaper)</td></tr><tr><td>There's no <strong>room</strong> for it. (space)</td><td>a meeting <strong>room</strong></td></tr></tbody></table>",
      examples: [
        { en: "I have five years of experience in frontend development.", note: "not: five years of experiences" },
        { en: "Moving to Kraków was a great experience." },
        { en: "Let's grab a coffee after the retro." }
      ]
    }
  ],
  mistakes: [
    { wrong: "Thanks for all the feedbacks!", right: "Thanks for all the feedback!", why: "feedback is uncountable — no plural." },
    { wrong: "Can I ask you for an advice?", right: "Can I ask you for some advice?", why: "advice is uncountable: some advice / a piece of advice / a tip." },
    { wrong: "I need more informations about the API.", right: "I need more information about the API.", why: "information has no plural." },
    { wrong: "The news are not good.", right: "The news is not good.", why: "news is uncountable and takes a singular verb." },
    { wrong: "I found a new work in Warsaw.", right: "I found a new job in Warsaw.", why: "work = activity (uncountable); the position is a job." },
    { wrong: "We bought new equipments for the office.", right: "We bought new equipment for the office.", why: "equipment is uncountable." }
  ],
  exercises: [
    { type: "choice", q: "My tutor gave me ___ on how to sound more natural.", options: ["a good advice", "some good advice", "good advices", "a good advices"], answer: 1, explain: "advice is uncountable: no a, no plural." },
    { type: "choice", q: "The news about the layoffs ___ everyone in the office.", options: ["has shocked", "have shocked", "are shocking", "were shocking"], answer: 0, explain: "news is uncountable → singular verb (has)." },
    { type: "choice", q: "How ___ luggage are you taking for the half marathon weekend?", options: ["many", "much", "few", "a few"], answer: 1, explain: "luggage is uncountable → how much." },
    { type: "choice", q: "She's got ten years of ___ with design systems.", options: ["experiences", "an experience", "experience", "the experiences"], answer: 2, explain: "experience = knowledge/skill → uncountable." },
    { type: "choice", q: "I've got ___ to finish before the demo tomorrow.", options: ["many works", "a lot of work", "a lot of works", "a work"], answer: 1, explain: "work (the activity) is uncountable." },
    { type: "fix", q: "I need some informations about the deployment process.", answers: ["I need some information about the deployment process."], explain: "information is uncountable — no plural." },
    { type: "gap", q: "All the equipment in our new office ___ (be) brand new.", answers: ["is", "was"], explain: "equipment is uncountable → singular verb." },
    { type: "gap", q: "Here's a useful ___ of information: the API has a rate limit of 100 requests per minute.", answers: ["piece", "bit"], explain: "Count uncountable nouns with a piece/bit of." },
    { type: "gap", q: "There was so much ___ (traffic) on the S8 this morning that I missed the stand-up.", answers: ["traffic"], explain: "traffic is uncountable — no -s." },
    { type: "gap", q: "Could I get ___ coffee, please? A flat white. (a/an/no article — write - for no article)", answers: ["a"], explain: "Ordering a cup → coffee becomes countable: a coffee." },
    { type: "fix", q: "Thank you for your feedbacks on my presentation.", answers: ["Thank you for your feedback on my presentation."], explain: "feedback is uncountable — no plural." },
    { type: "fix", q: "We've made many progresses on the redesign.", answers: ["We've made a lot of progress on the redesign.", "We have made a lot of progress on the redesign.", "We've made lots of progress on the redesign.", "We have made lots of progress on the redesign.", "We've made much progress on the redesign.", "We have made much progress on the redesign.", "We've made good progress on the redesign.", "We have made good progress on the redesign.", "We've made great progress on the redesign.", "We have made great progress on the redesign.", "We've made some progress on the redesign.", "We have made some progress on the redesign.", "We've made significant progress on the redesign.", "We have made significant progress on the redesign.", "We've made progress on the redesign.", "We have made progress on the redesign."], explain: "progress is uncountable: a lot of / much progress, never progresses." }
  ]
});
