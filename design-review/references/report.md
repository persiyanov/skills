# Report

Build the report from the findings file, in this order: the verdict, the sheets, the table, and what wasn't covered. A sheet is a screenshot with numbered marks and a note for each number. The user reads the sheets first, so they carry each finding that a screenshot can show.

```markdown
**3 findings from 3 causes: 1 Simplicity, 2 Functional. 1 unproven.** An owner can pay an invoice with a mouse, but not with the keyboard.

Target: Invoices page, 1280 px, light theme, signed in as an owner. No spec.

![Invoices, first rows](invoices-rows.png)

| # | Where | Problem | Proposed fix | Lens | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | Invoices, table | The Currency column says USD on every row, and each amount already has its $ sign | Drop the column | Less | open |
| 2 | Invoices, row status | An icon alone stands for "Overdue". The word shows only on hover | Write the word beside the icon | Words | open |
| 3 | Invoices, row menu (`ui/menu.tsx:40`) | Enter on the focused button does nothing, so Pay can't be reached by keyboard (WCAG 2.1.1) | Open the menu on Enter and Space | Access | open |

## Unproven

- **4. A long customer name may push the amount off the row.** A 60-character name in the test account would settle it.

## Not covered

- Screen reader: this machine has none.
- Do owners look for invoices by date or by customer? Five owners asked to find a past invoice would settle it.
```

## The verdict and the table

- **The verdict** says that the target passes, with no confirmed finding, or how many findings in which groups, from how many causes. Then it says whether each person can do their job.
- **The table lists every confirmed finding,** in fix order: Concept, Simplicity, Functional, Craft, and within a group, the cause that reaches most parts first. The number is the finding's number everywhere: in the sheets, the table and later replies.
- **Where** is the place it shows, and the file and line or the shared part where its cause sits, when that differs. A failure in a shared part is one row that names every place it appears.
- **Problem** says what happens, with the proof its lens asks for. For a change, say whether the change brought it.
- **Proposed fix** is one line that names the change at the cause. Weigh the fixes against each other and the whole design, because they may be built together. For a Concept finding, give the direction and say that it needs /designing.
- **Status** is `open`, or `fixed` once a fresh subagent has found that the fix holds.

## The sheets

Make each sheet with `scripts/annotate.mjs`, whose header describes its input, and then screenshot the page that it writes. Its boxes are measurements: `getBoundingClientRect` in a running app, taken with the page as it was for the screenshot, or the node's place in its frame on Paper.

- **After a review:** one screenshot, where each note holds the problem and its proposed fix. Nothing has been built, so there is no "after".
- **After the fixes are built and hold:** the same screen before and after, side by side, with the problem under the first and what changed under the second. Take the second in the same state, window and data as the first. Word its notes as what the screen shows now. For a part that went, mark the place it left. A fix that didn't hold stays off the pair and `open` in the table.

In both:

- One sheet for each screen and state, with up to five marks. For more, crop to one part at a time, because the user sees the sheet scaled down in a chat.
- A note is one or two short sentences for each side, and the table holds the rest.
- A finding that a screenshot can't show, such as a keyboard failure, a missing step or a slow animation, is in the table only. So is a Concept finding.
- Look at each sheet before you send it: each box is on its part, and no number covers what it points at.
- Put the images in the reply itself, above the table. When the design is on Paper, also say which frame each sheet shows.
