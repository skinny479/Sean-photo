# Sean-photo
## Site notes

Static site: no build step, no dependencies. Open `index.html` in a browser.

## Customize
1. To add a photo, add a `<figure data-cat="...">` with an `<img src="images/photo.jpg" alt="description">` to the gallery in `index.html`. Use one of `portraits`, `sports`, `nature`, `cars`, or `business` for `data-cat`, so the filter buttons pick it up.
   Resize photos to about 1800px wide and compress them (squoosh.app) before adding.
2. Edit the packages and prices in the Pricing section (and the matching JSON-LD `makesOffer` block in `<head>`).
3. The booking form currently posts to a `mailto:` link. To switch to Formspree or Netlify Forms, change the form `action` and update the CSP `form-action` in the `<meta>` tag.

## Go live (free)
Netlify Drop, Cloudflare Pages or GitHub Pages. Later, buy a domain such as `yournamephoto.com`.

## Side-hustle tips
- Offer free or discounted shoots to build 15-20 portfolio photos.
- Use a simple contract and take a deposit. Check local rules on business licensing and taxes.
- Get written permission before posting photos of people, especially minors.
