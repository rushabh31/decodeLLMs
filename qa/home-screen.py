"""Capture homepage in Chromium. Pass a freshly built site directory or use dist."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from shutil import which
from playwright.sync_api import sync_playwright
import sys

class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

folder=sys.argv[1] if len(sys.argv)>1 else 'dist'
with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=folder)) as server,sync_playwright() as p:
    Thread(target=server.serve_forever,daemon=True).start()
    b=p.chromium.launch(executable_path=which('chromium'),args=['--no-sandbox'])
    t=b.new_page()
    t.on('pageerror',lambda err:print(str(err)))
    for w in [1440,1024,768,390,320]:
        t.set_viewport_size({'width':w,'height':940})
        t.goto(f'http://127.0.0.1:{server.server_port}/')
        t.evaluate('document.fonts.ready')
        t.screenshot(path=f'qa/home-{w}.png')
    server.shutdown()
