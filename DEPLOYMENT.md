# Publishing decodeLLMs

The production origin is [decodellms.com](https://decodellms.com). Publish only the generated `dist/` directory. A clean build creates a complete static library. Search, filtering, saved guides, motion and examples run on the reader's device. Saved guides are local to the browser and origin. No user data needs to be migrated.

## Release process

1. Run `npm test` from a clean checkout with Node.js 22 or later, Python Playwright and Chromium. Check the inventory and inspect desktop and phone views in light and dark themes.
2. Push the reviewed commit to `main` in [rushabh31/decodeLLMs](https://github.com/rushabh31/decodeLLMs). Wait for the Cloudflare Pages check on that exact commit. The Pages project builds the site and publishes `dist/`.
3. Check the production URL after the build finishes. Verify HTTPS, the asset version from `coverage.json`, a filtered URL, all guide routes, the brand pages, static assets and retired URLs. Allow for edge propagation. If necessary, roll back to a known good deployment in Cloudflare Pages.

### Fallback release

The initial releases required a manual upload. Automatic deployment to the production domain was confirmed for [ce8d5c1](https://github.com/rushabh31/decodeLLMs/commit/ce8d5c12b9aac054f7cf7b4c71144de4409cd478). Use the direct method only if needed. From the repository root of a tested clean build, with Wrangler 4 signed into the correct account, run the following command.

```sh
wrangler pages deploy dist --project-name decodellms --branch main --commit-hash "$(git rev-parse HEAD)"
```

Repeat the production checks after any manual rollout. The old course remains in the previous hosting repository for historical reference.

## Capacity planning

A billion readers is a reach goal. Peak rate, geographic mix and repeat visits determine capacity. For example, one billion visits spread over 30 days averages about 386 visits per second. A 20× peak would mean about 7,720 visits per second before counting requests for assets and additional pages. A simultaneous audience would require a different plan.

- Serve HTML from the edge with revalidation. Hashed assets are immutable for one year. Publish atomically. Keep old asset URLs reachable during rollouts where possible.
- In the initial build the homepage HTML compresses to about 9 KB with gzip. Its styles, search script and font CSS together add about 6 KB before fonts and artwork. Cards use lazy loading. The heavier diffusion states and original figure excerpts load on their specific guides.
- Measure requests per visit, compressed bytes, edge hit rate and regional latency on a staging hostname. Agree on quotas, traffic costs and an authorized load-test schedule with the provider. Simulate cold caches and a popular single guide before ramping traffic. Browser correctness tests do not establish production capacity.
- Track regional errors and page speed. Alert on elevated 5xx responses, asset 404s or a failed release check. Keep deployment credentials out of client code. Test on low-bandwidth phones, with reduced motion, keyboard navigation and screen readers. Localize the text, figure labels and alternate descriptions together as languages are added.
