"""Check every guided drawing and its captions on a phone, then drive the animation clock."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Thread
from playwright.sync_api import sync_playwright
import sys


class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass


check="""async()=>{
  for(const d of document.querySelectorAll('details:has(.scene-aside)'))d.open=true
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
  const boxes=[...document.querySelectorAll('figure:not(#everyday figure),.scene-aside')]
  const errors=[]
  const record=boxes.map((box,n)=>{
    const step=box.querySelectorAll('.scene-step')
    const caption=box.querySelector('.scene-caption')
    const toggle=box.querySelector('.play-figure')
    const replay=box.querySelector('.replay-figure')
    const id=box.id||box.closest('section')?.id||n
    if(step.length!==3||!caption||!replay||toggle?.dataset.action!=='play')
      errors.push([id,'missing controls or played with reduced motion'])
    return {box,step,caption,toggle,replay,id,seen:new Set(),pictures:new Set()}
  })
  if(errors.length)return [0,errors]
  for(let i=0;i<3;i++){
    for(const {step} of record)step[i].click()
    for(const r of record){
      const {box,step,caption,toggle,replay,id,seen}=r
      const text=caption.textContent.trim()
      if(!text||/undefined|NaN/.test(text)||!step[i].ariaLabel.endsWith(text))errors.push([id,i,text,step[i].ariaLabel])
      seen.add(text)
      const svg=box.querySelector('.art-scroll>svg,.scene-spot')
      if(svg)r.pictures.add(svg.outerHTML)
      else if(box.querySelector('.spotlit'))r.pictures.add([...box.querySelectorAll('*')].map(n=>+n.classList.contains('spotlit')).join(''))
      else r.pictures.add(box.querySelector('input[type=range]')?.value)
      if(box.dataset.stage!=i+1||step[i].ariaPressed!=='true'||box.querySelectorAll('.scene-step[aria-pressed=true]').length!==1)
        errors.push([id,'wrong step',i])
      if(toggle.dataset.action!==(i===2?'done':'resume'))errors.push([id,'wrong player state',i])
      if(!caption.offsetHeight)errors.push([id,'hidden caption',i])
      if(i===0)r.height=caption.offsetHeight
      if(r.height!==caption.offsetHeight)errors.push([id,'changed caption height',i,r.height,caption.offsetHeight])
      for(const b of [toggle,step[i],replay]){
        const rect=b.getBoundingClientRect()
        if(rect.width<44||rect.height<44||rect.left<0||rect.right>innerWidth+1)
          errors.push([id,'control geometry',rect.left,rect.right,rect.height])
      }
    }
    if(document.documentElement.scrollWidth>innerWidth)errors.push(['page overflow',i])
  }
  for(const {id,seen,pictures} of record){
    if(seen.size!==3)errors.push([id,'repeated caption',...seen])
    if(pictures.size!==3)errors.push([id,'repeated visual checkpoint'])
  }
  return [boxes.length,errors]
}"""

drive="""box=>{
  let next=0,now
  const pending=new Map()
  window.requestAnimationFrame=fn=>{pending.set(++next,fn);return next}
  window.cancelAnimationFrame=id=>pending.delete(id)
  const toggle=box.querySelector('.play-figure')
  window.advance=count=>{
    now??=performance.now()
    for(let i=0;i<count;i++){
      now+=100
      const batch=[...pending.values()]
      pending.clear()
      for(const fn of batch)fn(now)
    }
    const current=box.querySelector('.scene-step[aria-pressed=true]')
    const matches=current?.ariaLabel.endsWith(box.querySelector('.scene-caption').textContent)
    return [box.dataset.stage,toggle.dataset.action,matches]
  }
  box.scrollIntoView({block:'center',behavior:'instant'})
}"""

dist=Path(sys.argv[1] if len(sys.argv)>1 else 'dist')
with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(dist))) as server,sync_playwright() as p:
    Thread(target=server.serve_forever,daemon=True).start()
    root=f'http://127.0.0.1:{server.server_port}/papers/'
    browser=p.chromium.launch(executable_path=which('chromium'),args=['--no-sandbox'])
    errors=[]
    t=browser.new_page(viewport={'width':320,'height':800},reduced_motion='reduce',is_mobile=True,has_touch=True)
    t.on('pageerror',lambda e:errors.append(str(e)))
    t.set_default_timeout(7000)
    pages=sorted((dist/'papers').glob('*.html'))
    total=0
    for path in pages:
        t.goto(root+path.name)
        t.evaluate('document.fonts.ready')
        if path.stem=='diffusion':t.wait_for_selector('#opening .scene-step')
        count,issues=t.evaluate(check)
        assert count and not issues and not errors,(path.name,issues[:10],errors)
        total+=count
    print(total,'illustrations across',len(pages),'guides passed three distinct caption, step, layout and reduced motion checks.')

    t.goto(root+'diffusion.html')
    t.wait_for_selector('#opening .scene-step')
    t.locator('#practice-amount').press('End')
    assert t.locator('#amount').input_value()=='1000'
    assert '1000' in t.locator('#mixFig .scene-caption').inner_text()
    t.locator('#mixFig .scene-step').first.tap()
    assert t.locator('#practice-amount').input_value()=='1'
    t.goto(root+'forest.html')
    tree=t.locator('#step-3 figure').first
    tree.locator('.scene-step').first.press('End')
    assert tree.locator('.compare-pair').count()==1
    tree.locator('.scene-step').last.press('ArrowLeft')
    assert tree.locator('.compare-pair').count()==0 and tree.get_attribute('data-stage')=='2'
    tree.locator('input').press('Home')
    assert tree.get_attribute('data-stage')=='1'
    t.emulate_media(reduced_motion='no-preference')
    t.set_viewport_size({'width':1000,'height':900})
    for paper,selector in [('attention','#step-1 figure'),('attention','#paper-11 figure:not([data-widget])'),
                           ('forest','#step-3 figure'),('diffusion','#mixFig')]:
        t.goto(root+paper+'.html')
        box=t.locator(selector).first
        box.locator('.scene-step').first.wait_for()
        box.evaluate(drive)
        t.wait_for_function("s=>document.querySelector(s+' .play-figure').dataset.action==='pause'",arg=selector,polling=25)
        assert t.evaluate('advance(25)')==['1','pause',True],selector
        toggle=box.locator('.play-figure')
        toggle.evaluate('el=>el.click()')
        assert t.evaluate('advance(55)')==['1','resume',True],selector
        toggle.evaluate('el=>el.click()')
        for ticks,step,action in [(36,'2','pause'),(36,'3','pause'),(16,'3','done')]:
            state=t.evaluate('advance('+str(ticks)+')')
            assert state==[step,action,True],(selector,state)
        box.locator('.replay-figure').evaluate('el=>el.click()')
        assert t.evaluate('advance(5)')==['1','pause',True],selector
    assert not errors,errors
    browser.close()
print('Keyboard, linked ranges, side-by-side comparison, autoplay, pause, resume and replay passed.')
