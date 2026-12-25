# Design

How the panel looks, in one file. AI coding tools can read it to build new pages that match.

## Character

A quiet workspace for people who use it all day. A deep petrol menu, a cool grey page and light panels. Color belongs to charts, pictures and status labels. No gradients. Only things that float over the page, such as a menu or a dialog, have a shadow.

## Color

Defined in `src/app/globals.css`, one list for light and one for dark.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `canvas` | `#e9eef0` | `#0f1c22` | Page background |
| `surface` | `#fbfcfc` | `#17272f` | Panels, tables, inputs |
| `sunken` | `#dfe6e9` | `#20343d` | Tracks and hover |
| `side`, `side-text`, `side-active`, `side-active-text` | | | The menu on the left |
| `past` | `#bccad0` | `#45606c` | Earlier period in a chart |
| `line` | `#cbd5da` | `#2f4650` | Borders and row lines |
| `ink` | `#14252d` | `#e6eef0` | Text |
| `muted` | `#50646e` | `#9fb3bb` | Secondary text |
| `brand` | `#0a6570` | `#5cc3cc` | Main button, links, first line of a chart |
| `chart-1` to `chart-5` | | | Parts of a whole, in this order |
| `good`, `warn`, `bad` | | | Status labels, each with a `-soft` background |

Use the tokens (`bg-surface`, `text-muted`), never a raw color.

## Type

Hanken Grotesk for everything. Page title: `text-3xl font-bold tracking-tight`. Labels: `font-semibold`. Numbers in columns: `tabular-nums`, aligned right.

## Shape and layout

- Menu on the left, search and account on top, content below. On a phone the menu opens from a button.
- Panels `rounded-2xl`, buttons and inputs `rounded-md`, at least 40 pixels high.
- Records with many columns are a table. Things people know by sight, such as parts and customers, are cards.
- Never put a panel inside a panel.
- Icons come from `lucide-react`, 20 pixels in the menu and 16 inside text. Pictures of parts are drawn in `PartArt.tsx` from flat shapes.

## Charts

In `src/components/charts.tsx`, drawn as SVG without a library: `AreaChart` for a period against the one before, `Columns` for amounts per month, `BarList` for a ranking, `Donut` for at most five parts of a whole, `Sparkline` for a trend beside a number. Each has a text version for screen readers.

## Components

The page `/components` shows them all.

| File | What is in it |
| --- | --- |
| `ui.tsx` | `Button`, `Field`, `SelectField`, `Badge`, `Status`, `PageTitle`, `Panel`, `Avatar`, `Meter`, `Segments` |
| `overlays.tsx` | `Dialog`, `Toast`, `Tabs` |
| `Popover.tsx` | Notifications and the account menu |
| `Search.tsx` | Search over orders, parts and customers, opened with Ctrl K |

A page has one `primary` button.

## Words

- A button says what it does: "Create order", not "Submit".
- An error sits under its field and says what to enter.
- A heading over a chart states the result: "$23,480 sold in the last 7 days".
