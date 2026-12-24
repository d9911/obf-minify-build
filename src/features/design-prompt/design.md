# Design: before and after in two colours

Apply this design to the interface I describe next. If I have not described one yet, ask me what to build. Keep the existing behaviour and texts of the project; change only the presentation. Source: https://d9911.github.io/obf-minify-build/

## Idea

The page is about one change: long code becomes short. Violet always means the source, blue always means the result, on every strip, panel and table. The first screen holds a working tool, not a picture of it. Two strips above the panels are as wide as the code is large, so the saving is seen before it is read.

## Colours

| Use | Light | Dark |
| --- | --- | --- |
| ground | `#f3f6fc` | `#182132` |
| text, thick outlines | `#182132` | `#eef3fb` |
| quiet text | `#46536b` | `#b4c1d6` |
| lines | `#c3cee0` | `#3d4c66` |
| source, field and strip | `#ecd6f1`, `#8b3b9b` | `#46294f`, `#dfa6ea` |
| result, field and strip | `#c6e2fb`, `#14609f` | `#17446b`, `#90caf9` |

The theme follows the system. No gradients and no shadows; the only gradient is inside the project icon.

## Typography

- Onest for all texts, JetBrains Mono only for code and file names. Both are SIL OFL; host them with the project.
- Title `clamp(2.25rem, 7.2vw, 5.5rem)`, weight 760, tracking -0.03em, line height 1.02. Section titles `clamp(1.8rem, 3.6vw, 2.75rem)`. Body 1.0625rem, code 0.9375rem. Sentence case.

## Layout

- One left edge, up to 78rem wide, sections 4 to 7rem apart. Square corners, 2px outlines on controls, 2px gaps between coloured fields.
- Order: title, one paragraph, the command with a copy button, the tool, then file names, features as plain text in columns, options, notes.
- On a phone the panels stand one above the other and the options table turns into a list.

## Motion

Only the strips move: the width changes for 0.35s after an edit. Reduced motion turns it off.

## Accessibility

Text contrast of at least 4.5:1 in both themes, targets of 44px, visible focus, a name for every control.
