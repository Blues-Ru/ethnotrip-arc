# The Ethno Trip

**https://ethnotrip.blues.ru**

A world music reference site built in the early 2000s by sahua. Covers artists and
traditional music from Africa, Latin America, Eastern Europe, the Middle East, Russia,
and Asia — with artist biographies, discographies, and a glossary of world music styles
and instruments.

## Content

- **~30 artist profiles** — Youssou N'dour, Ali Farka Toure, Oumou Sangare, Cheb Khaled,
  Cesaria Evora, Buena Vista Social Club, Mari Boine, Djivan Gasparyan, Inti-Illimani,
  and many more
- **Glossary** — alphabetical index of world music styles and instruments with audio samples
- **Language**: Russian, with artist names and terms in original languages

## Structure

```
index.html          — artist index (entry point)
tripz/              — artist profiles by region (africa/, mali/, latin/, europe/, etc.)
Glossary/           — styles and instruments database
Pictures/           — artist photos and flag images
js/                 — navigation scripts
```

## Technical

Static HTML site, originally served from IIS. Deployed as a Cloudflare Pages site.
All files are UTF-8. Frames-based navigation (HTML 4.0 Transitional).

## License

All content copyright © sahua and respective authors. See [LICENSE](LICENSE).
