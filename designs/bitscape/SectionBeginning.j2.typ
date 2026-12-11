{#
  The title of a section in small spaced capitals, as the website labels its parts, and a hairline from it to the
  margin. The rule takes its thickness and its grey from the design; the title, the colour of the text.
#}
{% set section_title = '#context {'
  ~ ' let config = rendercv-config.get();'
  ~ ' let rule = config.at("section-titles-line-thickness") + config.at("colors-section-titles");'
  ~ ' text(fill: config.at("colors-body"), tracking: 0.16em, weight: "regular", upper[' ~ section_title ~ ']);'
  ~ ' h(0.9em);'
  ~ ' box(width: 1fr, height: 0pt, place(dy: -0.3em, line(length: 100%, stroke: rule)))'
  ~ ' }' %}
{% include "typst/SectionBeginning.j2.typ" %}
{#
  Sections of bullets, such as the research interests, are set in two columns: their list is laid out as a table
  (not a grid, whose second column the design styles as dates), closed by `SectionEnding.j2.typ`.
#}
{% if entry_type == "BulletEntry" %}
#[
#show list: it => table(
  columns: (auto, auto),
  stroke: none,
  inset: 0pt,
  column-gutter: 3em,
  row-gutter: 0.75em,
  ..it.children.map(item => par(justify: false, hanging-indent: 1em, box(width: 1em, pixel) + item.body)),
)
{% endif %}
