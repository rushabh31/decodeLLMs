"""Check native return links, diagram stability, single steps and motion preferences."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from shutil import which
from threading import Thread
from playwright.sync_api import sync_playwright
import sys

class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass

# Sample the viewport, not an animation flag. The old sticky target returned
# the same scrollY throughout. An instant jump visits just two positions.
jump="""async link=>{
  link.scrollIntoView({behavior:'instant',block:'center'})
  await new Promise(requestAnimationFrame)
  const samples=[scrollY]
  link.click()
  const target=document.querySelector(link.hash)
  const deadline=performance.now()+5000
  while(performance.now()<deadline){
    await new Promise(requestAnimationFrame)
    samples.push(scrollY)
    const y=target.getBoundingClientRect().top
    if((link.hash==='#top'?scrollY===0:y>=64&&y<=100)&&samples.at(-1)===samples.at(-2))break
  }
  return [samples[0],samples.at(-1),new Set(samples).size,target.getBoundingClientRect().top]
}"""
with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=sys.argv[1] if len(sys.argv)>1 else 'dist')) as srv,sync_playwright() as p:
    Thread(target=srv.serve_forever,daemon=True).start()
    url=f'http://127.0.0.1:{srv.server_port}/'
    browser=p.chromium.launch(executable_path=which('chromium'),args=['--no-sandbox'])
    for width,motion in [(390,'no-preference'),(1280,'no-preference'),(320,'reduce')]:
        t=browser.new_page(viewport={'width':width,'height':800},reduced_motion=motion)
        errors=[]
        t.on('pageerror',lambda e:errors.append(str(e)))
        # Check the final position after the sampler loads and table hints settle.
        for slug in ('diffusion','cards','attention'):
            t.goto(url+f'papers/{slug}.html#everyday')
            t.evaluate('document.fonts.ready')
            if slug=='diffusion':
                t.wait_for_function("document.querySelector('#checkpoint').textContent.includes('steps')")
            t.wait_for_function("""()=>{
                const top=document.querySelector('#everyday').getBoundingClientRect().top
                return top<=101
            }""",timeout=5000)
            top=t.locator('#everyday').evaluate("""async el=>{
                for(let i=0;i<5;i++)await new Promise(requestAnimationFrame)
                return el.getBoundingClientRect().top
            }""")
            assert 75<=top<=101,(slug,width,top)
            if slug=='cards':
                start,end,positions,_=t.locator('a[href="#top"]').last.evaluate(jump)
                assert start>1500 and end==0,(slug,width,start,end)
                assert (positions==2 if motion=='reduce' else positions>2),(slug,width,positions)
        for route,selector in [('index','footer a[href="#top"]'),('papers/diffusion','.guide-end a[href="#top"]'),('papers/esl','.return-link')]:
            t.goto(url+route+'.html'+('?size=all' if route=='index' else ''))
            t.evaluate('document.fonts.ready')
            if route.endswith('diffusion'):
                t.wait_for_function("document.querySelector('#checkpoint').textContent.includes('steps')")
            start,end,positions,top=t.locator(selector).last.evaluate(jump)
            assert start>end+1500,(route,width,start,end)
            assert (positions==2 if motion=='reduce' else positions>2),(route,width,positions)
            if route.endswith('esl'):
                assert 64<=top<=100 and t.locator('.outline').evaluate('o=>o.open'),(route,width,top)
            else:assert end==0,(route,width,end)
        t.goto(url+'papers/flamingo.html')
        t.evaluate('document.fonts.ready')
        if motion=='no-preference':
            t.locator('#motion').click()
            assert t.locator('.return-link').last.evaluate(jump)[2]==2
        fig=t.locator('figure[data-widget]').filter(has=t.locator('label',has_text='Training phase'))
        slider=fig.locator('input')
        slider.press('Home')
        first=slider.input_value()
        heights=[fig.evaluate('el=>el.offsetHeight')]
        for _ in range(3):
            fig.get_by_role('button',name='Next step').click()
            heights.append(fig.evaluate('el=>el.offsetHeight'))
        assert first!=slider.input_value() and len(set(heights))==1,(width,heights)
        for _ in range(3):fig.get_by_role('button',name='Previous step').click()
        assert slider.input_value()==first
        assert not errors,errors
        t.close()
    browser.close()
    srv.shutdown()
print('Smooth returns, sticky header clearance, reduced motion, stable readouts and single-step controls passed.')
