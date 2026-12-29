# Curriculum Vitae Web

The CV of Arnel Pezo, Frontend Developer, as a web page that looks and works like a code editor. Each section of the CV is a "file" you can open, search, or print in the built-in terminal.

It is plain HTML, CSS and JavaScript, with no framework, dependencies or build step.

## Features

- File tree, breadcrumbs, line numbers and syntax highlighting
- Markdown files with a preview and a source view
- Search across file names and contents
- Terminal with command history
- Dark and light themes based on Night Owl, remembered between visits
- A link for every file, such as `#skills.json` or `#projects/erp.cs`
- Layout for small screens, and print styles
- PDF version of the CV to download, also linked when JavaScript is off

## Run locally

Open `index.html` in a browser, or serve the folder with any static server:

```sh
python3 -m http.server 8000
```

Then go to <http://localhost:8000>.

The Iosevka Charon Mono font loads from Google Fonts. Offline, the page falls back to a local monospace font.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `Ctrl`/`Cmd` + `K` | Go to file or search contents |
| `Ctrl`/`Cmd` + `` ` `` | Show or hide the terminal |
| `↑` / `↓` | Move through search results or terminal history |

## Terminal commands

| Command | Action |
| --- | --- |
| `help` | List commands |
| `ls` | List files |
| `open <file>` | Open a file in the editor |
| `cat <file>` | Print a file in the terminal |
| `whoami` | Short introduction |
| `contact` | Email, phone and location |
| `info` | About the page |
| `theme` | Switch between light and dark |
| `clear` | Clear the terminal |

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Page markup |
| `style.css` | Themes, layout and print styles |
| `content.js` | CV text, as the `FILES` array |
| `script.js` | Highlighting, navigation, search and terminal |
| `arnel_pezo_cv.pdf` | PDF version of the CV |

## Update the content

Edit the `text` of an entry in `content.js`, or add a new entry to make a new file appear in the tree:

```js
{
  path: 'projects/new-project.ts', lang: 'TypeScript',
  text: `export const newProject = {};`
}
```

A few things to know:

- `lang: 'Markdown'` turns on the preview. Any other value uses the code highlighter and is shown in the status bar.
- The tree groups every path containing `/` under a single `projects` folder.
- Keep the `README.md` entry, which is the default page, and `contact.json`, which must be valid JSON because the `contact` command parses it.
- The `README.md` entry in `content.js` is part of the CV and separate from this file. Its list of links is written by hand, so add new files there too.
- The `whoami` text is in `script.js`, and the page title and description are in `index.html`.
- The PDF is not generated from `content.js`. Replace it separately when the CV changes.

## Deployment

Upload the files to any static host. All paths are relative, so the site also works from a subfolder.
