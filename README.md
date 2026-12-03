# JoJo’s birthday surprise

A standalone HTML, CSS and JavaScript website, compatible with GitHub Pages.
The original space background and character artwork are kept in `assets/`.

## Local preview

From this directory, run:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Open [http://127.0.0.1:8765/](http://127.0.0.1:8765/).

The landing entrance runs once per page load. Open fades into a single,
vertically scrollable birthday letter. Its text lives directly in `index.html`.
There are no letter navigation controls, typewriter effects, automatic scrolling,
or closing interactions. Paragraphs fade in as they enter the
viewport and fade out as they pass above it. Scrolling back reveals them again.
Reduced Motion shows the text without animation.

The closing sentence about the website going offline is letter content only.
No expiration, deletion, or scheduling behavior is implemented. This project
currently contains no audio player, music controls, or external font requests.
