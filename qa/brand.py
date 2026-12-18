"""Run after the static build to test the standalone HTMLs and exported artwork."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Thread
from zipfile import ZipFile
import struct,sys
from playwright.sync_api import sync_playwright

class Server(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

dist=Path(sys.argv[1] if len(sys.argv)>1 else 'dist')
with ThreadingHTTPServer(('127.0.0.1',0),partial(Server,directory=dist)) as server,sync_playwright() as p:
    Thread(target=server.serve_forever,daemon=True).start()
    url=f'http://127.0.0.1:{server.server_port}/'
    browser=p.chromium.launch(executable_path=which('chromium'),args=['--no-sandbox'])
    ctx=browser.new_context(permissions=['clipboard-read','clipboard-write'],reduced_motion='reduce')
    t=ctx.new_page()
    t.set_default_timeout(5000)
    errors=[]
    t.on('pageerror',lambda e: errors.append(str(e)))
    t.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
    for page in ['index','papers/attention','launch','marketing','branding']:
        t.goto(url+page+'.html')
        t.evaluate('document.fonts.ready')
        for w,h in [(320,700),(360,800),(375,800),(390,840),(430,850),(568,320),(741,880),(850,840),(1280,850),(1536,900)]:
            t.set_viewport_size({'width':w,'height':h})
            assert t.evaluate("document.documentElement.scrollWidth<=innerWidth"),(page,w)
            assert t.evaluate("""()=>{const a=document.querySelector('header .logo'),b=document.querySelector('header .links,header .tools')
                return !a||!b||a.getBoundingClientRect().right<=b.getBoundingClientRect().left}"""),(page,w,'nav')
        if page in ('launch','marketing','branding'):
            assert t.locator('video,iframe,audio').count()==0
            assert t.evaluate("Array.from(document.images).every(x=>x.complete&&x.naturalWidth>0)"),page
            assert t.evaluate("document.getAnimations().length===0")
        if page=='marketing':
            t.click('[data-pick=tired]')
            assert 'fox' in t.locator('#reason').inner_text()
            assert t.locator('#fox-link').get_attribute('opacity')=='1'
            t.click('[data-pick=heavy]')
            assert t.locator('#book-link').get_attribute('opacity')=='1'
            assert t.locator('.card').count()==3
    t.locator('.swatches button').nth(1).click()
    assert t.evaluate('navigator.clipboard.readText()')=='#6141C8'
    with t.expect_download() as d:t.locator('a[download$=".zip"]').click()
    assert d.value.path().read_bytes()==(dist/'decodeLLMs-brand.zip').read_bytes()
    with ZipFile(d.value.path()) as z:
        assert not z.testzip()
        assert z.read('intro.svg')==(dist/'intro.svg').read_bytes()
        assert len(z.namelist())==12
    for size,w,h in [('wide',1200,630),('square',1080,1080),('portrait',1080,1350)]:
        t.select_option('#size',size)
        with t.expect_download() as d:t.locator('#png').click()
        data=d.value.path().read_bytes()
        assert struct.unpack('>II',data[16:24])==(w,h)
        if size=='wide' and '--write-share' in sys.argv:Path('src/share.png').write_bytes(data)
    t.emulate_media(reduced_motion='no-preference')
    for page,button in [('branding','#replay'),('launch','#again')]:
        t.goto(url+page+'.html')
        assert t.locator('#intro').evaluate('el=>el.getAnimations({subtree:true}).length')>=9
        t.evaluate('document.getAnimations().forEach(a=>a.finish())')
        assert t.locator('.signature').evaluate("el=>getComputedStyle(el).opacity")=='1'
        t.click(button)
        assert t.locator('.signature').evaluate("el=>getComputedStyle(el).opacity")=='0'
    assert not errors,errors
    browser.close()
    server.shutdown()
    print('Header and new pages passed ten sizes. Verified artwork, ZIP, PNG exports, motion preferences, replay and the attention example.')
