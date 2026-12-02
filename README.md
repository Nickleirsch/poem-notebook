# Poems: a handwritten notebook

A React + Vite site that shows poems as pages in a spiral-bound notepad.

## Adding a poem

Drop a `.txt` file in [`poems/`](poems/). Files are ordered by name, so prefix them with numbers:

```
poems/
  01-small-hours.txt
  02-letters-i-didnt-send.txt
```

The URL comes from the filename without the number: `01-small-hours.txt` becomes `/small-hours`.

File format:

```
Title Goes Here
date: March 2025          ← optional
for: someone              ← optional
note: a line at the end   ← optional

First stanza, line one
line two

Second stanza. Blank lines separate stanzas.
    Leading spaces are kept, for indented lines.
```

Put your name and the cover text in [`src/config.js`](src/config.js).

## Running locally

```
npm install
npm run dev
```

## Deploying to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel, choose **Add New → Project** and import the repo. It detects Vite on its own: build `npm run build`, output `dist`.
3. Deploy. To publish a new poem later, add the `.txt` file and push.

`vercel.json` rewrites every path to `index.html`, so links like `/small-hours` work when someone opens them directly.
