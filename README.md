# Paraglider pilot CV

A CV website for my paragliding, built with [Eleventy](https://www.11ty.dev/) on the same stack as my UX portfolio. It deploys to GitHub Pages automatically.

## Editing the content

Each tile on the home page is one Markdown file in `src/tiles/`. The settings at the top of each file are:

- `title`: the heading on the tile and its page.
- `order`: position on the home page, lowest first.
- `image`: the hero image, shown on the home page tile and at the top of the info page. Put the file in a folder for that item inside `src/images/`, and write the folder and file name, e.g. `buttermere-bash/launch.jpg`. Leave it empty to show the placeholder. Full-size photos are fine: the build makes smaller copies, and the originals are not published on the site.
- `imageAlt`: a description of the hero image for screen readers, used on the info page.
- `imageCredit`: optional photographer name for the hero image. Add the line if you need it.
- `gallery`: optional extra images, shown only on the info page. Leave it as `[]` for none (see below).
- `clickable: false`: makes a plain tile with no page. Leave this line out for a clickable tile.
- `meta` and `description`: optional date/place line, and the summary search engines show.

To add extra images, put the files in the same folder and replace `gallery: []` with a list. `caption` and `credit` (the photographer) are optional:

```yaml
gallery:
  - file: buttermere-bash/launch.jpg
    alt: Alex launching above Buttermere
    caption: Launching on the first morning
    credit: Photographer name
  - file: buttermere-bash/landing.jpg
    alt: Six paragliders packed up beside the lake
```

The build prints an `[images]` warning if a file name doesn't match or a description is missing. Photos it can't find are left out of the page, so if you delete one, remove its entry from the list too.

Everything below the second `---` is the info page's content. The file name becomes its address, so `buttermere-bash.md` is at `/buttermere-bash/`. To add a tile, copy a file; to remove one, delete it.

Links to other websites and PDFs open in a new tab automatically, with an icon and a message for screen readers. Write them as normal Markdown links.

To link to a PDF, put it in `src/files/` and add a link like this to the page's text. Only files that a page links to are published on the site:

```md
[Read the article (PDF, 2 MB)]({% file "My article.pdf" %})
```

`src/_data/site.json` holds the name, email, description and footer links.

The AC icon in the header is an inline SVG in `src/_includes/base.njk`.

## Running locally

```bash
npm install
npm start        # http://localhost:8080
npm run build    # builds into _site/
```

## Deploying to GitHub Pages (free)

1. Create an empty GitHub repo called `paraglider-pilot`, then push:
   ```bash
   git remote add origin https://github.com/alexcolbeck1/paraglider-pilot.git
   git push -u origin main
   ```
2. In the repo, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Every push to `main` now builds and deploys the site. The first one publishes it at
   `https://alexcolbeck1.github.io/paraglider-pilot/`.

The workflow is in `.github/workflows/deploy.yml`. It sets Eleventy's path prefix to match where the site is served, so links work both at the `/paraglider-pilot/` address and on a custom domain.

## Adding a custom domain

1. Buy a domain. Cloudflare Registrar and Porkbun charge close to cost price.
2. At the registrar, add these DNS records:

   | Type  | Name  | Value                    |
   |-------|-------|--------------------------|
   | A     | `@`   | `185.199.108.153`        |
   | A     | `@`   | `185.199.109.153`        |
   | A     | `@`   | `185.199.110.153`        |
   | A     | `@`   | `185.199.111.153`        |
   | CNAME | `www` | `alexcolbeck1.github.io` |

3. In **Settings → Pages → Custom domain**, enter the domain and save. Sites deployed with GitHub Actions don't need a `CNAME` file.
4. Once DNS has propagated (minutes to a few hours), tick **Enforce HTTPS**.
5. Re-run the latest deploy from the **Actions** tab, so the site rebuilds without the `/paraglider-pilot/` prefix.

Recommended: verify the domain under your GitHub account's **Settings → Pages**. That stops anyone else claiming it for their own Pages site.
