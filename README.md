# arnaldo.link

[Live](https://arnaldo.link)

Personal website: a static React app, deployed to GitHub Pages on every push to `main`.

- **Keyboard**: left/right move between sections, up/down scroll, `Esc` leaves a detail page. The sidebar switches between arrow keys and WASD.
- **Themes**: light, dark and sepia.
- **Languages**: Italian and English.
- **CV**: the CV page and the exported PDF read the same data. The export form asks for the languages and, optionally, an email and a phone number. The PDF is built in the browser, so contacts are never stored or sent.
- **Analytics**: Microsoft Clarity (`src/analytics`), only on the live domain and only after the visitor accepts the banner. The choice can be changed on `/privacy`: update that page when what the site collects changes.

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

| What               | Where                                                                  |
| ------------------ | ---------------------------------------------------------------------- |
| CV                 | `src/content/cv.ts` (`siteOnly: true` keeps an entry out of the PDF)   |
| Books              | `src/content/books.json`, covers in `public/covers`                    |
| Posts              | `src/content/posts.ts` (`draft: true` shows a post in `yarn dev` only) |
| Projects and roles | `src/content/projects.ts`                                              |
| Stack              | `src/content/stack.ts`                                                 |

A book needs `id`, `shelf` (`personale` or `professionale`), `title` and `author`. The rest is optional:

- `pages`: sets how thick the spine is
- `cover`: an https link, or a path such as `/covers/my-book.jpg`; without it the cover is drawn
- `review`: the text on the book page; `note`: a shorter line for the shelf, which shows the review without it
- `goodreads`: link shown on the book page
- `read`: `0` finished, `1` being read (adds a bookmark), `2` not started (adds a grey dot)
- `format`: `paper` or `audiobook` (adds headphones to spine and cover)
- `tag`, `color`

A cover is downloaded when its book opens, then `public/sw.js` keeps it for 30 days. To replace one earlier, change its file name.

A post's `tags` say which sections list it: `blog`, `personal`, `professional`, in any combination. Without tags it is in the blog only; with tags but no `blog`, it stays out of the blog.

Posts, projects and roles are all articles, with a title, an excerpt and a `body`. The cover is optional too:

- `images` with one entry: that picture, in the list and on the page
- `images` with more: a pile with their number in the list, a carousel on the page
- `art` without `images`: a drawn cover
- neither: text only, with a larger title in the list and a large first letter on the page

An image's `label` puts its title on the picture and opens the full text on click, like the pictures at the top of the sections. Use it for every illustration; `caption` is for screenshots.

Image files go in `public/images`.

A `body` is a list of blocks, each with an optional `heading`:

- `text`: a paragraph
- `items`: a list, numbered with `ordered: true`
- `code` and `language`: a code sample, with an optional `caption`. The text is kept as it is; `language` is one of `CODE_LANGUAGES` in `src/domain/article.ts`

In paragraphs, list items and captions, `*asterisks*` mark emphasis, backticks mark code and `[text](https://…)` is a link; a link to a page of the site starts with a slash.

Every text has an `it` and an `en` version; the compiler flags a missing one, or the tests for `books.json`. There, and in the `alt` and `caption` of an image, a plain string stands for both. The body of an article is always in both languages: `same()` marks a text that needs no translation.

## Structure

- `src/domain`: types and pure rules
- `src/content`: the site's data
- `src/navigation`, `src/preferences`, `src/cv-export`, `src/analytics`: features
- `src/pages`, `src/ui`, `src/styles`: presentation
- `build/static-routes.ts`: emits one HTML file per route, since GitHub Pages has no rewrites
