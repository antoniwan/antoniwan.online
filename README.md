# antoniwan.online

The personal site of Antonio Rodríguez Martínez: who he is, how he works, what he builds, and where else he is. It replaced the LinksForest link page and builds.software on October 7, 2026.

- Astro and plain CSS. The client uses no UI framework. Local Chivo headings pair with IBM Plex Sans body text. Monospace details use system fonts.
- Quasicrystal shaders appear behind the header and footer. A thin slice of the same pattern, with one neuron in it, divides the sections (`src/components/Seam.astro`). They pause offscreen, respect reduced motion, and have a footer pause control.
- The layout starts with one column on phones. Wider screens use two columns. The portrait is a circle on Home and a small circle beside the title on About, as responsive AVIF images. Give a new portrait a new file name: image URLs are hashed from the path and size, not the content, and browsers keep them for a year.
- Vercel Web Analytics (`@vercel/analytics`) counts page views without cookies. It sends data only while Web Analytics is enabled on the `antoniwan-online` Vercel project.
- Umami, self-hosted, counts the same visits without cookies, keeps them past Vercel's 31 days, and records clicks to other sites as `outbound` events. The script loads only when the build has `PUBLIC_UMAMI_HOST` and `PUBLIC_UMAMI_WEBSITE_ID`. Setup, privacy, and how not to count yourself: [docs/analytics.md](docs/analytics.md).
- Links to Antonio's other sites (Notes, Lifesworn, Uplift, Strong Hands Soft Heart and their subdomains, listed in `SITE.ownSites`) get `?utm_source=antoniwan.online` at build time (`src/middleware.ts`, `src/utils/utm.ts`), so those sites' Web Analytics can count the visits that came from here. `rel="me"` links and files such as `llms.txt` are left alone.
- `src/config/site.ts` holds the facts about the site. `src/data/` holds the links, projects, and principles. Edit those, not the pages.
- The latest essays come from `https://notes.antoniwan.online/latest.json` at build time. The home page fetches the same file in the browser and redraws the list if Notes has published since, so the list needs no rebuild.
- `/llms.txt` is generated from the same data as the pages.
- Business goes to [Strong Hands, Soft Heart](https://www.stronghandssoftheart.com). This site has no contact form on purpose.

## Collections

`/collections` is the Lately page: Reading now, the latest watches, and Now playing, each linking to its full list. Tabs under each collection's intro move between the four pages. The three catalogues each have a page, a public JSON copy, and a guide:

| Collection | Page | Data | Source | Guide |
| --- | --- | --- | --- | --- |
| Books | `/collections/books` | `/collections/books.json` | Antonio's book inventory, exported by `scripts/export-books.ts`; Wikipedia links from `scripts/link-books.ts` | [docs/collections.md](docs/collections.md) |
| Movies | `/collections/movies` | `/collections/movies.json` | His public Letterboxd feed, saved by `scripts/sync-movies.ts`; Wikipedia, IMDb, and Wikidata from `scripts/link-movies.ts` | [docs/movies.md](docs/movies.md) |
| Games | `/collections/games` | `/collections/games.json` | His gaming notes, exported by `scripts/export-games.ts`; Wikipedia and Steam links from `scripts/link-games.ts` | [docs/games.md](docs/games.md) |

The `link-*` scripts match entries to Wikidata and save the links beside each snapshot (`book-links.json`, `movie-links.json`, `game-links.json`), so a refresh of the snapshot never erases them. A wrong link is worse than none: an entry without a confident match stays unlinked. Antonio's own game reviews on Notes are listed in `src/data/game-reviews.ts`.

Now playing cards show Steam's header image for games sold there, loaded from Steam's CDN, and initials on a plain tile otherwise; movie posters load from Letterboxd. Neither is stored in the repository.

Movies refresh themselves: `.github/workflows/refresh-movies.yml` checks the feed every day and pushes to `main` only when there is a new watch. Books and Games have no feed and stay manual.

The site reads only the saved snapshots in `src/data/`. Builds never need the private notes. The export scripts read the files named on their command line and never write to them.

Cookbook has its own entry in Projects. Authored picture books remain in Projects, not the reading library.

Projects leads with the games, the apps, and the picture books as tiles (`featured` in `src/data/projects.ts`: an anchor id, the art, a one-line status, and the label of the tile's one button). The project marked `lead` (Lifesworn) opens the page as one wide tile; the other games and the apps sit on a shelf of eight, two to a row, Uplift first, with short texts so the cards stay close to level (nothing is cut off); the picture books follow as small tiles. Everything else is a three-column index under Also made. Home shows the same tiles, smaller, under Making. A game's tile shows its logo (`logo`, the file in `public/projects/`) in place of its title, on a dark stage; a game with no logo shows a still from itself (`still`, also in `public/projects/`) above its title; a book's shows its CSS illustration. The Object's still is the moment it says "you", from the game's first-contact arc. Unblinking's is a frame of its README GIF, the eye whispering "I see you.", on the GIF's own near-black so it reads the same in both themes. Keys Wizard's is a 4:3 crop of its Wait mode screenshot (`docs/screenshots/wait-mode.png` in the keys-wizard repository): the falling notes and the keyboard. Cute Dragons X, Rescue Copter X, Fermata, and Sky First use frames from the games and screenshots of the tools, the same pictures as the company site (copied from `src/assets/` in the stronghandssoftheart.com repository); the game stills and the painting fill their frame. Rescue Copter X, Fermata, and Jam Buddy X have no home of their own yet, so they link to their sections on the company site. A project's `alsoOn` lists other places the same work lives (The Object on itch.io): the card links them after Source, the structured data names them as `sameAs`, and `/llms.txt` lists them; `href` stays the canonical home. Uplift's logo is its `public/logo.png`; Lifesworn's is drawn from the game's title (Germania One, SIL Open Font License, as outlines) in its colours: pale gold to ember orange, a dark edge, and an ember for the dot of the i.

## Search and sharing

- `src/layouts/Base.astro` writes one JSON-LD graph per page: the WebSite (on Home), the page itself, a BreadcrumbList where the page has a parent, and the Person. The Person's photo, languages, topics, and school live in `src/config/site.ts`; the photo is `public/portrait-2026-10.jpg`, an 800×800 copy of the portrait (give a new one a new name). Collection pages and Projects add an `ItemList` of their entries: books and films (with Wikipedia, IMDb, and Wikidata where matched), games (with Wikipedia, Steam, Wikidata, and his own reviews), and the things Antonio made.
- Collection pages carry `dateModified` from their own data, and the sitemap gives them the same `lastmod`. Pages without a real date get none.
- Books, Movies, and Games have their own share cards in `public/og/`. Every other page uses the portrait card.
- `/llms.txt` is generated from the same data as the pages. After every build, `scripts/check-llms.mjs` fails the build if a sitemap page has no line there.
- Vercel production builds ping IndexNow with every sitemap page (`src/utils/indexNow.ts`). The ping never fails the build.

## Run it

```bash
pnpm install
pnpm dev
```

`pnpm check` type-checks. `pnpm build` builds to `dist/` and then runs the `/llms.txt` check.

`pnpm og` rebuilds `public/og.png` and `public/apple-touch-icon.png` from the portrait (`src/portrait-2026-10.avif`). The social card's URL carries a hash of the file, so link previews refresh after a redraw. This script still assumes macOS paths and Chrome at the macOS location; on Windows it needs fixing before it will run.

`pnpm og:collections` rebuilds the share cards for the three collection pages (`public/og/books.png`, `movies.png`, `games.png`). Each one draws a frozen frame of the site's quasicrystal pattern behind the page title and a stat line computed from `src/data/*.json`, so rerun it and commit the PNGs after the books, movies, or games data changes. It finds Chrome or Edge on Windows and Chrome on macOS; set `CHROME` to the browser binary if it does not.

Agents: read [AGENTS.md](AGENTS.md) for what to keep in step when the site changes.
