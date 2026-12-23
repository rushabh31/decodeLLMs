"""Check the rendered example captions against the selected step in every guide."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Thread
from playwright.sync_api import sync_playwright
import sys

class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass

# Keep intersection, layout and CSS native. Advance the frame clock in batches
# so a catalog run need not wait nine seconds per paper.
drive="""figure=>{
  const pending=new Map()
  let id=0,now
  window.requestAnimationFrame=fn=>{pending.set(++id,fn);return id}
  window.cancelAnimationFrame=key=>pending.delete(key)
  window.advance=count=>{
    now??=performance.now()
    for(let i=0;i<count;i++){
      now+=100
      const batch=[...pending.values()]
      pending.clear()
      for(const fn of batch)fn(now)
    }
    const captions=[...figure.querySelectorAll('.preview > svg > g.cue > text')]
    const visible=captions.filter(t=>Number(getComputedStyle(t.parentNode).opacity)>.5)
    const input=figure.querySelector('input:checked')
    return [input.value,figure.querySelector('.example-toggle').dataset.action,
      visible.length===1&&input.getAttribute('aria-label').endsWith(visible[0].textContent),
      figure.offsetHeight]
  }
  figure.scrollIntoView({block:'center',behavior:'instant'})
}"""
center="el=>el.scrollIntoView({block:'center',behavior:'instant'})"
moment="el=>el.style.getPropertyValue('--moment')"
dist=Path(sys.argv[1] if len(sys.argv)>1 else 'dist')
with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(dist))) as server,sync_playwright() as p:
    Thread(target=server.serve_forever,daemon=True).start()
    root=f'http://127.0.0.1:{server.server_port}/papers/'
    browser=p.chromium.launch(executable_path=which('chromium'),args=['--no-sandbox'])
    errors=[]
    t=browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
    t.on('pageerror',lambda e:errors.append(str(e)))
    t.set_default_timeout(5000)
    fig=t.locator('#everyday figure')
    toggle=fig.locator('.example-toggle')
    scene=fig.locator('.preview')
    replay=fig.locator('.example-replay')
    pages=sorted((dist/'papers').glob('*.html'))
    for path in pages:
        t.goto(root+path.name)
        t.evaluate('document.fonts.ready')
        assert toggle.get_attribute('data-action')=='play',path
        height=fig.evaluate('el=>el.offsetHeight')
        fig.evaluate(drive)
        t.wait_for_function("document.querySelector('.example-toggle').dataset.action==='pause'",polling=25)
        for count,step,action in [(24,'1','pause'),(30,'2','pause'),(30,'3','pause'),(10,'3','done')]:
            state=t.evaluate('advance('+str(count)+')')
            assert state==[step,action,True,height],(path,state)
        replay.evaluate('el=>el.click()')
        assert t.evaluate('advance(5)')==['1','pause',True,height],path
        assert not errors,errors
    print(len(pages),'examples passed scroll activation, three captions, completion and replay.')

    # Real time, including a direct link and a tap on the currently selected step.
    t.goto(root+'forest.html#everyday')
    t.wait_for_function("document.querySelector('.example-toggle').dataset.action==='pause'")
    t.wait_for_timeout(450)
    toggle.tap()
    paused=scene.evaluate(moment)
    assert toggle.get_attribute('data-action')=='resume'
    t.evaluate("scrollTo({top:0,behavior:'instant'})")
    t.wait_for_timeout(180)
    fig.evaluate(center)
    t.wait_for_timeout(320)
    assert scene.evaluate(moment)==paused
    toggle.tap()
    t.wait_for_function("document.querySelector('#everyday input:checked').value==='2'")
    t.evaluate("scrollTo({top:0,behavior:'instant'})")
    t.wait_for_function("document.querySelector('.example-toggle').dataset.action==='resume'")
    offscreen=scene.evaluate(moment)
    t.wait_for_timeout(300)
    assert scene.evaluate(moment)==offscreen
    fig.evaluate(center)
    t.wait_for_function("document.querySelector('.example-toggle').dataset.action==='pause'")
    fig.locator('input:checked').tap()
    assert toggle.get_attribute('data-action')=='resume'
    fig.locator('input:checked').press('ArrowLeft')
    assert fig.locator('input[value="1"]').is_checked()
    replay.press('Enter')
    t.locator('#motion').click()
    assert toggle.get_attribute('data-action')=='resume'
    t.locator('#motion').click()
    t.wait_for_function("document.querySelector('.example-toggle').dataset.action==='pause'")
    t.emulate_media(reduced_motion='reduce',color_scheme='dark')
    t.wait_for_function("document.querySelector('.example-toggle').dataset.action==='resume'")
    t.goto(root+'diffusion.html#everyday')
    t.wait_for_timeout(400)
    assert toggle.get_attribute('data-action')=='play'
    assert fig.locator('input[value="3"]').is_checked()
    toggle.tap()
    t.wait_for_timeout(400)
    assert toggle.get_attribute('data-action')=='pause' and fig.locator('input[value="1"]').is_checked()
    assert not errors,errors
    # A browser may report the initial layout and a fragment jump in one
    # batch. Exercise both orders for the two independent animation players.
    sample=browser.new_page()
    sample.add_init_script("""window.observers=new Map()
      window.IntersectionObserver=class{
        constructor(report){this.report=report}
        observe(scene){observers.set(scene,this.report)}
      }""")
    sample.goto(root+'forest.html')
    for selector,button in [('#everyday .preview','.example-toggle'),
                            ('.lesson-figure .art-scroll','.play-figure')]:
        actions=sample.evaluate("""([selector,button])=>{
          const scene=document.querySelector(selector), report=observers.get(scene)
          return [[0,1],[1,0]].map(ratios=>{
            report(ratios.map(r=>({target:scene,isIntersecting:r>0,intersectionRatio:r})))
            return document.querySelector(button).dataset.action
          })
        }""",[selector,button])
        assert actions==['pause','play'],(selector,actions)
    browser.close()
    print('Pause, resume, scroll away, keyboard, touch and reduced motion passed.')
