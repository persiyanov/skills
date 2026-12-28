# skills

Agent skills I use with Claude Code and Codex. Each folder is one skill: a `SKILL.md` plus any references it loads.

Install by cloning and symlinking a skill folder into `~/.claude/skills/` or `~/.codex/skills/`.

## Mine

| Skill | What it does |
|---|---|
| brainstorming | Turns a problem into an approved spec by grilling the user |
| planning | Builds an approved spec into ordered, verifiable PRs |
| zen-review | Reviews a change for correctness and shape, then fixes and verifies |
| distill | Questions each contract a design makes and proposes the smallest correct one |
| cut-state | Finds stored state that doesn't earn its place and removes it |
| positioning | Product positioning: segment, alternative, differentiation |
| design-knowledge | Standards for product UI in 27 guides: what must be true, why, what it protects, how it's checked, with sources; `rules.py` prints them by kind of part, task, guide or quality |
| design-review | Reviews a UI or a design in any medium through ten lenses in four groups (concept, simplicity, functional, craft), proves each failure, and lists them in fix order |
| designing | Designs UI with the user on a Paper canvas: research into how the best products do the job, a plan of small steps beside those references, then one step at a time, each shown as drawn options with a pick |
| writing | Writes and edits anything people or models read, from replies and messages to docs, skills, and landing pages. |

## Borrowed

Thanks to these authors. Most skills below are modified from the original; the linked upstream is the source of truth for theirs.

| Skill | Source | License |
|---|---|---|
| principles | [pstack](https://github.com/cursor/plugins/tree/main/pstack/skills) by Lauren Tan (poteto), heavily edited and extended | MIT |
| sharpen | [pstack](https://github.com/cursor/plugins/tree/main/pstack/skills) by Lauren Tan, via [backnotprop/bro](https://github.com/backnotprop/bro) | MIT |
| bro, readback, clean-room | [backnotprop/bro](https://github.com/backnotprop/bro) | No license upstream |
| grilling | [Matt Pocock's skills](https://github.com/mattpocock/skills) | MIT |
| writing-for-agents | [Matt Pocock's skills](https://github.com/mattpocock/skills/tree/main/skills/productivity/writing-for-agents), lightly edited | MIT |
| show-me | [HumanLayer skills](https://github.com/humanlayer/skills/tree/main/plugins/show-me) (ASCII diagrams instead of Mermaid) | MIT |
| humanizer | [Siqi Chen](https://github.com/blader/humanizer) | MIT |
| agent-browser | [Vercel Labs](https://github.com/vercel-labs/agent-browser) | Apache-2.0 |

If you wrote one of these and want it credited differently or removed, open an issue.
