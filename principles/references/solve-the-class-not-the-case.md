# Solve the Class, Not the Case

A rule, a fix, or a heuristic must be right for the cases you haven't seen, not only for the ones in front of you. A rule fitted to a few examples is right on those examples and wrong on the rest, and each new failure invites one more patch.

- **Name the known problem it is an instance of.** Most tasks are a case of a problem that a field has already studied, such as sentence boundary detection, deduplication, or retry with backoff. Find the field's standard method and start from it.
- **Name the process that makes the cases.** Before you write the rule, write how the cases come to exist: what the vendor does to the data, which code path produces the bug, what users actually type. Check that description against the whole population, not only the sample that started the work.
- **Derive the rule from that process or from a known convention.** Each condition and each exception names a class of cases, with its reason: "a period between two capitals is inside an acronym". Values from the examples, such as a letter, a word, a customer, or an error string, stay in the tests.
- **Find where the answer is already known, at scale.** For example, take clean copies of the data and damage them the way the process does. Measure there.
- **Measure on cases you didn't build the rule from.** Report both kinds of error, with their ranges, for each segment that matters, and read every error.
- **Weigh the two kinds of error.** When the rule is unsure, choose the action that does the least damage.

Signs of a rule fitted to its cases: a condition that names a value from the examples; a test whose only input is the reported case; a score that improves only on the sample you tuned on; one patch per round of feedback.

For example, Up2Data deleted the line breaks in members' Abouts. A rule fitted to 299 Abouts put a break back before "I" and "A". The process view showed that Up2Data deletes all of an About's breaks or none, and that 1.8 million stored Abouts with their real breaks, damaged the same way, give a free answer key. The task was also a known one, finding where lines and sentences end, which the field solves with a model trained on such a key rather than with hand-written rules.

Sources: Hastie, Tibshirani and Friedman, "The Elements of Statistical Learning", chapter 7 (model assessment on held-out data). Kiss and Strunk, "Unsupervised Multilingual Sentence Boundary Detection" (2006).

Ask: Which known problem is this, what process produced these cases, and how do I know my rule is right on the ones I haven't seen?
