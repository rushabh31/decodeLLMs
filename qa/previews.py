"""Play the real tile timelines and check their drawings, captions and controls."""
from functools import partial
from http.server import SimpleHTTPRequestHandler
from asset_server import AssetServer
from pathlib import Path
from shutil import which
from threading import Thread
import json, sys
from playwright.sync_api import sync_playwright

class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass

# Freeze the rendered CSS animations, including nested cues, at each reading pause.
inspect_stage="""(svg,ms)=>{
 const animations=svg.getAnimations({subtree:true})
 for(const a of animations){a.pause();a.currentTime=ms}
 function visible(el){
   for(let e=el;e!==svg;e=e.parentNode)if(Number(getComputedStyle(e).opacity)<.1)return false
   return true
 }
 const viewport=svg.getBoundingClientRect()
 const texts=[...svg.querySelectorAll("text")].filter(visible)
 const captions=texts.filter(e=>!e.closest(".example"))
 const issues=[]
 for(const [i,t] of texts.entries()){
    const r=t.getBoundingClientRect()
    if(r.left<viewport.left-1||r.right>viewport.right+1||r.top<viewport.top-1||r.bottom>viewport.bottom+1)
      issues.push("clipped "+t.textContent)
    for(const other of texts.slice(i+1)){
      const s=other.getBoundingClientRect()
      if(Math.min(r.right,s.right)-Math.max(r.left,s.left)>2&&Math.min(r.bottom,s.bottom)-Math.max(r.top,s.top)>3)
        issues.push(t.textContent+" overlaps "+other.textContent)
    }
 }
 const shapes=[...svg.querySelectorAll('.example :is(rect,circle,path,image,ellipse)')].filter(visible)
 const drawing=shapes.map(e=>[e.outerHTML,['a','b','c','d','e','f'].map(x=>e.getScreenCTM()[x]),getComputedStyle(e).strokeDashoffset])
 return {issues,captions:captions.map(t=>t.textContent),drawing:JSON.stringify(drawing)}
}"""
root=Path(sys.argv[1] if len(sys.argv)>1 else 'dist')
ids=[p['id'] for p in json.loads(Path('coverage.json').read_text())['articles']]
with AssetServer(('127.0.0.1',0),partial(Handler,directory=str(root))) as srv,sync_playwright() as p:
    Thread(target=srv.serve_forever,daemon=True).start()
    url=f'http://127.0.0.1:{srv.server_port}/'
    browser=p.chromium.launch(executable_path=which('chromium'),args=['--no-sandbox'])
    errors=[]
    def page(**kwargs):
        t=browser.new_page(**kwargs)
        t.set_default_timeout(3500)
        t.on('pageerror',lambda e:errors.append(str(e)))
        t.on('console',lambda m:errors.append((m.location,m.text[:140])) if m.type=='error' else None)
        t.goto(url+'?size=all')
        t.evaluate("document.fonts.ready")
        return t
    t=page(viewport={'width':1280,'height':830},reduced_motion='no-preference')
    assert not t.evaluate("performance.getEntriesByType('resource').some(e=>e.name.endsWith('.preview.svg'))")
    seen=set()
    for slug in ids:
        card=t.locator('article[data-id="'+slug+'"]')
        target=card.locator('.cover')
        target.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        height=card.evaluate('e=>e.offsetHeight')
        target.hover()
        svg=target.locator('.preview svg')
        svg.wait_for()
        assert t.locator('.preview').count()==1,slug
        captions,frames=[],set()
        for ms in [1350,3020,4720]:
            result=svg.evaluate(inspect_stage,ms)
            assert not result['issues'],(slug,ms,result['issues'])
            assert len(result['captions'])==1,(slug,ms,result['captions'])
            frames.add(result['drawing'])
            captions+=result['captions']
        assert len(set(captions))==len(frames)==3,(slug,captions,len(frames))
        assert tuple(captions) not in seen,slug
        seen.add(tuple(captions))
        assert card.evaluate('e=>e.offsetHeight')==height,slug
        t.mouse.move(2,2)
        assert t.locator('.preview').count()==0,slug
    print(len(seen),'unique previews passed all three stages and returned to their posters.')
    t.goto(url)
    link=t.locator('article a').first
    t.keyboard.press('Tab')
    link.focus()
    svg=link.locator('.preview svg')
    svg.wait_for()
    assert svg.evaluate('e=>e.getAnimations({subtree:true})[0].currentTime<1200')
    t.keyboard.press('Escape')
    assert not t.locator('.preview').count()
    t.emulate_media(reduced_motion='reduce')
    link.hover()
    link.locator('.preview.still').wait_for()
    assert svg.evaluate("e=>e.getAnimations({subtree:true}).every(a=>a.playState==='paused')")
    assert svg.evaluate(inspect_stage,0)['captions']==['“cat” gets 70% of the weight']
    t.close()
    t=page(has_touch=True,is_mobile=True,viewport={'width':320,'height':745},color_scheme='dark')
    for width in [320,375,390,611,871,1024]:
        t.set_viewport_size({'width':width,'height':745})
        assert t.evaluate("""[...document.querySelectorAll('article')].every(c=>{
          const box=s=>c.querySelector(s).getBoundingClientRect()
          return box('.preview-toggle').left>=box('time').right-1 &&
            box('.preview-toggle').top>=box('.cover').bottom-1 &&
            box('.preview-toggle').right<=box('.bookmark').left+1
        })"""),width
    t.set_viewport_size({'width':375,'height':790})
    t.evaluate('''()=>{
      window.maxPreviews=0
      new MutationObserver(()=>{
        window.maxPreviews=Math.max(window.maxPreviews,document.querySelectorAll('.cover .preview').length)
      }).observe(document.querySelector('#cards'),{childList:true,subtree:true})
    }''')
    def center(slug):
        card=t.locator('article[data-id="'+slug+'"]')
        card.locator('.cover').evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        return card
    # No hover or tap. Test every tile, then scroll back and verify replay.
    for slug in ids+[ids[0]]:
        card=center(slug)
        card.locator('.preview svg').wait_for()
        assert card.locator('.preview-toggle').get_attribute('aria-pressed')=='true',slug
        assert card.locator('.preview').evaluate("el=>el.getAnimations({subtree:true}).some(a=>a.playState==='running')"),slug
    assert t.evaluate('window.maxPreviews')==1
    first=t.locator('.preview-toggle').first
    first.tap()
    t.evaluate("scrollBy({top:5,behavior:'instant'})")
    t.wait_for_timeout(350)
    assert not t.locator('.preview').count()
    first.tap()
    t.locator('.preview').wait_for()
    center('forest')
    t.locator('[data-id=attention] .preview').wait_for(state='detached',timeout=1000)
    t.locator('[data-id=forest] .preview').wait_for()
    t.emulate_media(reduced_motion='reduce')
    t.wait_for_timeout(300)
    assert not t.locator('.preview').count()
    t.evaluate("localStorage.setItem('decodeLLMs.motion','true')")
    t.emulate_media(reduced_motion='no-preference')
    center('diffusion')
    t.wait_for_timeout(350)
    assert not t.locator('.preview').count()
    t.evaluate("localStorage.removeItem('decodeLLMs.motion')")
    center('attention')
    t.locator('[data-id=attention] .preview').wait_for()
    print(len(ids),'tiles passed mobile autoplay, one-at-a-time playback, scroll, stop, replay and motion preference checks.')
    t.locator('article a').first.tap()
    t.wait_for_url('**/papers/attention.html')
    assert not errors,errors[:4]
    print('Keyboard replay, motion preference, touch controls, dark theme and single-tap navigation passed.')
    browser.close()
    srv.shutdown()
