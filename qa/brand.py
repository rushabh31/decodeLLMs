"""Run after the static build to test the standalone HTMLs and exported artwork."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Thread
from zipfile import ZipFile
import json,struct,sys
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
    for page in ['index','papers/attention','papers/diffusion','launch','marketing','branding']:
        t.goto(url+page+'.html')
        t.evaluate('document.fonts.ready')
        if page!='launch':
            # The fox's SVG lettering can trigger a font request after the first paint.
            t.wait_for_function('''()=>[...document.fonts].some(f=>f.family==='Pen' && f.status==='loaded')''')
            if page.startswith('papers/'):
                assert t.locator('.divider b,.worked-start,.everyday,.check h2').count()==4,page
            if page=='papers/diffusion':
                assert t.locator('.pen').count()==4
            if page in ('branding','marketing'):
                assert t.locator('.pen').count()==1
            assert t.evaluate('''()=>[...document.querySelectorAll('.pen,.divider b,.worked-start,.everyday,.check h2')].every(el=>{
                const style=getComputedStyle(el,el.matches('.everyday')?'::before':null)
                return style.fontFamily.startsWith('Pen,') && style.fontWeight==='600' && style.color==='rgb(97, 65, 200)'
            })'''),page
        for w,h in [(320,700),(360,800),(375,800),(390,840),(430,850),(568,320),(741,880),(850,840),(1280,850),(1536,900)]:
            t.set_viewport_size({'width':w,'height':h})
            assert t.evaluate("document.documentElement.scrollWidth<=innerWidth"),(page,w)
            assert t.evaluate("""()=>{const a=document.querySelector('header .logo'),b=document.querySelector('header .links,header .tools')
                return !a||!b||a.getBoundingClientRect().right<=b.getBoundingClientRect().left}"""),(page,w,'nav')
        if page!='launch':
            word=t.locator('header .brand-wordmark')
            assert word.count()==1 and word.locator('.token-stack rect').count()==3,page
            assert word.evaluate('el=>el.getAnimations({subtree:true}).length')==0,page
            t.set_viewport_size({'width':320,'height':800})
            assert word.bounding_box()['width']>=109,(page,word.bounding_box())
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
    assert t.evaluate('navigator.clipboard.readText()')=='#4F40B8'
    with t.expect_download() as d:t.locator('a[download$=".zip"]').click()
    assert d.value.path().read_bytes()==(dist/'decodeLLMs-brand.zip').read_bytes()
    with ZipFile(d.value.path()) as z:
        assert not z.testzip()
        assert z.read('intro.svg')==(dist/'intro.svg').read_bytes()
        for base in ['wordmark','wordmark-dark','icon','icon-dark']:
            for suffix in ['.svg','-motion.svg']:
                name=base+suffix
                data=z.read(name)
                assert data==(dist/name).read_bytes(),name
                assert b'token-stack' in data and b'#ffebb8' in data,name
                assert (b'@keyframes token-fan' in data)==('motion' in name),name
        for name in ('poster.svg','share-wide.svg','share-square.svg','share-portrait.svg'):
            assert b'token-stack' in z.read(name) and b'@keyframes token-fan' not in z.read(name)
        coverage=json.loads(Path('coverage.json').read_text())
        gallery=z.read('covers/index.txt').decode().splitlines()
        assert len(gallery)==len(coverage['articles'])
        for guide in coverage['articles']:
            file=guide['id']+'.svg'
            assert z.read('covers/'+file)==(dist/'assets'/coverage['version']/(guide['id']+'.map.svg')).read_bytes()
            assert any(row.startswith(file+'  ') and guide['architecture']['title'] in row for row in gallery)
        for font in ['public-sans400','public-sans700','ibm-plex-mono500','pen']:
            file=font+'.woff2'
            assert z.read('fonts/'+file)==(Path('assets')/file).read_bytes()
        for file in ['Caveat-OFL.txt','Public-Sans-OFL.txt','IBM-Plex-Mono-OFL.txt','colors.txt']:
            assert z.read(file)
        assert b'57.9%' in z.read('attention.svg')
        assert b'Self-attention' in z.read('share-portrait.svg') or b'encoder row' in z.read('share-portrait.svg')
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
    for page in ['index','papers/attention','branding','marketing']:
        t.goto(url+page+'.html')
        logo=t.locator('header .token-stack')
        assert logo.evaluate('el=>el.getAnimations({subtree:true}).length')==3,page
        def positions(time):
            return logo.evaluate("""(el,ms)=>{
                  el.getAnimations({subtree:true}).forEach(a=>{a.pause();a.currentTime=ms})
                  return [...el.children].map(r=>r.getBoundingClientRect().x)
                }""",time)
        a,b=positions(0),positions(1600)
        assert max(a)-min(a)<0.1 and b[0]<b[1]<b[2],(page,a,b)
        if page=='branding':
            t.locator('#replay-logos').click()
            assert t.locator('.resources .token-stack').count()==3
            assert t.locator('.resources a[download$="-motion.svg"]').count()==3
        if page=='marketing':
            t.locator('#replay-mark').click()
            assert t.locator('.mark-stage .token-stack').evaluate("el=>el.getAnimations({subtree:true}).length")==3
    assert not errors,errors
    browser.close()
    server.shutdown()
    print('Header and new pages passed ten sizes. Verified artwork, ZIP, PNG exports, motion preferences, replay and the attention example.')
