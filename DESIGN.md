# Design

How the panel looks, in one file. AI coding tools can read it to build new pages that match.

## Character

A quiet workspace for people who use it all day. One petrol accent, a cool grey page, compact rows. No shadows and no gradients.

## Color

Defined in `src/app/globals.css`, one list for light and one for dark.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `canvas` | `#e9eef0` | `#0f1c22` | Page background |
| `surface` | `#fbfcfc` | `#17272f` | Panels, tables, inputs |
| `sunken` | `#dfe6e9` | `#20343d` | Tracks and hover |
| `past` | `#bccad0` | `#45606c` | Earlier period in a chart |
| `line` | `#cbd5da` | `#2f4650` | Borders and row lines |
| `ink` | `#14252d` | `#e6eef0` | Text |
| `muted` | `#50646e` | `#9fb3bb` | Secondary text |
| `brand` | `#0a6570` | `#5cc3cc` | Main button, current page, chart |
| `good`, `warn`, `bad` | | | Status labels, each with a `-soft` background |

Use the tokens (`bg-surface`, `text-muted`), never a raw color.

## Type

Hanken Grotesk for everything. Page title: `text-3xl font-bold tracking-tight`. Labels: `font-semibold`. Numbers in columns: `tabular-nums`, aligned right.

## Shape and layout

- Menu on the left, content on the right. On a phone the menu opens from a button.
- Panels `rounded-xl`, buttons and inputs `rounded-md`, at least 40 pixels high.
- A list of records is a table or rows with lines, not cards.

## Components

`Button`, `Field`, `SelectField`, `Status` and `PageTitle` are in `src/components/ui.tsx`. A page has one `primary` button.

## Words

- A button says what it does: "Create order", not "Submit".
- An error sits under its field and says what to enter.
- A heading over a chart states the result: "$23,480 sold in the last 7 days".
