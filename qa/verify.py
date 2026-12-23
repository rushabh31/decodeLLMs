"""Verify article content, rendered diagrams, sliders and reciprocal navigation."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright
from collections import Counter
from functools import partial
from http.server import SimpleHTTPRequestHandler
from asset_server import AssetServer
from threading import Thread
import json,os,sys
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
folder=sys.argv[1] if len(sys.argv)>1 else 'dist'
docs=json.loads(Path('coverage.json').read_text())['articles']
assert len({a['source'] for a in docs})==len(docs) and len(docs)>=145
assert len(Counter(a['category'] for a in docs))==23
assert min(Counter(a['category'] for a in docs).values())>=3
root=Path(folder)
# Check for removed directory branding separately from the paper citations.
for file in [*root.rglob('*.html'),root/'assets'/json.loads(Path('coverage.json').read_text())['version']/'home.js']:
 text=file.read_text().lower()
 for term in ['llm top 100','llm+top+100','awesome ai research papers','reading list','reading-list','johnsonlee','awelist']:
  assert term not in text,(file,term)
checks='''(flag)=>{
const issues=[]
const scan=(svg,id,val)=>{
  const vv=svg.viewBox.baseVal,tag=id+':'+val
  if(/NaN|undefined|Infinity/.test(svg.innerHTML))issues.push(tag+'invalid')
  let tt=[...svg.querySelectorAll('text')].map(e=>[e.textContent,e.getBBox(),e])
  for(const [s,r,el] of tt){
    if(el.closest('[transform]'))continue
    if(r.x<-2||r.x+r.width>vv.width+2||r.y<-3||r.y+r.height>vv.height+4)issues.push(tag+' outside '+s)
    for(const [st,rt,et] of tt){
      if(et===el||et.closest('[transform]'))continue
      if(Math.min(r.x+r.width,rt.x+rt.width)-Math.max(r.x,rt.x)>4&&Math.min(r.y+r.height,rt.y+rt.height)-Math.max(r.y,rt.y)>6) issues.push(tag+' label clash '+s+' vs '+st)
    }
  }
}
document.querySelectorAll('details').forEach(d=>d.open=true)
let values=0
document.querySelectorAll('.lesson-figure').forEach((f,i)=>{
 let el=f.querySelector('input'),svg=f.querySelector('svg')
 scan(svg,i,'initial')
 if(!el)return
 let save=el.value
 const lo=+el.min,hi=+el.max,step=+el.step,N=Math.round((hi-lo)/step)
 for(let j=0;j<=N;j+=flag?1:N){
  el.value=lo+j*step
  el.dispatchEvent(new Event('input'))
  scan(svg,i,el.value)
  values++
 }
 el.value=save;el.dispatchEvent(new Event('input'))
})
if(document.body.scrollWidth>innerWidth)issues.push("overall overflow")
if(document.body.innerText.match(/NaN|undefined|Infinity/))issues.push('unresolved content')
if([...document.querySelectorAll('details')].some(d=>d.scrollWidth>d.offsetWidth+1))issues.push('note overflow')
return [issues,values]
}'''
errors=[];issues=[];states=0
with AssetServer(('127.0.0.1',0),partial(Handler,directory=folder)) as server,sync_playwright() as p:
 Thread(target=server.serve_forever,daemon=True).start()
 url='http://127.0.0.1:%d/'%server.server_port
 browser=p.chromium.launch(executable_path=which('chromium'),args=['--no-sandbox'])
 t=browser.new_page(reduced_motion='reduce')
 t.on('pageerror',lambda err:errors.append([t.url,str(err)[:180]]))
 t.on('response',lambda r:errors.append([r.url,r.status]) if r.status>=400 else None)
 t.on('console',lambda m:errors.append([t.url,m.location,m.text[:200]]) if m.type=='error' else None)
 t.goto(url)
 t.evaluate('Promise.all([...document.images].map(el=>{el.loading="eager";return el.decode()}))')
 assert t.locator('#cards article').count()==len(docs)
 for c in docs:
  slug=c['id']
  t.set_viewport_size({'width':1280,'height':870})
  t.goto(url+'papers/'+slug+'.html')
  t.evaluate('document.fonts.ready')
  assert t.locator('figure').count()==c['figures']
  assert t.locator('input[type=range]').count()==c['controls']
  assert t.locator('#mark').count()==1
  assert t.locator('audio,video,iframe').count()==0
  if slug=='diffusion':
   t.wait_for_selector('#column[aria-valuetext]')
   custom=t.evaluate(Path(__file__).with_name('pilot.js').read_text())
   assert custom=={'amount':1000,'practice-amount':1000,'prediction':201,'shade':231,'miss':36,'iteration':40,'column':20,'metric':3},custom
   t.locator('#amount').fill('500')
   assert t.inner_text('#inputStep')=='Step 500'
   assert t.input_value('#practice-amount')=='500'
   t.locator('#practice-amount').fill('245')
   assert t.input_value('#amount')=='245'
   assert t.locator('article section:not(#check):not(#everyday):not(.study)').count()==9
   assert t.evaluate('''Array.from(document.querySelectorAll('article section:not(#check):not(#everyday):not(.study)')).every(s=>s.querySelector('figure input,figure button'))''')
   t.locator('#metric').fill('3')
   assert t.locator('.bars b').all_text_contents()==['3.70','3.75']
   t.locator('#column').press('End')
   assert t.evaluate("(()=>{const c=[...document.querySelectorAll('#loupe canvas')];return c.length===3&&c[1].toDataURL()===c[2].toDataURL()})()")
   t.locator('#column').press('Home')
   assert t.evaluate("(()=>{const c=[...document.querySelectorAll('#loupe canvas')];return c[1].toDataURL()!==c[2].toDataURL()})()")
   t.locator('#switch-run').click()
   assert 'Run 2' in t.inner_text('#checkpoint')
   old=t.locator('#foxEnd').get_attribute('src')
   t.locator('#new-seed').click()
   assert old!=t.locator('#foxEnd').get_attribute('src')
   t.locator('#iteration').fill('975')
   assert t.inner_text('#done')=='975 → 1000'
   t.locator('#prediction').fill('80')
   assert t.inner_text('#diff')=='0.00'
   t.locator('#miss').fill('0')
   assert t.evaluate('$("lightOut").toDataURL()===$("heavyOut").toDataURL()')
   t.evaluate('scrollTo(0,0)')
  if os.getenv('SHOTS') and slug in ['attention','clip','latent','vae','diffusion','forest','rag']:
   t.screenshot(path='qa/live-'+slug+'.png',full_page=True)
  for w in [1280,360]:
   t.set_viewport_size({'width':w,'height':800})
   found,n=t.evaluate(checks,w==1280)
   if found: issues.append((slug,w,len(found),found[:5]))
   if w==1280:states+=n
  t.evaluate('Promise.all([...document.images].map(el=>{el.loading="eager";return el.decode()}))')
  t.locator('#mark').click()
  assert t.locator('#mark').get_attribute('aria-pressed')=='true'
  assert t.locator('.related a').count()>=4
  for href in t.eval_on_selector_all('a[href]','els=>els.map(e=>new URL(e.getAttribute("href"),document.baseURI).href)'):
   if href.startswith(url): assert (root/href.split(url)[1].split('?')[0].split('#')[0]).exists(),href
 t.goto(url+'?saved=1&size=all')
 assert t.locator('article:visible').count()==len(docs)
 t.click('article[data-id=diffusion] a')
 t.wait_for_selector('#loupe canvas')
 t.click('#mark')
 t.click('#back')
 t.wait_for_selector('article:visible')
 assert t.locator('article:visible').count()==len(docs)-1
 print('Guides',len(docs),'Figures',sum(d['figures'] for d in docs),'Slider settings checked for SVG guides',states)
 print('Diffusion custom settings checked',sum(custom.values()),'Total slider settings',states+sum(custom.values()))
 print('Issues',issues,'Errors',errors[:10])
 assert not errors and not issues
 server.shutdown()
