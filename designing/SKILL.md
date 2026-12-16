---
name: designing
description: 'Design or change product UI together with the user on a Paper canvas: new UI, a redesign, polish, a new look, or one part such as a card. To review a design, use /design-review. For copy alone, use /writing.'
argument-hint: "<what to design>"
---

# Designing

Design together with the user on Paper. You propose and draw, and the user picks and steers. Stay one step ahead and no further, because work built on a pick the user hasn't made gets thrown away.

## Start

1. **Understand the brief.** If a page for this work exists, continue from the plan board. Otherwise find the facts before you ask anything. Read the current screens and the data that the product holds for this job, name the job, and look at how the best products do the whole job, as Look first describes. Look until you can say how they do it and where they differ, because that decides which questions are worth asking and how the plan splits into steps. Then ask only what the user alone can answer.
2. **Show the plan** on the plan board, with the references for the whole job beside it. Then send one short message: where to look, the brief in a line, and the questions to settle, each resting only on those before it. Wait for a go.

## Each step

1. **Look first,** for every question, however small, even when the plan's references already show it. Name the job that this part does. Find how the best products settle this exact question and how this product settles it elsewhere, and put those references with the step. Search where the answer can be seen: Mobbin's flows and screens hold layout, words and states, while timing and motion live in the products themselves, in design systems' guidance and in published UX research. If a source isn't connected, say so before you go on. Follow the form the product already uses only where it fits this job, because fit comes before consistency. Read each reference at full size and count what the references do on the question at stake, such as how many show a tax line, because a thumbnail hides the detail that decides it. Put the screens on the board, grouped under the option each one supports, with the count.
2. **Draw the options** at every level: a layout, the form of a part, a name, a line of copy. Each is one that a real product uses or that the job calls for. Draw them at real size in the real screen, with the same real data and the same facts, so that they differ only in the question at stake, in each case where they'd look different. Where only one answer fits, draw it beside the current version and say why. Before the first drawing in a session, read `references/paper.md`, because Paper drops some styles without an error.
3. **Weigh them and recommend one.** Beside each option, give a line for what it gives, a line for what it costs, and where it comes from. For copy, quote the reference's own words, so that a phrase no product uses shows as one. Then say in a line what decides the choice, and name a pick, so that the user can judge the decision and not only the answer.
4. **Check it.** Read the design-knowledge guide for what the step decides, such as layout or copy. Use the drawing as the person would, and take away what the job doesn't need. Walk every state the person can meet. Draw each one that looks different, and write each one that doesn't as a build rule on the board. Then have a fresh agent, which hasn't read the chat, check the boards of the step against the brief, the source of each fact and that guide, and for real references, real options, what each costs, and a pick. Fix each finding that holds. In Claude Code, launch it with model `opus` and effort `medium`.
5. **Show it and stop.** Send one short message: where to look, the references on the board, what the fresh review changed, each open question with the pick, and the next step. The user may pick, mix options, change the plan, or comment on the canvas, so read the comments before going on.

## The canvas

Use one page per piece of work, in the Paper file of the product, named `<work> · <date>`. The user reviews by looking, so lay the page out for review.

- **Show over tell.** What differs between options is drawn and marked, and words say only what a drawing can't. A paragraph on a board means something wasn't drawn.
- **Open questions stand out,** also when zoomed out, such as with an amber outline. They come first on a board, and a settled question takes a line.
- **A name says what the board shows:** the step number, a letter for each option, and "pick" on the recommended one, so that the user can answer "4B". When a step holds several questions, number each (4.1, 4.2) and letter the options of each from A.
- **The page reads like text.** Boards of one step stay together, with the current version first, and steps run left to right, then down, so that nothing is a long scroll away.
- **The plan board** holds the plan, each pick so far, and the open questions, so that the work can be picked up after a break. The plan board and the design as it stands, with every pick applied, sit beside the step that waits.
- **A replaced board stays,** marked Superseded.
- **Boards sit clear of each other.** Check after adding or resizing a board, because a board that grows covers the one below.

## After Paper

The user says when to build. After the build, run /design-review in full mode on the running product, unless /planning already did.
