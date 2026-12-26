"""Run with Python and Playwright after installing Chromium."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    for width in (1440, 390, 320):
        errors = []
        page = browser.new_page(viewport={'width': width, 'height': 850},
                                is_mobile=width < 600, has_touch=width < 600)
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('requestfailed', lambda req: errors.append(req.url))
        page.goto((root / 'index.html').as_uri())
        page.wait_for_timeout(1350)
        print(width, page.locator('h1.greeting').inner_text(), page.evaluate('document.body.scrollWidth'))
        assert page.locator('.skills .tech').count() == 12
        assert page.evaluate('Array.from(document.links).every(a=>!a.hash || document.getElementById(a.hash.slice(1)))')
        assert page.evaluate('document.body.scrollWidth<=innerWidth')
        page.locator('.skyline img').scroll_into_view_if_needed()
        page.wait_for_function('document.querySelector(".skyline img").naturalWidth>0')
        for card in page.locator('.mini').all():
            page.evaluate('(hash)=>location.hash=hash', card.get_attribute('href'))
            page.wait_for_selector('.case:target')
            assert page.locator('.case:target svg polyline').count()
            assert page.evaluate('document.body.scrollWidth<=innerWidth')
            page.locator('.case:target input').press('ArrowRight')
            page.evaluate('location.hash="engineering"')
            page.wait_for_selector('#engineering')
        page.emulate_media(reduced_motion='reduce')
        assert page.locator('#ring').is_hidden()
        page.goto((root / 'resume.html').as_uri())
        assert page.locator('h1').inner_text() == 'Marie Sindhu'
        assert not errors, errors
        page.close()
    browser.close()
