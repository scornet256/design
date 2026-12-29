# design

How my sites and apps look, sound and behave, for people and for tools.

![A dark page made of tiles, with a bar at the top, buttons, choices, rows and a history](reference/parts/all-dark.png)

Every part on one page, with made-up content. It also comes [in light](reference/parts/all-light.png).

Development happens at [git.simoncor.net/simon/design](https://git.simoncor.net/simon/design). The
[repository on GitHub](https://github.com/scornet256/design) is a mirror of it.

| Path | What |
| --- | --- |
| `DESIGN.md` | The rules, and the colours, type and sizes as tokens. **Point a tool at this file** |
| `example.html` | Every part on one page; open it in a browser |
| `reference/` | Pictures of the real sites, the icons and other SVGs ([index](reference/readme.md)) |
| `css/style.css` | The same parts as CSS to copy |
| `css/palettes.css` | The colours: six dark and four light palettes |
| `js/palette.js` | The colour switcher in the bar |
| `fonts/` | Maven Pro and JetBrains Mono (SIL Open Font License, `fonts/OFL.txt`) |

## Use it

Copy `css/`, `js/` and `fonts/` into the project, and add a line like this to its `CLAUDE.md` or `AGENTS.md`:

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

## The pictures

`tools/shoot.js` takes the pictures of the sites and the parts again. It needs a pacer-server on this machine; it only
uses the demo runs, so that no picture shows where someone runs:

```sh
docker run --rm --network host --shm-size=1g --user "$(id -u):$(id -g)" -e HOME=/tmp \
  -e PACER=http://localhost:8080 -e NODE_PATH=/usr/src/app/node_modules -v "$PWD:/work" --entrypoint node \
  zenika/alpine-chrome:with-puppeteer /work/tools/shoot.js
```

`css/` and `js/` were taken from simoncor.net. When the look changes, change it here first.

## Licence

Use it, change it and share it, also in something you sell, as long as you say where it came from.

| What | Licence |
| --- | --- |
| `css/`, `js/`, `tools/`, `example.html`, `reference/svg/` | [MIT](LICENSE) |
| `DESIGN.md`, the readmes and the pictures in `reference/` | [CC BY 4.0](LICENSE-CC-BY-4.0): name Simon Cornet, with a link to this repository |
| `fonts/` | [SIL Open Font License](fonts/OFL.txt), of their own makers |

The maps in the pictures are made with data of [OpenStreetMap](https://www.openstreetmap.org/copyright). Some palettes
are the work of others: [Catppuccin](https://catppuccin.com) (latte, macchiato, mocha),
[Gruvbox](https://github.com/morhetz/gruvbox), [Nord](https://www.nordtheme.com),
[Rosé Pine](https://rosepinetheme.com) (dawn) and [Tokyo Night](https://github.com/folke/tokyonight.nvim). The noctalia
ones follow [Noctalia](https://github.com/noctalia-dev/noctalia-shell).
