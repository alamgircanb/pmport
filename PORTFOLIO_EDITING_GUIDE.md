# Portfolio editing guide

The original four portfolio names, descriptions, pictures and tools are stored in `public/data/portfolio.json`.

## Change a picture

1. Copy the image into `public/`.
2. Change the relevant `image` value to the exact filename.
3. Update `imageAlt` with a short description for accessibility.

Example:

```json
"image": "my-business-analysis-picture.png",
"imageAlt": "Business analysis workshop and process map"
```

Do not add `public/` before the filename. If the file is in `public/images/`, use `images/filename.png`.

## Change a repository link

Each project inside `workItems` has its own link:

```json
"repositoryUrl": "https://github.com/alamgircanb/repository-name"
```

Replace profile-level links with the exact repository URL when that repository is ready. Keep the full `https://` address.

## Add more work

Duplicate one object inside `workItems`, then change its title, description, link and priority. Smaller priority numbers appear first. The website makes long lists scrollable automatically.

JSON does not allow comments. Keep the final item without a trailing comma and validate the file before deployment.

## Optional details

Work items can also carry these optional fields:

```json
"type": "Final project",
"course": "COMP 268 · Enterprise Application Development 2",
"term": "Fall 2026",
"highlight": "CI with GitHub Actions",
"tags": ["C#", ".NET 9"],
"featured": true
```

`type`, `course` and `term` show as a badge line above the title, `tags` as small chips, and `highlight` as a key-result line.

## Case studies

Six projects have their own page at `/portfolio/<slug>`. They appear as cards at the top of the Portfolio page, and the first three also appear on the home page.

To add one, copy an existing item that has a `caseStudy` block in `portfolio.json` and change:

- `slug`: the page address, lowercase words joined by hyphens
- `featured` and `featuredOrder`: the lowest number appears first
- `image` and `imageAlt`: a 1200 × 675 picture in `public/work/`
- `caseStudy`: `role`, `problem`, `did`, `result`, `links`, an optional `note` and an optional `gallery` of diagrams (`title`, `text`, `image`, `imageAlt`, `width`, `height`)

Then add a matching `portfolio/<slug>` entry to `src/app/core/seo/seo-pages.json`, with a 1200 × 630 sharing picture in `public/og/`. The build stops with a message if this entry is missing.

Work without a public file, such as job experience, can leave out `repositoryUrl`. Course Work leaves out items typed `Personal project` or `Templates`.
