# Paraglider pilot CV

A CV website for my paragliding, built with [Eleventy](https://www.11ty.dev/) on the same stack as my UX portfolio. It deploys to GitHub Pages automatically.

## Editing the content

Almost everything is in two data files, so you rarely need to touch the templates:

- `src/_data/pilot.json`: intro, stats, qualifications, notable flights, competitions, flying roles, equipment and sponsors. **It holds example content at the moment, so replace all of it.** Each list appears in the order you write it. Leave a list empty (`[]`) to hide its section.
- `src/_data/site.json`: name, email, description and social links for the footer and contact page.

Replace `src/images/alex.jpg` to change the profile photo.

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
