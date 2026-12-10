# Portfolio editing guide

The portfolio areas (names, descriptions, pictures, tools and work items) are stored in `public/data/portfolio.json`. There are six areas, in this order:

1. Systems Analysis & Requirements Management
2. Version Control & CI/CD
3. IT & Systems Development
4. Data Analytics & Business Intelligence
5. Project, Program & Change Leadership
6. Academic Projects & Applied Learning

## Which pages show an area

`/portfolio` shows every area. The **Course work** and **Professional work** pages show only the areas whose `views` list names them:

```json
"views": ["course", "professional"]
```

Leave `views` out (or empty) to show an area on `/portfolio` only. The home page carousel has one slide per area in `public/data/home-slides.json` (ids starting `portfolio-`); update it when you rename or add an area.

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

## Optional details and "Recent final projects"

Work items can also carry these optional fields:

```json
"type": "Final project",
"course": "COMP 268 · Enterprise Application Development 2",
"term": "Fall 2026",
"highlight": "CI with GitHub Actions",
"tags": ["C#", ".NET 9"],
"featured": true
```

`type`, `course` and `term` show as a badge line above the title, `tags` as small chips, and `highlight` as a key-result line. Any item with `"featured": true` also appears as a card in **Recent final projects** at the top of the Portfolio page. Remove `featured` (or set it to `false`) when a project is no longer recent.
