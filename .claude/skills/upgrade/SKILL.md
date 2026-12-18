---
name: upgrade
description: Sentence upgrade practice. Generates weak sentences for the user to improve, then evaluates their answers. Use when the user wants to practice upgrading sentences.
user-invocable: true
---

# Sentence Upgrade Practice

This skill runs in two phases. Detect the phase from the arguments.

---

## Phase 1 — No arguments (or just `/upgrade`)

Generate an exercise: **6–8 sentences** to upgrade, drawn from realistic workplace contexts (performance reviews, incident reports, emails, team communication, presentations, stakeholder updates).

Cover a **mix of patterns** — label each sentence with its pattern in brackets:

| Pattern | Weak example | Direction |
|---|---|---|
| `[informal → professional]` | "There is a problem." | Raise register, remove casual phrasing |
| `[vague → specific]` | "I worked hard." | Add concrete detail, evidence, or result |
| `[blunt → diplomatic]` | "That's not my job." | Soften without losing meaning |
| `[negative → accountable]` | "We don't know why." | Own uncertainty, state next action |
| `[weak → confident]` | "I think maybe we could try..." | Remove hedging, use direct recommendation |
| `[passive → active]` | "Mistakes were made." | Name the subject, take ownership |
| `[aggressive → professional]` | "I already told you." | Neutral, non-accusatory phrasing |

**Rules for generating sentences:**
- Keep sentences short and realistic — one sentence each
- Mix easy and harder ones in each set
- Use contexts from previous lessons: performance reviews, incident reports, emails, technical decisions, presentations
- Do NOT show the ideal answer — only the weak sentence and its pattern label
- End with: *"Reply with your upgraded versions, numbered to match."*

**Example output format:**
```
Upgrade these sentences:

1. [vague → specific] "I helped the team with some issues."
2. [informal → professional] "The system is super slow right now."
3. [blunt → diplomatic] "You didn't read my message."
4. [negative → accountable] "We have no idea what caused this."
5. [weak → confident] "I was thinking maybe we should probably update the docs."
6. [aggressive → professional] "I already explained this twice."

Reply with your upgraded versions, numbered to match.
```

---

## Phase 2 — Arguments contain the user's numbered answers

Evaluate each sentence one by one. For each:

- **✅ Good** — explain what works specifically
- **⚠️ Partial** — note what's right, then suggest one improvement
- **❌ Needs work** — explain the issue clearly, show a better version

Format each evaluation like this:
```
1. ⚠️ Your answer: "I supported the team in resolving several technical blockers."
   ✓ Much better register than the original.
   → Consider adding a result: "...reducing deployment delays by two days."
   Ideal: "I proactively resolved several technical blockers, reducing deployment delays."
```

**End with:**
- A 2–3 sentence overall summary
- 1–2 patterns to focus on next time (based on where they struggled)
- An encouraging closing line

**Rules for evaluation:**
- Be honest — don't praise answers that are only marginally better
- Accept multiple valid upgrades — there's no single correct answer
- Flag when the user's sentence changes the meaning unintentionally
- Keep feedback concise — one or two lines per sentence, not a paragraph
