"""Optional WebKit smoke tests for mobile and tablet touch navigation."""
from __future__ import annotations

from sys import argv
from playwright.sync_api import sync_playwright

from architecture import ARTICLES, CHECK, ROOT


def check() -> None:
    """Tap each map’s last block, return to it and check both zoom settings."""
    docs = [a for a in ARTICLES if len(argv) == 1 or a['id'] in argv[1:]]
    assert len(docs) == (len(set(argv[1:])) if argv[1:] else 145)
    with sync_playwright() as playwright:
        browser = playwright.webkit.launch()
        for device in ['iPhone 13', 'iPad (gen 7)']:
            page = browser.new_page(**playwright.devices[device], reduced_motion='reduce')
            page.set_default_timeout(5000)
            issues = []
            page.on('pageerror', lambda err: issues.append(str(err)))
            page.goto((ROOT / 'index.html').as_uri())
            page.evaluate('document.fonts.ready')
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), device
            narrow = page.viewport_size['width'] < 711
            for doc in docs:
                slug = doc['id']
                page.goto((ROOT / 'papers' / (slug + '.html')).as_uri())
                page.locator('#first-lesson summary').tap()
                assert page.locator('#first-lesson details p').is_visible(), (device, slug)
                page.locator('.word-help:visible').first.tap()
                note = page.locator('.word-definition:popover-open')
                assert note.is_visible(), (device, slug)
                note.locator('button').tap()
                assert not note.count(), (device, slug)
                zoom = page.locator('.map-zoom input')
                for expanded in (False, True):
                    args = dict(slug=slug, steps=doc['architecture']['steps'], narrow=narrow, expanded=expanded)
                    issues.extend((slug, expanded, err) for err in page.evaluate(CHECK, args))
                    zoom.tap()
                    assert zoom.is_checked() != expanded, (device, slug)
                node = page.locator(('.route-narrow' if narrow else '.route-wide') + ' a').last
                target = node.get_attribute('href')
                node.tap()
                assert page.url.endswith(target), (device, slug, target, page.url)
                page.locator(target + ' .map-back').tap()
                assert page.url.endswith('#architecture'), (device, slug, page.url)
            page.close()
            assert not issues, (device, issues)
            print(f'WebKit {device} emulation, {len(docs)} guides passed touch, zoom, destination and return checks.', flush=True)
        browser.close()


if __name__ == '__main__':
    check()
