"""Test device defaults, switching, cross-page storage and upright artwork."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Thread
from playwright.sync_api import sync_playwright
from zipfile import ZipFile
import sys
class Server(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
dist=Path(sys.argv[1] if len(sys.argv)>1 else 'dist')
with ZipFile(dist/'decodeLLMs-brand.zip') as z:
 for file in z.namelist():
  if file.endswith('.svg'):assert b'skewX' not in z.read(file),file
with ThreadingHTTPServer(('127.0.0.1',0),partial(Server,directory=str(dist))) as server,sync_playwright() as p:
 Thread(target=server.serve_forever,daemon=True).start()
 root=f'http://127.0.0.1:{server.server_port}/'
 browser=p.chromium.launch(executable_path=which('chromium'),args=['--no-sandbox'])
 ctx=browser.new_context(color_scheme='dark',reduced_motion='reduce')
 t=ctx.new_page()
 errors=[]
 t.on('pageerror',lambda e: errors.append(str(e)))
 t.set_default_timeout(3500)
 t.goto(root)
 t.wait_for_selector('html[data-theme=dark]')
 t.emulate_media(color_scheme='light')
 t.wait_for_selector('html[data-theme=light]')
 t.get_by_role('button',name='Switch to dark theme').press('Enter')
 for path in ['index.html','branding.html','marketing.html','launch.html']+[i.relative_to(dist).as_posix() for i in sorted((dist/'papers').glob('*.html'))]:
  t.goto(root+path)
  assert t.locator('html').get_attribute('data-theme')=='dark',path
  assert t.evaluate("getComputedStyle(document.body).backgroundColor==='rgb(21, 21, 34)'"),path
  art=t.locator('.signature' if path=='launch.html' else 'header .brand-wordmark')
  assert art.locator('.brand-letters path').count()==10,path
  assert art.locator('.token-stack rect').count()==3,path
  assert art.locator('.brand-letters path').last.evaluate("el=>getComputedStyle(el).fill")=='rgb(193, 173, 255)',path
  assert art.locator('.front').evaluate("el=>getComputedStyle(el).fill")=='rgb(255, 235, 184)',path
  assert art.evaluate("el=>el.getAnimations({subtree:true}).length===0"),path
  for w in (320,390,768,1280):
   t.set_viewport_size({'width':w,'height':768})
   assert t.evaluate('document.documentElement.scrollWidth<=innerWidth'),(path,w)
   assert t.locator('#theme').is_visible()
  if path.startswith('papers/'):
   assert t.locator('.study .citation').count()>=4,path
 other=ctx.new_page()
 other.goto(root+'marketing.html')
 t.get_by_role('button',name='Switch to light theme').click()
 other.wait_for_selector('html[data-theme=light]')
 t.reload()
 assert t.locator('html').get_attribute('data-theme')=='light'
 assert not errors,errors
 browser.close()
print('Theme defaults, keyboard switching, persistence, cross-tab sync, upright logos and dark layouts passed.')
