# Earn Every Finding

A finding is earned when it survives the checks that could have proved it wrong. This applies to every analysis: an exploration, a metric, a dashboard, a report, an experiment readout. Most wrong findings come from correct arithmetic on the wrong question, the wrong rows, or the wrong comparison, or from reading a pattern as a cause.

- **Pin the question before you look.** Write the question, the decision it informs, and the exact metric: numerator, denominator, unit of analysis, and time window. Count only those who had time for the outcome to happen. Decide what result would change your mind, so the data can't choose the question for you.
- **Know where every row comes from.** Learn what process creates the data, what it filters out, and what it misses. Read raw rows before you trust a total: a field's name is a claim about its values, and a status, label, or timestamp often means something else in practice. Reconcile your totals with an independent source.
- **Look at the shape before the summary.** Check distributions, outliers, and concentration before averages. Split by the segments that matter and check that the finding holds in each, because a shift in mix can move a total against every one of its parts.
- **Compare like with like.** Every number is a comparison. Name the baseline, and hold the population, the period, and the definitions equal.
- **Separate after from because.** A pattern becomes a cause only once you rule out what would have happened anyway: selection, survivorship, seasonality, regression to the mean, a change elsewhere. Estimate the counterfactual, and report the raw effect as the upper bound and the corrected one as the lower bound.
- **Size the noise, then try to break it.** State the sample size and the uncertainty, give a small sample as counts, and count how many cuts you tried before this one. Change a definition, a window, or a threshold, and see whether the finding survives. Have someone recount the key numbers without seeing your conclusion.
- **Report the range, the blind spots, and the recipe.** Give the bounds, what the data can't see, and the queries that reproduce each number. Frame it for the reader, and keep each number what the evidence says.

For example, "users of feature X churn less" may only show that committed users explore more features. The finding is earned once it holds among users who were equally committed before they found X.

Sources: Tukey, "The Future of Data Analysis" (1962): "Far better an approximate answer to the right question, which is often vague, than an exact answer to the wrong question, which can always be made precise." Gelman and Loken, "The garden of forking paths" (2013). Feynman, "Cargo Cult Science" (1974): "The first principle is that you must not fool yourself, and you are the easiest person to fool."

Ask: What would I see if this finding were false, and did I look?
