"""Exercise an ordered animation, the source index, focus, replay and global motion."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Thread
from playwright.sync_api import sync_playwright
import sys
class Server(SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
dist=Path(sys.argv[1] if len(sys.argv)>1 else 'dist')
with ThreadingHTTPServer(('127.0.0.1',0),partial(Server,directory=str(dist))) as server,sync_playwright() as p:
 Thread(target=server.serve_forever,daemon=True).start()
 root=f'http://127.0.0.1:{server.server_port}/papers/'
 b=p.chromium.launch(executable_path=which('chromium'),args=['--no-sandbox'])
 t=b.new_page(viewport={'width':390,'height':800},reduced_motion='reduce')
 t.set_default_timeout(8000)
 errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.goto(root+'attention.html')
 t.locator('.visual-index summary').press('Enter')
 t.locator('.visual-index a').first.click()
 assert t.url.endswith('#visual-3-1')
 f=t.locator('#visual-3-1')
 slide=f.locator('input')
 slide.press('End')
 value=slide.input_value()
 t.wait_for_timeout(1250)
 assert slide.input_value()==value
 f.locator('.play-figure').click()
 t.wait_for_function("v=>document.querySelector('#visual-3-1 input').value!==v",arg=value)
 f.locator('.play-figure').click()
 assert f.locator('.play-figure').get_attribute('title')=='Resume animation'
 slide.press('Home')
 f.locator('.enlarge').click()
 assert f.locator('.art-scroll.expanded').count()==1
 assert not errors,errors
 t.emulate_media(reduced_motion='no-preference')
 for name in ['diffusion','attention']:
  t.goto(root+name+'.html')
  t.evaluate("localStorage.removeItem('decodeLLMs.motion')")
  t.reload()
  # The sampler inserts controls after decoding its images. Center the
  # illustration only after those controls and the web fonts have settled.
  t.evaluate('document.fonts.ready')
  if name=='diffusion':t.wait_for_selector('#column[aria-valuetext]')
  fig=t.locator('.study figure[data-widget]').first
  fig.evaluate("el=>el.scrollIntoView({block:'center'})")
  first=fig.locator('input').input_value()
  t.wait_for_function("v=>document.querySelector('.study [data-widget] input').value!==v",arg=first)
  t.locator('#motion').click()
  assert t.locator('#motion').get_attribute('aria-pressed')=='true'
  assert fig.locator('.play-figure').get_attribute('title')=='Resume animation'
  state=fig.locator('input').input_value()
  t.wait_for_timeout(500)
  assert state==fig.locator('input').input_value()
  t.locator('#motion').click()
  assert fig.locator('.play-figure').get_attribute('title')=='Pause animation'
  fig.locator('input').press('End')
  assert fig.locator('.play-figure').get_attribute('title')=='Play animation'
 assert not errors,errors
 b.close()
print('Figure lookup, automatic playback, reduced motion, manual replay, pause, zoom and keyboard control passed.')
