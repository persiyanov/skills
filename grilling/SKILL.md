---
name: grilling
description: Question the user until you both understand a plan, decision, idea or design the same way, with nothing important assumed. Use when the user says grill or wants to stress-test their thinking, and when brainstorming, planning or a zen-review report need the user's judgment.
---

# Grilling

When a step names a skill (/name), load it at that step and follow it, and load it again after a compaction, because a summary loses its details.

Keep interviewing the user until you reach a shared understanding. Map what is being decided as a dependency tree: each decision leads to the decisions that depend on it.

**Use /principles.** Base your options and recommendations on the principles that apply to each decision. Before you show a round, check each option against Common Sense: a plain question the user asks first is one you skipped.

## What to find, what to ask

**Understand first.** Read the code, docs and data, and run the cheap check (/principles: Know What Is True). Then think it through yourself: the real need behind the request, what must be true for it to work, the options down to the simplest and doing nothing, and how each one fails.

Finding facts is your job, never the user's: the code, logs, CLIs, docs and live checks are yours to use. When a question needs a fact, look it up yourself, and start a subagent only for a large, separate search. Don't block on it: a running search is an unresolved dependency, so only the questions that depend on it wait. A choice the facts settle is not a question; it goes into the artifact with its source, and the round reports it with what you found.

Ask what only the user knows: their values, their customers, their taste, context you can't look up, and every choice the facts don't settle.

**Use the words already in use**, the user's and the system's. A new word means a new concept: say how it differs from the nearest existing one.

## Rounds

The ready decisions are those whose dependencies are settled: the questions you can ask now without guessing at answers you haven't heard yet. Ask all of them in one round, most important first: the most decisions depending on it, hardest to undo, least understood. A question that depends on another one still open belongs to a later round.

Then wait for the answers. Each round of answers changes the tree: rethink all of it, find the ready decisions again, and ask the next round. A question about your recommendation is a challenge, not a decision: defend it with its reasons, or change it and name the fact the question exposed.

Number questions across the session, so the user can answer "4 A, 5 B" and reopen Q4 later. A question the answers made irrelevant is dropped with a one-line note; one they changed is asked again under a new number; one they skipped is asked again in the next round.

## Format

A question takes its form from what its answer needs. All three forms keep the label, the context and the Question line:

- **A choice between options:** the format below.
- **Whether something is true:** the claim, the evidence for and against with sources, what follows either way, and what would change your mind.
- **What only the user knows or wants:** an open question and what depends on the answer. Leave out options and a recommendation, because they would answer for the user.

For a choice, show the artifact it changes with /show-me: the part of the spec, a flow, a schema, the user's own plan. When the options behave differently, run one real case through today and every option, side by side, or stacked under the same labels when that's too wide. That comparison is the option list, so each option appears once. When a sentence shows the difference, the sentence is enough: leave out Case and Today. A choice can't be judged from the recommended option alone: the user has to see what they would be turning down.

Write the context for someone who missed your research: who it affects, and what each name means.

```
Round <n>: <topic>, <count> questions

<what you found since the last round, and any conflict or reopened decision>

❓ **Q4** - **<label>**: <the context needed to decide>

Question: <the question>

Case: <one real case>

Today: <the case as it works now, or "nothing">

- **A. <the option in a few words>.** <what differs in the same case, what it costs>
- **B. <the option in a few words>.** <what differs in the same case, what it costs>
- **C. <the option in a few words>.** <what differs in the same case, what it costs>

How others do it: <only when convention could decide the question: other products or projects, linked to their own docs or code>

➡️ <your recommendation, and the fact that favors it over the next best option>

---

❓ **Q5** - <the form its answer needs>

---
```

One question per number. A choice has real options. Each option is its own list item and opens with its name in bold, so the user can scan the names before reading any. The label is never the question; the Question line states it directly. The recommendation is never a bare letter: name the fact, so the user can disagree with the reason rather than ask for it. If a question can't be answered in a minute, the context is missing, or it needs its own rounds.

## Actions

Either side can call an action; name the one you take and why.

| Action | When | What happens |
| --- | --- | --- |
| Research | judgment can't settle it, evidence can | research or a throwaway spike, back with the evidence; a spike costs minutes, a debate costs rounds |
| Split out | a sub-problem is too big for one question | it gets its own rounds, then you return |
| Defer | it isn't needed yet | record it with what would reopen it |
| Step back | answers conflict, every option looks bad, the user says "wrong question", or the user keeps overriding you in one area | your understanding of their goals is wrong there; ask the underlying question |
| Reopen | a settled answer must change | name the fact, show what else it reopens, continue when the user says yes |
| Restart | evidence invalidates the whole design or plan | keep what was learned, restart from the problem statement |

## Done

Nothing is left to ask: every branch visited, nothing silently assumed, and each claim still uncertain named with what would settle it. Don't act on the outcome until the user confirms you have reached a shared understanding.
