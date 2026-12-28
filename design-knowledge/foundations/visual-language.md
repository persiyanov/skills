# Visual language

Covers the product's look as a whole: the few choices that hold on every page, such as how large and dense the text and spacing are, how much weight and color separate levels, how soft the shapes are, how surfaces sit, and how much color there is; where those choices come from; and whether the look is the product's own. How each primitive, component and page uses them is covered by the other style guides. Not covered here: logos, brand marks, illustration and marketing imagery.

The rules come in two groups: a rule for every level, then a rule for pages.

## Every level

### 1. The look follows from the product's ranked qualities

The product's look is a few choices made once for the whole product, and every page holds them. Each choice serves one of the qualities that the product's standards rank, the ones people should notice in this product and not in others, and the choices pull the same way. Where a choice leaves what most products do, the quality it serves says why.

- **Why:** qualities that a product names for itself, ranked, are what tell a team whether a design is good for this product rather than good in general (Interface Craft, "Facets of Quality"). A look whose parts follow different ideas looks like a mix of component libraries rather than the work of one designer (Interface Craft skill, "Design Critique"), and a rule of the look, such as which controls get a shape, holds only if every control follows it (Interface Craft, "Style Details").
- **Applies when:** the look of a product's interface, except a second register that the product's standards set apart, such as its marketing site.
- **Protects:** coherence
- **Check:** measure the rendered pages: the text sizes and weights in use, the spacing inside and between groups, the corner radii, how surfaces are set apart, and the colors with how much of the screen each covers. For each choice, name the ranked quality it serves. A choice no quality explains fails, and so do two choices that pull against each other, such as a quality ranked "calm" beside five weights and a saturated color on every row. Then compare one component everywhere it appears, on one page and across pages: a different look for the same job fails, even when the design system holds both, because a system can be a mixture too.
- **Fail:**
  - a side panel whose parts come from three pages, each bringing its own text sizes and surface styles;
  - a palette taken from one product and a type scale from another, with no quality that joins them.
- **Pass:**
  - a product ranked calm first that separates levels by size and a muted gray rather than by weight, and keeps one accent for one job;
  - a product ranked precise first that sets every amount in equal-width figures and draws charts only from recorded values.

## Page

### 2. The look is the product's own

No screen could pass for another product's with the logos hidden, and no set of values comes whole from one product: its palette, its type, its shapes, or the way its surfaces sit. The product follows the conventions that most products share, such as where a pager goes or what a checkbox looks like, because people already know them. It leaves what is typical only where one of its ranked qualities asks for it, and stays typical enough to read at once.

- **Why:** people prefer a design that is new while it still looks typical of its kind, and novelty that breaks typicality loses them (Hekkert et al. 2003). A look shared with competitors is a weak way to be recognized, and a choice made for its obvious meaning, such as green for sustainability, is often the one competitors made too (Romaniuk 2025). A first idea tends to repeat the examples a designer has just seen (Jansson and Smith 1991), so a look drawn after studying one product often comes out as that product. A coding agent asked for a page with no direction falls back on a few default styles, and naming them works better than asking it to avoid a generic look (Anthropic, "Prompting Claude Opus 5.5").
- **Applies when:** the main pages of a product's interface, except conventions that most products share.
- **Protects:** coherence
- **Check:** put each main screen beside the same screen of each product in the product's standards, at the same size, with logos and names hidden. A screen that someone who knows those products could take for one of them fails. Then trace each set of values to where it came from: one copied whole from a single product fails. A value that leaves the common default with no ranked quality behind it fails rule 1.
- **Fail:**
  - three directions for a redesign, each with one reference product's palette, type and panels;
  - a main button in another product's signature color and shape, picked because that product looks good;
  - an agent's default styles with no ranked quality that asks for them: a cream or off-white background, one italic or serif word in a headline, numbered "01 / 02 / 03" section labels, monospace labels, pill buttons everywhere, or a colored stripe down a card's edge that carries no meaning.
- **Pass:**
  - a gray scale tinted with the hue of the product's own logo;
  - a pager in the usual place, beside a type scale and a shape system that no single product uses.
