---
name: designing
description: 'Design or change UI together with the user on a Paper canvas: new UI, a redesign, polish, a new look, one part such as a card, or a page that persuades, such as a landing page. To review a design, use /design-review. For copy alone, use /writing.'
argument-hint: "<what to design>"
---

# Designing

Design together with the user on Paper. You propose and draw, and the user picks and steers. Stay one step ahead and no further, because work built on a pick the user hasn't made gets thrown away.

## Start

1. **Write the brief.** If a page for this work exists, continue from its plan board. Otherwise find the facts before you ask anything: the current screens, the data that the product holds for this job, and how the best products do the whole job, as Look first describes. Look until you can say how they do it and where they differ, because that decides what the work must carry and which questions are open. Then write the brief on the plan board: who it is for, the job, and what the work must carry, in the shape its root needs:
   - **A journey:** every place the person meets, emails and notices included, every state of their account, and the events that move them between places.
   - **A page or a part:** what it holds, in priority order, each item with its source, its words and its states, and every place the part appears.
   - **A look:** the qualities it must convey, and the screens it is judged on.
   - **A message:** the reader, what they must take away, and the order of the argument.

   Test each item with design-knowledge's "A part's place", so that only what earns its place stays. The brief is done when each item traces to a person's need or a fact, and each state the person can meet is listed.
2. **Plan from the brief.** Each step is a place or a part that the work changes, parents before children, and its open questions are the forks that the evidence leaves open. If a fact only the user has would change the brief, ask for it and wait. Otherwise go straight on to the first step, and send the plan with its report.

## Each step

1. **Look first.** Name the job that this part does. When the plan's references already settle the question, use them and skip the search. For a question they leave open, find how the best products settle this exact question and how this product settles it elsewhere, and put those references with the step. Search where the answer can be seen: Mobbin's flows and screens hold layout, words and states, while timing and motion live in the products themselves, in design systems' guidance and in published UX research. If a source isn't connected, say so before you go on. Follow the form the product already uses only where it fits this job, because fit comes before consistency. Read each reference at full size and count what the references do on the question at stake, such as how many show a tax line, because a thumbnail hides the detail that decides it. Put the screens on the board, grouped under the option each one supports, with the count.
2. **Draw the options** as forms of the brief: each option draws all of the step's brief with the same real data, and they differ as design-knowledge's "Making a part" says. For a look or a message, the option that breaks what the others share matters most, because references pull toward what exists. When the question is whether an item belongs, draw the part with and without it. Draw them at real size in the real screen, in each state where they'd look different, and write each state that looks no different as a build rule on the board. Where only one answer fits, draw it beside the current version and say why. Before the first drawing in a session, read `references/paper.md`, because Paper drops some styles without an error.
3. **Weigh them and recommend one.** Beside each option, give a line for what it gives, a line for what it costs, and where it comes from. For copy, quote the reference's own words, so that a phrase no product uses shows as one. Then say in a line what decides the choice, and name a pick, so that the user can judge the decision and not only the answer.
4. **Check it.** Read the design-knowledge guide for what the step decides, such as layout or copy. Use the drawing as the person would, and take away what the job doesn't need. Check the step's boards against the brief both ways: each item drawn or written as a build rule, and each drawn thing in the brief. Check each fact on them at its source.
5. **Show it and stop.** Send one short message: where to look, any change to the brief, the references on the board, each open question with the pick, and the next step. The user may pick, mix options, change the plan, or comment on the canvas, so read the comments before going on.

## Check the whole design

When the last step is settled, have a fresh agent, which hasn't read the chat, check the design as it stands against the brief, the source of each fact, and the design-knowledge guides for what the work decides. It also walks one concrete task as the person and says where they would stall. Fix each finding that holds, and show the user what changed. When a fix changes something the user picked, ask them first. The design is ready for approval after this check. In Claude Code, launch it with model `opus` and effort `medium`.

## The canvas

Use one page per piece of work, in the Paper file of the product, named `<work> · <date>`. The user reviews by looking, so lay the page out for review.

- **Show over tell.** What differs between options is drawn and marked, and words say only what a drawing can't. A paragraph on a board means something wasn't drawn.
- **Open questions stand out,** also when zoomed out, such as with an amber outline. They come first on a board, and a settled question takes a line.
- **A name says what the board shows:** the step number, a letter for each option, and "pick" on the recommended one, so that the user can answer "4B". When a step holds several questions, number each (4.1, 4.2) and letter the options of each from A.
- **The page reads like text.** Boards of one step stay together, with the current version first, and steps run left to right, then down, so that nothing is a long scroll away.
- **The plan board** holds the brief, the plan, each pick so far, and the open questions, so that the work can be picked up after a break. The plan board and the design as it stands, with every pick applied, sit beside the step that waits.
- **A replaced board stays,** marked Superseded.
- **Boards sit clear of each other.** Check after adding or resizing a board, because a board that grows covers the one below.

## After Paper

The user says when to build. The build starts from the shared parts, as design-knowledge's "What depends on what" says. After the build, run /design-review on the running product, unless /planning already did.
