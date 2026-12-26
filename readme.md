# design

How my sites and apps look, sound and behave, for people and for tools.

| Path | What |
| --- | --- |
| `DESIGN.md` | The rules, and the colours, type and sizes as tokens. **Point a tool at this file** |
| `example.html` | Every part on one page; open it in a browser |
| `css/style.css` | The same parts as CSS to copy |
| `css/palettes.css` | The colours, with a few palettes to choose from |
| `fonts/` | Maven Pro and JetBrains Mono (SIL Open Font License, `fonts/OFL.txt`) |

## Use it

Copy `css/` and `fonts/` into the project, and add a line like this to its `CLAUDE.md` or `AGENTS.md`:

```text
Follow DESIGN.md from https://git.simoncor.net/simon/design for everything people see.
```

## The format

`DESIGN.md` follows [the open format of Google Labs](https://github.com/google-labs-code/design.md), which builds on the
[Design Tokens](https://www.designtokens.org) format of a W3C community group. Its tool checks the file, contrast
included, and converts the tokens for other tools:

```sh
npx @google/design.md lint DESIGN.md
npx @google/design.md export --format dtcg DESIGN.md
```

`css/` was taken from simoncor.net. When the look changes, change it here first.
