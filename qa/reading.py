"""Check the outline, magnification, accessibility labels and saved motion preference."""
from pathlib import Path
from functools import partial
from shutil import which
from threading import Thread
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
import json,sys
class Server(SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(Server,directory=sys.argv[1] if len(sys.argv)>1 else 'dist')) as server, sync_playwright() as p:
 Thread(target=server.serve_forever,daemon=True).start()
 root=f'http://127.0.0.1:{server.server_port}/papers/'
 b=p.chromium.launch(executable_path=which('chromium'),args=['--no-sandbox'])
 t=b.new_page(viewport={'width':320,'height':740},reduced_motion='reduce')
 errors=[]
 t.on('pageerror',lambda e: errors.append(str(e)))
 t.set_default_timeout(4000)
 expanded={json.loads(f.read_text())['id'] for f in Path('collection').glob('*.json')}
 for guide in json.loads(Path('coverage.json').read_text())['articles']:
  slug=guide['id']
  t.goto(root+slug+'.html')
  t.evaluate('document.fonts.ready')
  assert t.locator('#motion').get_attribute('aria-pressed')=='true',slug
  assert t.locator('.outline a').count()==t.locator('article section h2').count()+1,slug
  detail=guide['clarification']
  inset=t.locator('#'+detail['at']+' > #closer-look')
  assert inset.locator('h3').text_content()==detail['heading'],slug
  assert inset.locator('figure#closer-diagram label').text_content()==detail['label'],slug
  assert t.locator('.outline .closer-link').get_attribute('href')=='#'+detail['anchor'],slug
  assert t.locator('.outline a').count()>=5
  assert t.locator('.study').count()==len(guide['topics'])>=4,slug
  assert guide['figures']>=14,slug
  assert t.locator('.jump-worked[href="#worked"]').count()==1,slug
  worked=t.locator('#worked ~ .study')
  assert worked.count()>=1,slug
  title='Worked example' if worked.count()==1 else 'Worked examples'
  assert t.locator('#worked b').inner_text()==title,slug
  assert t.locator('.outline strong').all_text_contents()[-2:]==[title,'Check your understanding'],slug
  if slug in expanded:
   assert len(guide['topics'])>=9,slug
   assert worked.count()>=5,slug
   assert t.locator('#worked ~ .study .visual-reading a').get_attribute('href')==guide['reading']['url'],slug
  assert t.locator('.comparison table').count()==guide['tables']>=1,slug
  companion=guide['reading']
  target=t.locator('figure#'+companion['anchor']+'[data-widget]')
  assert target.locator('label').inner_text()==companion['label'],slug
  assert t.locator('figure#'+companion['anchor']+' + .visual-reading a').get_attribute('href')==companion['url'],slug
  assert t.locator('.visual-reading p').inner_text()==companion['lesson'],slug
  assert t.locator('figure image,figure img[src^="http"]').count()==(3 if slug=='diffusion' else 0),slug
  if slug=='diffusion':
   # The three frames in this recap come from our own toy sampler.
   run=json.loads(Path('pilot/runs.json').read_text())[0]['state']
   assert t.locator('#everyday image').evaluate_all("xs=>xs.map(x=>x.getAttribute('href'))")==[run[str(i)] for i in [1000,175,0]]
  assert t.locator('#everyday + #check').count()==1,slug
  assert t.locator('#everyday h2').inner_text()==guide['everyday']['question'],slug
  assert t.locator('#everyday > p').count()==2,slug
  t.locator('.guide-nav > a[href="#everyday"]').click()
  assert t.url.endswith('#everyday'),slug
  example=t.locator('#everyday')
  expected_height=example.evaluate('e=>e.offsetHeight')
  for n in [1,2,3]:
   choice=example.locator('input[value="'+str(n)+'"]')
   choice.check()
   labels=example.locator('.preview > svg > g.cue > text').evaluate_all('''els=>els.filter(el=>getComputedStyle(el.parentNode).opacity>0.5).map(el=>el.textContent)''')
   assert len(labels)==1 and choice.get_attribute('aria-label').endswith(labels[0]),(slug,n,labels)
   assert example.evaluate('e=>e.offsetHeight')==expected_height,slug
  assert t.locator('.study .citation').evaluate_all('(els)=>els.map(a=>a.href)')==[s['source'] for s in guide['topics']],slug
  assert t.locator('.study h2').all_text_contents()==[s['heading'] for s in guide['topics']],slug
  assert t.evaluate('''() => Array.from(document.querySelectorAll('.study')).every(s=>s.querySelector('.lesson-figure[data-widget] .play-figure'))'''),slug
  assert t.evaluate('''() => Array.from(document.querySelectorAll('.visual-index a')).every(a=>document.querySelector(a.hash)?.matches('figure[data-widget]'))'''),slug
  expected=[r['source'] for s in guide['topics'] for f in s['animations'] for r in f['refs']]
  assert t.locator('.fig-refs a').evaluate_all('(els)=>els.map(a=>a.href)')==expected,slug
  assert all(i['anchor'] for topic in guide['topics'] for i in topic['animations']),slug
  t.locator('.guide-nav a[href="#inside"]').click()
  assert t.url.endswith('#inside'),slug
  t.locator('.divider a').click()
  assert t.url.endswith('#contents') and t.locator('.outline').evaluate('(el)=>el.open'),slug
  assert t.evaluate("Array.from(document.querySelectorAll('.outline a')).every(a=>document.querySelector(a.hash)?.querySelector('h2,h3')?.textContent===a.textContent)"),slug
  t.locator('.outline a').last.click()
  assert t.url.endswith('#check'),slug
  t.locator('#check summary').press('Enter')
  assert t.locator('#check details p').first.is_visible()
  assert t.evaluate("document.documentElement.scrollWidth<=innerWidth"),slug
  if slug=='diffusion':continue
  fig=t.locator('figure[data-widget]').first
  assert t.locator('.takeaway').count()==1
  slider=fig.locator('input')
  initial=slider.input_value()
  fig.locator('.enlarge').click()
  assert fig.locator('.art-scroll').evaluate('(e)=>e.scrollWidth>e.clientWidth')
  assert slider.input_value()==initial
  slider.press('End')
  assert slider.get_attribute('aria-valuetext')
  state=slider.input_value()
  fig.locator('.enlarge').click()
  assert slider.input_value()==state
  assert t.evaluate("document.documentElement.scrollWidth<=innerWidth"),slug
 t.goto(root+'attention.html')
 mix=t.locator('#step-6')
 assert '[1.24, 0.43]' in mix.locator('.art-scroll svg').text_content()
 mix.locator('input').fill('0')
 assert '[0.47, 0.85]' in mix.locator('.art-scroll svg').text_content()
 assert '25.9%' in mix.locator('.result').inner_text()
 t.locator('#motion').click()
 t.goto(root+'diffusion.html')
 assert t.locator('#motion').get_attribute('aria-pressed')=='false'
 t.locator('#motion').click()
 t.goto(root+'vae.html')
 assert t.locator('#motion').get_attribute('aria-pressed')=='true'
 assert not errors,errors
 print('Passed outlines, everyday examples, transfer answers and mobile layout for every guide, SVG magnification tests and cross-guide motion settings.')
 b.close()
 server.shutdown()
