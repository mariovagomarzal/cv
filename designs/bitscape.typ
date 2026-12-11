// The rules of the design that its options cannot express, after bitscape's pages.

// Strong text is the title of an entry, set a little larger rather than bold: EB Garamond is set without bold.
#show strong: it => text(size: 1.12em, it.body)

// The dates and locations are quiet: italic and muted, smaller, with old-style figures.
#show grid.cell.where(x: 1): set text(style: "italic", size: 0.9em, fill: rgb("#797979"), number-type: "old-style")

// Links keep the colour of the text, underlined with a thin rule in the grey of the rules.
#show underline: set underline(stroke: 0.4pt + rgb("#b0b0ae"), offset: 2.4pt)

// The bullets are a single square pixel, the unit of the land.
#let pixel = box(width: 0.27em, height: 0.27em, fill: rgb("#5f5f5f"), baseline: -0.22em)
#show list: set list(marker: pixel, body-indent: 0.6em)

// The external link icon is the arrow that marks the links that lead away on the website: two strokes, drawn in.
#import "@preview/fontawesome:0.6.0": fa-icon-map-common
#show fa-icon-map-common.at("external-link"): box(
  width: 0.62em,
  height: 0.62em,
  baseline: -0.05em,
  {
    let s = (paint: rgb("#797979"), thickness: 0.45pt, cap: "round", join: "round")
    place(line(start: (12%, 88%), end: (88%, 12%), stroke: s))
    place(line(start: (30%, 12%), end: (88%, 12%), stroke: s))
    place(line(start: (88%, 12%), end: (88%, 70%), stroke: s))
  },
)
