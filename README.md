# arnaldo.link

[Live](https://arnaldo.link)

Personal website: a static React app, deployed to GitHub Pages on every push to `main`.

- **Keyboard**: left/right move between sections, up/down scroll, `Esc` leaves a detail page. The sidebar switches between arrow keys and WASD.
- **Themes**: light, dark and sepia.
- **Languages**: Italian and English.
- **CV**: the CV page and the exported PDF read the same data. The export form asks for the languages and, optionally, an email and a phone number. The PDF is built in the browser, so contacts are never stored or sent.

## Development

Node 22.12 or later.

```sh
yarn
yarn dev
yarn test
yarn lint
yarn build
```

## Editing content

| What  | Where                                                                  |
| ----- | ---------------------------------------------------------------------- |
| CV    | `src/content/cv.ts` (`siteOnly: true` keeps an entry out of the PDF)   |
| Books | `src/content/books.ts`, then `yarn books:sync`                         |
| Posts | `src/content/posts.ts` (`draft: true` shows a post in `yarn dev` only) |
| Stack | `src/content/stack.ts`                                                 |

A new book only needs its ISBN and shelf: `yarn books:sync` fetches title, author and cover from Open Library into `src/content/books.generated.json`, to be committed. Status, tag, note and review are optional, and a title or author written by hand wins over the fetched one. The build never calls the API.

Every text has an `it` and an `en` version; the compiler flags a missing one.

## Structure

- `src/domain`: types and pure rules
- `src/content`: the site's data
- `src/navigation`, `src/preferences`, `src/cv-export`: features
- `src/pages`, `src/ui`, `src/styles`: presentation
- `build/static-routes.ts`: emits one HTML file per route, since GitHub Pages has no rewrites
