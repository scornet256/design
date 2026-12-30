---
version: alpha
name: simoncor.net
description: A tiling Linux desktop as a website. Calm and readable, dark or light, with real shell commands as optional decoration.
colors:
  primary: "#5e8ee6"
  secondary: "#70b4ff"
  border-active: "#7aa2f7"
  on-primary: "#0a0d14"
  background: "#0a0d14"
  surface: "#141925"
  surface-raised: "#2c3444"
  surface-hover: "#3d4760"
  text: "#ffffff"
  text-soft: "#c8d0e0"
  text-muted: "#aeb8cc"
  text-faint: "#8491ab"
  success: "#a6da95"
  warning: "#f5a97f"
  highlight: "#eed49f"
  error: "#ed8796"
  light:
    primary: "#3564c7"
    secondary: "#0b58f3"
    border-active: "#3564c7"
    on-primary: "#e9edf6"
    background: "#e9edf6"
    surface: "#ffffff"
    surface-raised: "#dde2ee"
    surface-hover: "#b4bccd"
    text: "#0a0d14"
    text-soft: "#2c3444"
    text-muted: "#434d63"
    text-faint: "#5f6a82"
    success: "#2d771e"
    warning: "#af4809"
    highlight: "#975a09"
    error: "#c50e36"
typography:
  display:
    fontFamily: Maven Pro
    fontSize: 46px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.02em
  subject:
    fontFamily: Maven Pro
    fontSize: 19px
    fontWeight: 700
    lineHeight: 1.35
  data-title:
    fontFamily: Maven Pro
    fontSize: 17px
    fontWeight: 700
    lineHeight: 1.35
  body:
    fontFamily: Maven Pro
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: Maven Pro
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.6
  small:
    fontFamily: Maven Pro
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.6
  code:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.6
rounded:
  sm: 4px
  md: 6px
  lg: 8px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  gap: 16px
  lg: 24px
  gap-mobile: 10px
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease
  surface-enter:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
components:
  block:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    padding: 24px
  bar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-soft}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    height: 52px
  tab-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.lg}"
    height: 36px
  button:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: 16px
    height: 38px
  button-hover:
    backgroundColor: "{colors.surface-hover}"
    textColor: "{colors.text}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    height: 38px
  button-primary-hover:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-primary}"
  button-danger:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.error}"
    rounded: "{rounded.md}"
    height: 38px
  button-danger-hover:
    backgroundColor: "{colors.error}"
    textColor: "{colors.on-primary}"
  choice:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text-soft}"
    rounded: "{rounded.lg}"
    padding: 4px
  field:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    height: 46px
  prompt:
    textColor: "{colors.text-muted}"
    typography: "{typography.code}"
  hash:
    textColor: "{colors.highlight}"
    typography: "{typography.code}"
  number-box:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: 12px
  small-bar:
    backgroundColor: "{colors.surface-raised}"
    rounded: 2px
    height: 4px
  help:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.text-soft}"
    rounded: "{rounded.full}"
    size: 18px
  tag-live:
    textColor: "{colors.success}"
    rounded: "{rounded.sm}"
  tag-notice:
    textColor: "{colors.warning}"
    rounded: "{rounded.sm}"
---

# Design

## Overview

The look of [simoncor.net](https://simoncor.net), [pacer.simoncor.net](https://pacer.simoncor.net) and the Pacer app: a
tiling window manager (Hyprland with Noctalia) as a website. A bar at the top, and tiles below it, dark at first and
light for who likes that.

It is made by someone who likes the terminal, for people who may never have seen one. So the terminal is decoration and
humour; everything needed to use the page is in plain words. Without knowing a single command, you must miss nothing.

Calm, technical, friendly. Dense enough to be useful, never crowded.

This file holds the rules. `css/style.css` has them as CSS to copy, `@example.html` shows every part, and
`@reference/readme.md` lists pictures of the real sites and the icons. Where a picture and a rule differ, the rule wins.

## Colors

Dark is the default, and every page works in light as well. The tokens at the top level are the dark ones (the palette
`noctalia`), those under `light` have the same names and jobs (`noctalia-light`). Design and check both.

The page is `background`, tiles and the bar are `surface`, buttons and borders `surface-raised`, and `surface-hover` is
for what is under the mouse. In dark, tiles are lighter than the page; in light they are white on a grey-blue page. The
page ends in a low glow of `primary` and `warning` at the bottom, like a horizon.

- **primary**: the one thing that is active or most important: the open tab, the main button, the focused tile.
- **secondary**: links, icons, and hovering something primary.
- **success**: it works, it is live, it is new.
- **warning**: a notice, a demo, the flags of a command.
- **highlight**: commit hashes and found text.
- **error**: errors, buttons that destroy something, and the finish of a route. Nothing else is red.

Text on a coloured ground is always `on-primary`: nearly black in dark, nearly white in light. On `surface-raised` text
is `text`, `text-soft`, `text-muted` or `error`: the other colours are too faint there. Use `text-faint` only for things
nobody has to read. Colour is never the only signal: there is a word or an icon as well.

The other colours of a palette, such as `--mauve`, `--teal` and `--pink`, are decoration for categories, such as
topics or folders. The name of the category always stands beside it. In a tile that shows statuses, green, yellow,
peach and red are only for statuses, and there `--mauve` is planned work, see *Status*. Another tile may use the first
three for categories when it needs them, as long as it clearly shows things that are not a status. Red is never for a
category, in any tile. Don't put colours that look alike next to each other, such as `--peach` and `--rosewater`, or
`--primary` and `--lavender`.

The visitor picks a palette in the bar, and the site remembers it. There are ten, in `css/palettes.css`:

- **Dark:** noctalia, macchiato, midnight, mocha, nord, tokyonight.
- **Light:** noctalia-light, dawn, gruvbox, latte.

The two noctalia ones are the reference. The others are themes people know, with their own colours, and some of their
accents have less contrast. So never write a hex value in a component, only variables. Their names are those of
[Catppuccin](https://catppuccin.com):

| Token | CSS variable |
| --- | --- |
| `background`, `on-primary` | `--crust` |
| `surface` | `--base` |
| `surface-raised`, `surface-hover` | `--surface0`, `--surface1` |
| `text`, `text-soft`, `text-muted`, `text-faint` | `--text`, `--subtext1`, `--subtext0`, `--overlay1` |
| `primary`, `secondary`, `border-active` | `--primary`, `--secondary`, `--border-active` |
| `success`, `warning`, `highlight`, `error` | `--green`, `--peach`, `--yellow`, `--red` |

## Typography

Two typefaces, served by the site itself (`fonts/`), never from a font service.

- **Maven Pro** for everything people read.
- **JetBrains Mono** only for what is really from a terminal: prompts, commands, code, hashes, columns that line up.

Titles are large and bold, 30 to 46 px depending on the screen; those of tiles with data are 17 px. Body text is 16 px
and at most 78 characters wide. Nothing people have to read is smaller than 13 px, except the one word in a tag. Numbers
that change or stand below each other use `font-variant-numeric: tabular-nums`.

## Layout

At most 1440 px wide, in the middle. `gap` is the only distance between tiles, and between the tiles and the edge.

- The bar stays at the top while scrolling, and the page fades out behind it. Its middle is really in the middle of the
  page.
- A refresh leaves the page where it was: `overflow-anchor: none`, as the tiles move a little when they come in.
- A page has one or more tiles. On a wide screen a main tile can have a narrower column beside it.
- Below 1000 px everything is one column. Below 760 px the bar has icons only and `gap` becomes `gap-mobile`.
- When the bar is short of room, its middle goes first, then the words beside icons. Check the widths just above 760 px
  and a phone of 360 px as well.
- Four equal things stand 2 by 2, not 3 and 1.
- Keep the space of the scrollbar free, so that pages do not jump.
- A date and its time stay on one line, also on a phone. Other things move down first.

## Elevation & Depth

Flat. A tile has a 2 px border and a faint, small shadow. The tile under the mouse, or with the keyboard focus, gets
`border-active`, and only one tile has it, like the active window. Only what floats above the page (menus, dialogs) has
a larger shadow.

## Shapes

`lg` for tiles, the bar and menus; `md` for buttons, fields and rows; `sm` for tags. Circles only for dots and
swatches. Icons are line icons of one set (`reference/svg/icons/`, on a grid of 24 with a line of 1.8). They are 17 px,
or 22 px in a list, in the colour of the text or in `secondary`.

## Motion

Short, and only as an answer to something. Colours change in 150 ms, a tile fades in within 180 ms. Nothing loops,
except the cursor of the prompt. Live data may move, when every movement is something that really happened. With
`prefers-reduced-motion` nothing moves.

A setting is applied where it is, without loading the page again.

## Voice

Written in plain, short English, as you would tell a friend.

- **Titles**, names of settings and whole sentences start with a capital: "Backup and restore", "Clock".
- **Tabs, choices, labels of numbers and statuses** are lower case: "runs", "24 hours", "average pace", "up to date".
- **The app and the website** use the same word, with the same capitals. What is "runs" on one is "runs" on the other.
- **Buttons** are lower case and say what they do: "export data", "delete my profile". Never "OK" or "Submit".
- **One word for one thing**, everywhere: the button, the text and the documentation. What users see is not named after
  how it is stored.
- **Destroying something** asks first. The question names what goes away and also what stays: "The runs in the app on
  your phone stay."
- **Errors** say what happened and what to do now, without codes and without blame.
- **Empty places** say what will be there, and how to get it there.
- **Numbers** that are shown twice are equal. Units, clock and date order follow the choice of the visitor.
- **Humour** lives in the commands, never in errors or warnings.

## Components

All of these are in `@example.html`.

- **Tile** (`block`): a title with a line below it, then the content. Every tile with a title on the same page has that
  line, or none has. A tile with data has a small title without a line, see *Data*. That title, a large number, and the
  name of what the page is about, such as a profile or a run, do not count here. A prompt may stand above the title.
- **Prompt**: optional. It suits a page to read; leave it out where room is short or numbers matter most, such as a
  dashboard. On a website every tile of a page has one, or none has; for an app, see *Apps*. It is `guest@bastion:~ $`
  with a command that fits what is in the tile, and that exists: `git log` for a history, `localectl set-locale` for
  units, `rm -r ~` for deleting a profile. Flags are in `warning`. Screen readers skip it, as the title says the same.
- **Palette**: a button in the bar with three dots in the colours of now, and a panel with every palette in its own
  colours. It stays open after a choice, to compare. `js/palette.js` does the work.
- **Bar**: tabs on the left, the place where you are in the middle, tools on the right. Logging out is on the far right.
- **Version**: the first of the tools in the bar of something that has releases: the branch icon and the version, such as
  `v1.2.0`, in `subtext0`. It links to the source code. Without releases the word "source" stands there. Below 760 px only
  the icon stays. Its name for screen readers has the visible text in it: "source code, v1.2.0", or "source code".
- **Button**: normal, primary (at most one per tile) and danger. A button that destroys something stands apart, next to
  the way to save it first: "export data" beside "delete my profile".
- **Choice**: two to four options in one strip instead of a menu, when there is room.
- **Things**: a list of rows with an icon, a name, a small line and a button on the right, with a line between the rows.
- **Git log**: things that happened over time, as commits on a rail, with a hash, tags and a subject.
- **Plus list**: what is good or new, as a list with a green `+` like in a diff.
- **Tag**: a word of 12 px in a colour, on 14% of that colour. It stands on a tile, not on the page itself.
- **Help**: a small round "?" right after a title, for what you need to read once, such as what the colours of dots
  mean. It opens below the "?" on hover, on a tap and with the keyboard, and stays open while the mouse is on it.
  Without it the page still makes sense: what everybody needs, warnings and errors are never in there. At most one per
  tile, with a few short lines and no title of its own. A legend goes here, not below a graph.
- **Demo**: when what a page shows is made up, the tag "demo" in `warning` stands in the bar, right after the tabs, on
  every page and at every width. Never a banner. The tag is a button that opens a text like *Help* does: that it is made
  up, what happens to what you change, and how to get to the real thing, if there is one. With real data there is no tag.
- **Dialog**: the question, then the buttons on the right, with the way out first.

## Data

Numbers, graphs, maps and dashboards. A tile with data has a title of 17 px, bold, without a line below it.

### Large numbers and boxes

- **Large number**: one on a page, or two equal ones that belong together, with the unit smaller in `text-muted`.
- **Number boxes**: the label of 13 px in `text-muted` above, the value of 20 px and bold below it, on `background`.
  Three in a row, or 2 by 2.

### Bars

What the tile is about decides the size. All bars are `primary` and start at zero.

- **Big bars**: the bars are what the tile is about, such as the distance per week. The value stands above each bar, with
  fewer digits when there is little room. A period without anything has no value.
- **Medium bars**: the bars support another number on the tile, such as the requests per hour below the requests of now.
  They are low, close together and without values; hovering shows those. Only the first and the last moment have a label.
- **Small bars**: a bar of 4 px in a row of a table, on a track in `surface-raised`. The highest row is full.
- A period that is not over yet is drawn at 45%, so that it does not look like a bad one.

### Days

One dot per day, such as 90 days of a service, in a row of 26 px high. A good day is small and quiet, so that a day with
something stands out, and the days can be counted. The colour says why, the shape says what people noticed:

| Day | Colour | Shape |
| --- | --- | --- |
| available | `success` at 70% | dot of 6 px |
| slow | `warning` | pill of 15 px high |
| down | `error` | pill of 26 px high |
| planned, available | `--mauve` | ring of 8 px |
| planned, down | `--mauve` | pill of 26 px high |
| not checked | `text-faint` | speck of 2 px |

- The worst of a day wins, in this order: down, slow, planned and down, planned.
- The value of a day replaces the total beside the name, on hover, on a tap and with the arrow keys: "11 December · down
  22 min". No box covers the dots, and
  the day itself gets a ring in `text`.
- On a phone there are fewer days instead of smaller dots: 30. The total is about the days that are shown.
- The "?" of the title shows the same shapes with their words. Below the last row are only the first and the last day.

### Status

- The words are "available", "slow", "down", "planned" and "not checked", the same everywhere. A tag stands beside the
  name of everything that is not available; planned work that is down has two, "planned" and "down", both in `--mauve`.
- The state of now is a large title with its icon in a circle of 14% of the colour: a check, an exclamation mark, a
  cross, or a wrench for planned work.

### Line graphs

- One line of 2 px per graph, in `primary`. Below it at most a fill of 10%, and only where zero means something.
- Three or four grid lines in `surface-raised` at round numbers, with labels of 13 px in `text-muted`.
- Better is up, so the axis of a pace runs the other way. A range has a smallest size, so that noise is not a mountain.
- No data is a gap: never a straight line, never zero. A break is a band in `surface-raised` at 55%, behind the grid.
- Graphs of the same thing stand below each other, with one crosshair through all of them that also moves the dot on
  the map. It works with the mouse, a finger and the arrow keys. The value of that moment replaces the average in the
  head of the graph, so that no box covers the line.
- In a row of a table a line of 1.8 px in `secondary` is enough, without axes.
- On a phone a graph is at least 150 px high, and gets fewer labels instead of smaller ones.

### Colours of data

One series is always `primary`. A second meaning is `warning`, such as walking or refused. `success` says that it worked,
or marks the start of a route, with its finish in `error`. There is always a word or a shape as well.

- **Status dots**: filled is available, hollow is not checked, and next to a red one stands "down".
- **Legend**: behind the "?" of the title, see *Help*. Only when the colours are the point of a map, two or three entries
  may stay on it.

### Maps

- A map fills its whole tile. The title floats on it at the top left, with its "?" beside it, and is a data title of
  17 px like any other. What the map needs decides its form:
  - **Plain text** on a quiet map, with only land and water.
  - **In a box** on a busy map, with streets and names: `surface`, a border of 1 px in `surface-hover`, and `md`.
- A route, or another point that matters, does not start below the title.
- Every colour comes from the palette, and changes with it. The source of the map is credited.
- Land and water have a contrast of at least 1.3 to 1 in every palette. The greys of a light palette are too close
  together for that; `text` at 20% over the other colour works in all of them.
- A route has a contrast of at least 3 to 1 with the ground, or an edge in `surface`.
- Two kinds of line on one map also differ in form, such as dashes, because their colours can be equally light.

### Dashboards

A page that is watched instead of read. It fills the screen without scrolling, and below 1240 px it becomes a normal
page. A row that does not fit whole is left out, with a link to all of them where there is such a page.

### Screen readers

A graph has a name with its average in it, a bar has its period and its value.

## Apps

An app on a phone is the same desktop on a small screen: the same colours, type, tiles, icons and voice. Where a rule
here differs from one above, this one wins. The pictures are in `reference/app/`.

### The phone comes first

- Switches, dialogs, sheets, the keyboard and the back gesture are those of the system, in our colours and shapes.
- Dark, light or as the system has it: noctalia and noctalia-light, without the other palettes. Never the colours of the
  wallpaper.
- Text grows with the text size of the phone, so nothing that holds text has a fixed height.
- Draw behind the status bar and the navigation bar, but let no text or button end up below them.

### Colours in Material

An Android app sets the tokens once, in its theme, and uses only the names of Material after that.

| Token | Material 3 |
| --- | --- |
| `background` | `background`, `surface`, `surfaceContainerLowest` |
| `surface` | `surfaceContainerLow`, `surfaceContainer`, `surfaceContainerHigh` |
| `surface-raised` | `surfaceContainerHighest`, `surfaceVariant`, `secondaryContainer`, `outlineVariant` |
| `text`, `text-muted`, `text-faint` | `onSurface`, `onSurfaceVariant`, `outline` |
| `primary`, `secondary`, `success`, `error` | `primary`, `secondary`, `tertiary`, `error` |
| `warning`, `highlight`, `border-active` | no match: an own set beside the theme |

### Sizes

- One column. A tile takes the whole width, with `gap-mobile` around it and 16 dp inside; its parts are 12 dp apart.
- Corners are 8 dp for tiles, bar, dialogs and strips, 6 dp for buttons, 4 dp for tags. The border of a tile is 2 dp.
- Everything to press is at least 44 dp high; the main button of a screen is 56 dp and as wide as it can be.
- A choice takes the whole width of the tile, with options of equal width. Two buttons that belong together share a row.
- Leave room at the end of a page, so that the bar never covers the last line.
- A long list stays one tile, however far it scrolls.

### Bar

- The bar floats at the bottom, within reach of a thumb, and stays there while scrolling.
- Three to five tabs, each an icon. Only the open tab has its name beside it, on `primary`.
- What belongs to one moment, such as buttons for selected rows, lies over the page. It never moves what is below it.

### Commands

- At most one prompt on a screen, at the very top: `ls -l --group-by=month` above the runs, `git show` above one run.
- The other tiles have only their title, and a page of settings has no prompt at all. On a wide page it is decoration;
  in one narrow column it is clutter.
- A screen that is used while moving has none.

### Touch

- A tap on a tile gives it `border-active`, as a click does on the website. Scrolling does not, and what is inside the
  tile still gets the tap.
- There is no hover, so nothing may only show up on hover. A press shows the ripple of the system.
- Long press selects a row. What a swipe does can also be done another way, such as by selecting the row first.
- What cannot be undone while moving, such as stopping a run, is held down instead of tapped, and the button says so.

### While moving

- One large number in the middle, readable at arm's length and in the sun. At most a few smaller ones below it.
- No small text, no tiles to scroll through, and no choices.
- Each phase has a colour and a word: never the colour alone.

### Numbers

Maven Pro has no digits of equal width, so `tabular-nums` does nothing. Give each digit of a running clock the room of
the widest one, and let a screen reader read the whole number.

### Notifications and widgets

They belong to the system: use its templates, with our icon, `primary` and our words. The number that matters comes
first.

### One product

- The app and its website have the same names for tabs, titles, settings and buttons, with the same capitals, and show
  the same numbers for the same run.
- The icon of the app is the favicon of the website.
- Permission is asked at the moment it is needed, after a sentence that says what for. The app works without it where it
  can.

## Do's and Don'ts

- Do give every screen a way back to where you came from.
- Do make everything work with the keyboard, with a 2 px outline in `primary` around what has the focus.
- Do keep a contrast of at least 4.5 to 1 for text, in noctalia and in noctalia-light. The other palettes
  keep their own colours.
- Do serve everything yourself: no fonts, scripts or trackers from others.
- Don't put a second bar or a footer at the bottom of a website. What it would say, such as the version and the link to
  the source, belongs in the bar at the top. An app on a phone does have its bar at the bottom, see [Bar](#bar).
- Don't draw the buttons of a window (red, yellow and green dots) or other fake desktop parts. The bar and tiles say enough.
- Don't use gradients, glass, large shadows or a second accent to make something look important.
- Don't use a command that does not exist, or that says something else than the tile.
- Don't explain in a second sentence what the first already said.
- Don't use emoji as icons. A flag for a country is fine.
