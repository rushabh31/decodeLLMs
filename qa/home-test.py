"""Test home controls and responsive sizing. Run after node build.mjs."""
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlparse, parse_qs
from shutil import which
from playwright.sync_api import sync_playwright
import sys,json

class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

@contextmanager
def serve(folder):
    with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=folder)) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        try: yield 'http://127.0.0.1:%d/'%server.server_port
        finally: server.shutdown()

with serve(sys.argv[1] if len(sys.argv)>1 else 'dist') as url, sync_playwright() as p:
    b=p.chromium.launch(executable_path=which('chromium'),args=['--no-sandbox'])
    t=b.new_context(viewport={'width':1366,'height':884}).new_page()
    t.set_default_timeout(6000)
    errors=[]
    t.on('pageerror',lambda err:errors.append(str(err)))
    t.goto(url)
    t.evaluate('document.fonts.ready')
    assert not errors,errors
    def query(): return parse_qs(urlparse(t.url).query)
    def visible(): return t.locator('article:visible').evaluate_all("els=>els.map(el=>el.dataset.id)")
    def years(): return t.locator('article:visible').evaluate_all("els=>els.map(el=>+el.dataset.year)")
    original=visible()
    guides=json.loads(Path('coverage.json').read_text())['articles']
    tiles=t.locator('#cards article').evaluate_all("""cards=>cards.map(card=>[
        card.dataset.id,card.querySelector('h2').innerText,card.querySelector('a').title,
        card.querySelector('.concept').innerText
    ])""")
    assert tiles==[[g['id'],g['title'],g['title'],g['concept']] for g in guides]
    for slug,concept in [('rag','RAG'),('forest','Random Forest'),('diffusion','Diffusion'),('bert','BERT')]:
        assert [c for i,_,_,c in tiles if i==slug]==[concept]
    fox=t.locator('.scene')
    motion=t.locator('#fox-motion')
    t.emulate_media(reduced_motion="no-preference")
    t.wait_for_function("document.querySelector('.fox-stage.playing:not(.away)')")
    def states():
        return fox.evaluate("f=>f.getAnimations({subtree:true}).map(a=>[a.animationName,a.playState])")
    animations=dict(states())
    assert all(animations.get(k)=='running' for k in ['fox-scan','fox-blink','fox-turn','fox-swish'])
    motion.click()
    assert motion.get_attribute('aria-label')=='Play fox animation'
    assert all(state=='paused' for name,state in states())
    t.reload()
    assert motion.get_attribute('aria-label')=='Play fox animation'
    motion.press('Enter')
    assert motion.get_attribute('aria-label')=='Pause fox animation'
    t.emulate_media(reduced_motion='reduce')
    motion.wait_for(state='hidden')
    assert states()==[]
    print('Paper titles, hover text, concept badges, fox playback, persistence and reduced motion passed.')
    entries=json.loads(Path('research/upstream.json').read_text())['entries']
    assert {e['id'] for e in entries} <= set(original)
    for entry in entries:
        t.fill('#q',entry['title'])
        assert entry['id'] in visible(),entry
    t.click('#erase')
    cats=t.locator('#category option').all_text_contents()[1:]
    links=json.loads(Path('research/llm-top-100.json').read_text())['entries']
    assert len(cats)==len({g['category'] for g in guides}|{row['category'] for row in links})+1
    t.select_option('#category','LLM Top 100')
    top=visible()
    assert len(top)==len(set(top))==100
    lookup={g['id']:g for g in guides}
    for row,id in zip(links,top):
        assert row.get('existing',id)==id
        if row.get('paper'):assert lookup[id]['source']==row['paper']
        elif not row.get('existing'):assert lookup[id]['source']==row['url']
    assert t.locator('article:visible').evaluate_all('items=>items.map(item=>+item.dataset.number)')==list(range(1,101))
    t.select_option('#category','')
    catYears=[]
    for cat in cats:
        t.select_option('#category',cat)
        ids=visible()
        if cat in {e['category'] for e in links}:
            assert ids==[id for id,e in zip(top,links) if e['category']==cat]
        assert len(ids)>=3 and query()['category']==[cat],(cat,ids)
        for year in set(years()):
            t.select_option('#year',str(year))
            assert set(years())=={year},(cat,year,years())
            assert query()['year']==[str(year)]
            catYears.append((cat,year))
        t.select_option('#year','')
    print(len(catYears),'category-year pairs passed.')
    t.click('#reset')
    assert original==visible()
    for keyword,expected in [('attention is all you need','attention'),('Vaswani','attention'),('gpt3','gpt3'),('word2vec','word2vec'),('Forest','forest'),('neural networks and deep learning 1989','backprop'),('Chinchilla','chinchilla'),('Ravi Larochelle','meta-lstm'),('HOG','hog'),('jay alammar','illustrated'),('Perceptron','perceptron'),('chain of thought','cot')]:
        t.fill('#q',keyword)
        assert expected in visible(),(keyword,visible())
        t.click('#erase')
    for name,target in [('Random Forest','forest'),('RAG','rag'),('DDPM','diffusion'),('SVM','svm')]:
        t.fill('#q',name)
        assert visible()[0]==target and (name=='RAG' or len(visible())==1),(name,visible())
    t.fill('#q','qzqxz')
    assert t.is_visible('#nothing')
    t.click('#clear')
    assert not query()
    t.select_option('#sort','newest')
    assert years()==sorted(years(),reverse=True)
    t.select_option('#sort','oldest')
    assert years()==sorted(years())
    t.select_option('#sort','az')
    titles=t.locator('article:visible h2').all_text_contents()
    assert t.evaluate("xs=>xs.every((x,i)=>!i || xs[i-1].localeCompare(x,'en',{numeric:true,sensitivity:'base'})<=0)", titles)
    t.select_option('#sort','')
    assert original==visible()
    t.select_option('#category','Machine Learning')
    t.fill('#q','Forest')
    t.select_option('#year','2001')
    t.select_option('#sort','az')
    t.reload()
    assert query()=={'category':['Machine Learning'],'q':['Forest'],'sort':['az'],'year':['2001']},query()
    assert visible()==['forest']
    t.click('.bookmark:visible')
    assert t.evaluate('localStorage.getItem("decodeLLMs.saved")')=='["forest"]'
    t.click('#saved')
    t.wait_for_url('**/*?saved=1',wait_until='load')
    t.wait_for_selector('#shelf')
    assert visible()==['forest']
    t.click('.bookmark:visible')
    assert visible()==[] and t.is_visible('#noSaved')
    t.click('#noSaved a')
    t.wait_for_url('**/index.html',wait_until='load')
    assert visible()==original
    t.click('article:first-child .bookmark')
    t.click('article:nth-child(2) .bookmark')
    t.click('#saved')
    t.wait_for_url('**/*?saved=1',wait_until='load')
    t.wait_for_selector('#shelf')
    assert visible()==['attention','diffusion']
    t2=t.context.new_page()
    t2.goto(url)
    t2.click('article:first-child .bookmark')
    t.wait_for_selector('article:first-child',state='hidden')
    assert visible()==['diffusion']
    t2.close()
    t.goto(url+'?category=Unknown&year=XXXX&sort=no-such-sort')
    assert visible()==original
    print('Search, clear, sorting, URL, bookmark, storage sync and direct Saved links passed.')
    for width in [320,360,370,371,375,390,400,420,430,480,510,580,600,610,611,678,740,741,768,828,870,871,900,960,1000,1001,1024,1200,1440,1920]:
        t.set_viewport_size({'width':width,'height':812})
        t.evaluate('document.fonts.ready')
        assert t.evaluate('document.body.scrollWidth<=innerWidth'),(width,'horizontal overflow')
        over=t.evaluate("""[...document.querySelectorAll('article h2, article .meta, article p, #label, .tools,.summary,.results,.hero h1,.hero p')].filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>el.textContent.trim())""")
        assert not over,(width,over)
        wrapped=t.locator('article .meta').evaluate_all("""items=>items.filter(m=>{
            const badge=m.querySelector('.concept').getBoundingClientRect()
            const year=m.querySelector('time').getBoundingClientRect()
            return year.top>=badge.bottom || year.bottom<=badge.top ||
                m.parentNode.nextElementSibling.getBoundingClientRect().left < year.right-1
        }).map(m=>m.textContent)""")
        assert not wrapped,(width,wrapped)
        assert t.evaluate('document.querySelector("h1").clientHeight<parseFloat(getComputedStyle(document.querySelector("h1")).fontSize)*1.2'),width
        t.select_option('#category','Generative and Multimodal AI')
        t.select_option('#sort','newest')
        cut=t.evaluate("""[...document.querySelectorAll('#label, .summary,.results')].filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>el.textContent.trim())""")
        assert not cut,(width,cut)
        t.select_option('#category','')
        t.select_option('#sort','')
    print('30 breakpoints from 320px to 1920px passed.')
    t.set_viewport_size({'width':375,'height':812})
    t.focus('#category')
    t.keyboard.press('ArrowDown')
    assert t.input_value('#category')==cats[0]
    t.click('#reset')
    t.fill('#q','forest')
    t.keyboard.press('Enter')
    assert t.evaluate("document.activeElement.closest('article').dataset.id")=='forest'
    disabled=b.new_page()
    disabled.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw Error('blocked')}})")
    disabled.goto(url)
    disabled.click('article:first-child .bookmark')
    assert 'blocked' in disabled.inner_text('#message')
    assert disabled.locator('article:first-child .bookmark').get_attribute('aria-pressed')=='false'
    print('Keyboard interaction and unavailable storage warning passed.')
    t.goto(url+'?q=Forest')
    t.click('#shuffle')
    t.wait_for_url('**/papers/forest.html')
    assert t.url.endswith('papers/forest.html')
    nojs=b.new_page(java_script_enabled=False)
    nojs.goto(url)
    assert nojs.locator('article:visible').count()==len(original)
    assert not nojs.locator('.filters').is_visible()
    assert not errors,errors
    print('Shuffle and JavaScript-disabled reading passed.')
