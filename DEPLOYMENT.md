# Publishing decodeLLMs

The production origin is [decodellms.com](https://decodellms.com). Publish only the generated `dist/` directory. A clean build creates a complete static library. Search, filtering, saved guides, motion and examples run on the reader's device. Saved guides are local to the browser and origin. No user data needs to be migrated.

## Release process

1. Run `npm test` with Node.js 22 or later, Python Playwright and Chromium. Check the inventory and inspect the desktop and phone views. Push the reviewed commit to this repository.
2. Publish the clean build directly to the existing Cloudflare Pages project. After signing into the correct Cloudflare account with Pages deployment access, use the following command from the root of this repository with Wrangler 4 installed.

```sh
wrangler pages deploy dist --project-name decodellms --branch main --commit-hash "$(git rev-parse HEAD)"
```

3. Verify HTTPS on the apex domain, a filtered link, the sitemap, all guide routes, static asset responses and retired URLs. If necessary, roll back to a known good library deployment in Cloudflare Pages.

### Git integration

The initial library release was deployed directly. The existing Pages project has the repository name `decodeLLMs` but the repository ID for [rushabh31/learnLLMs](https://github.com/rushabh31/learnLLMs). Its automated build failed while fetching the commit, before any build steps ran. A push alone does not confirm deployment. Verify the repository identity and a successful build in Cloudflare before relying on automatic releases.

The hosting repository retains the former course for local development. Its Cloudflare build entry point pins library release `4224af3`. The current library also builds independently with `npm run build` and output directory `dist`.

## Capacity planning

A billion readers is a reach goal. Peak rate, geographic mix and repeat visits determine capacity. For example, one billion visits spread over 30 days averages about 386 visits per second. A 20× peak would mean about 7,720 visits per second before counting requests for assets and additional pages. A simultaneous audience would require a different plan.

- Serve HTML from the edge with revalidation. Hashed assets are immutable for one year. Publish atomically. Keep old asset URLs reachable during rollouts where possible.
- In the initial build the homepage HTML compresses to about 9 KB with gzip. Its styles, search script and font CSS together add about 6 KB before fonts and artwork. Cards use lazy loading. The heavier diffusion states and original figure excerpts load on their specific guides.
- Measure requests per visit, compressed bytes, edge hit rate and regional latency on a staging hostname. Agree on quotas, traffic costs and an authorized load-test schedule with the provider. Simulate cold caches and a popular single guide before ramping traffic. Browser correctness tests do not establish production capacity.
- Track regional errors and page speed. Alert on elevated 5xx responses, asset 404s or a failed release check. Keep deployment credentials out of client code. Test on low-bandwidth phones, with reduced motion, keyboard navigation and screen readers. Localize the text, figure labels and alternate descriptions together as languages are added.
