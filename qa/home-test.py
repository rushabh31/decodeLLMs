"""Test home controls and responsive sizing. Run after node build.mjs."""
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlparse, parse_qs, quote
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
    def query(): return parse_qs(urlparse(t.evaluate('location.href')).query)
    def visible(): return t.locator('article:visible').evaluate_all("els=>els.map(el=>el.dataset.id)")
    def years(): return t.locator('article:visible').evaluate_all("els=>els.map(el=>+el.dataset.year)")
    original=t.locator('#cards article').evaluate_all("els=>els.map(el=>el.dataset.id)")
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
    # Every guide is reachable once per traversal. The range and links agree.
    def check_page(number,size):
        start=(number-1)*size
        stop=min(len(original),start+size)
        assert visible()==original[start:stop],(t.url,visible())
        assert t.input_value('#page-size')==str(size)
        assert t.input_value('#jump-page')==str(number)
        assert t.inner_text('#pagination [aria-current=page]')==str(number)
        assert t.text_content('#range')==f'{start+1}–{stop} of '
        assert t.inner_text('#count')==f'{len(original)} guides'
        assert t.locator('#prev-page[href]').count()==(number>1)
        assert t.locator('#next-page[href]').count()==(stop<len(original))
    check_page(1,10)
    assert t.get_attribute('#next-page','href')==url+'?page=2#library'
    t.press('#next-page','Enter')
    check_page(2,10)
    assert t.evaluate("document.activeElement.id==='results' && document.querySelector('#library').getBoundingClientRect().top>=document.querySelector('header').offsetHeight-1")
    t.click('#page-numbers [data-page="4"]')
    check_page(4,10)
    t.go_back()
    check_page(2,10)
    t.go_forward()
    t.reload()
    check_page(4,10)
    t.locator('article:visible a').first.click()
    t.wait_for_url('**/papers/'+original[30]+'.html',wait_until='load')
    t.click('#back')
    t.wait_for_url('**/?page=4#library',wait_until='load')
    check_page(4,10)
    t.select_option('#page-size','20')
    check_page(2,20)
    t.go_back()
    check_page(4,10)
    t.go_forward()
    check_page(2,20)
    t.click('#prev-page')
    check_page(1,20)
    t.focus('#jump-page')
    for number in [2,3]:
        t.keyboard.press('ArrowDown')
        check_page(number,20)
        assert t.evaluate("document.activeElement.id==='jump-page'")
    for size in [10,20,50]:
        t.select_option('#page-size',str(size))
        pages=(len(original)+size-1)//size
        assert t.locator('#jump-page option').count()==pages
        for number in range(1,pages+1):
            t.select_option('#jump-page',str(number))
            check_page(number,size)
        t.select_option('#jump-page','1')
    t.goto(url+'?page=999&size=50')
    check_page(pages,50)
    assert query()['page']==[str(pages)]
    t.goto(url+'?page=-2&size=0')
    assert not query()
    check_page(1,10)
    t.goto(url+'?category=Language+Models&sort=az&page=2')
    assert len(visible())==sum(g['category']=='Language Models' for g in guides)-10
    assert parse_qs(urlparse(t.get_attribute('#prev-page','href')).query)=={'category':['Language Models'],'sort':['az']}
    t.select_option('#year','2020')
    assert years() and set(years())=={2020} and 'page' not in query()
    t.click('#reset')
    t.click('#next-page')
    t.select_option('#sort','newest')
    assert 'page' not in query() and years()==sorted((g['year'] for g in guides),reverse=True)[:10]
    t.click('#next-page')
    t.fill('#q','Vaswani')
    assert 'page' not in query() and not t.is_visible('#pagination') and 'attention' in visible(),(t.url,visible(),errors)
    t.evaluate("ids=>localStorage.setItem('decodeLLMs.saved',JSON.stringify(ids))",original[:11])
    t.goto(url+'?saved=1&page=2')
    assert visible()==original[10:11]
    t.click('.bookmark:visible')
    assert visible()==original[:10] and query()=={'saved':['1']}
    assert t.evaluate("document.activeElement.closest('article').dataset.id")==original[9]
    t.evaluate("localStorage.removeItem('decodeLLMs.saved')")
    t.goto(url+'?page=12')
    for width in [320,360,371,390,610,611,710,711,741,768,1024]:
        t.set_viewport_size({'width':width,'height':800})
        t.evaluate('document.fonts.ready')
        assert t.evaluate("""[...document.querySelectorAll('#pagination, #page-numbers, #results')].every(e=>e.scrollWidth<=e.clientWidth+1)
            && [...document.querySelectorAll('#pagination a')].every(e=>e.clientHeight>=44 && e.clientWidth>=40)"""),width
    t.set_viewport_size({'width':1366,'height':884})
    t.select_option('#page-size','all')
    assert visible()==original and not t.is_visible('#jump-page') and not t.is_visible('#pagination')
    assert query()=={'size':['all']}
    print('All page ranges, links, keyboard, back/forward, return from paper, page sizes, filters and Saved passed.')
    entries=json.loads(Path('research/upstream.json').read_text())['entries']
    assert {e['id'] for e in entries} <= set(original)
    for entry in entries:
        t.fill('#q',entry['title'])
        assert entry['id'] in visible(),entry
    t.click('#erase')
    cats=t.locator('#category option').all_text_contents()[1:]
    assert len(cats)==len(set(cats))==23
    assert set(cats)=={g['category'] for g in guides}
    assert t.locator('#category optgroup').count()==5
    assert t.locator('#category optgroup').evaluate_all("groups=>groups.every(g=>g.label&&g.children.length>1)")
    expected={cat:{g['id'] for g in guides if g['category']==cat} for cat in cats}
    for cat,examples in [('Fine-Tuning',{'lora','qlora','dora'}),('Model Architecture',{'attention','illustrated','flashattention'}),
                         ('Retrieval & RAG',{'rag','self-rag','colbert'}),('Language Models',{'bert','gpt1','gpt2','gpt3','gpt4'}),
                         ('AI Agents',{'voyager','react','swe-agent'}),('Alignment & Safety',{'instructgpt','dpo'})]:
        assert examples<=expected[cat],(cat,examples)
    # Preserve all source identities independently of the visible subject filter.
    links=json.loads(Path('research/llm-top-100.json').read_text())['entries']
    lookup={g['id']:g for g in guides}
    linked=set()
    for row in links:
        id=row.get('existing') or json.loads(Path('collection/'+str(row['n'])+'.json').read_text())['id']
        linked.add(id)
        if row.get('paper'):assert lookup[id]['source']==row['paper']
        elif not row.get('existing'):assert lookup[id]['source']==row['url']
    assert len(linked)==100
    assert linked|{e['id'] for e in entries}==set(original)
    catYears=[]
    for cat in cats:
        t.select_option('#category',cat)
        ids=visible()
        assert set(ids)==expected[cat],(cat,ids)
        assert t.inner_text('#label')==cat
        valid_years=t.locator('#year option:enabled').evaluate_all("options=>options.map(o=>Number(o.value)).filter(Boolean)")
        assert set(valid_years)==set(years()),(cat,valid_years)
        assert t.locator('article:visible').evaluate_all('items=>items.every((item,i)=>Number(item.dataset.order)===i)')
        assert len(ids)>=3 and query()['category']==[cat],(cat,ids)
        for year in set(years()):
            t.select_option('#year',str(year))
            assert set(years())=={year},(cat,year,years())
            assert set(visible())=={id for id in ids if lookup[id]['year']==year}
            assert query()['year']==[str(year)]
            catYears.append((cat,year))
        t.select_option('#year','')
    print(len(catYears),'category-year pairs passed.')
    t.click('#reset')
    assert original==visible()
    for keyword,expected_id in [('attention is all you need','attention'),('Vaswani','attention'),('gpt3','gpt3'),('word2vec','word2vec'),('Forest','forest'),('neural networks and deep learning 1989','backprop'),('Chinchilla','chinchilla'),('Ravi Larochelle','meta-lstm'),('HOG','hog'),('jay alammar','illustrated'),('Perceptron','perceptron'),('chain of thought','cot')]:
        t.fill('#q',keyword)
        assert expected_id in visible(),(keyword,visible())
        t.click('#erase')
    for name,target in [('Random Forest','forest'),('RAG','rag'),('DDPM','diffusion'),('SVM','svm')]:
        t.fill('#q',name)
        assert visible()[0]==target and (name=='RAG' or len(visible())==1),(name,visible())
    t.fill('#q','qzqxz')
    assert t.is_visible('#nothing')
    t.click('#clear')
    assert query()=={'size':['all']}
    t.select_option('#sort','newest')
    assert years()==sorted(years(),reverse=True)
    t.select_option('#sort','oldest')
    assert years()==sorted(years())
    t.select_option('#sort','az')
    titles=t.locator('article:visible h2').all_text_contents()
    assert t.evaluate("xs=>xs.every((x,i)=>!i || xs[i-1].localeCompare(x,'en',{numeric:true,sensitivity:'base'})<=0)", titles)
    t.select_option('#sort','')
    assert original==visible()
    t.select_option('#page-size','10')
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
    assert visible()==original[:10]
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
    # Retired category URLs canonicalize without discarding independent filters.
    old_labels={row['category'] for row in entries+links}
    for old in sorted(old_labels):
        t.evaluate("u=>{history.replaceState(null,'',u);dispatchEvent(new PopStateEvent('popstate'))}",url+'?category='+quote(old)+'&sort=az&size=all#library')
        chosen=t.input_value('#category')
        assert chosen in cats and set(visible())==expected[chosen],(old,chosen)
        assert query()=={'category':[chosen],'sort':['az'],'size':['all']} and t.url.endswith('#library')
    t.goto(url+'?category=LLM+Top+100&year=2001&q=forest#library')
    assert query()=={'year':['2001'],'q':['forest']} and visible()==['forest']
    t.goto(url+'?category=Large+Language+Models+and+Foundation+Models&q=gpt3&year=2020')
    assert visible()==['gpt3'] and query()['category']==['Language Models']
    t.goto(url+'papers/lora.html')
    t.locator('.crumb a[href*="category="]').click()
    t.wait_for_url('**/index.html?category=Fine-Tuning#library',wait_until='load')
    assert set(visible())==expected['Fine-Tuning'],(t.url,visible())
    t.goto(url+'?category=Unknown&year=XXXX&sort=no-such-sort')
    assert visible()==original[:10]
    t.select_option('#page-size','all')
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
        # Measure every full label at its real font size in the visible field.
        cut=t.evaluate("""()=>{
          const label=document.getElementById('label'),box=label.parentElement.getBoundingClientRect()
          const saved=label.textContent
          const names=[...document.querySelectorAll('#category option')].map(o=>o.textContent)
          const cut=names.filter(text=>{
            label.textContent=text
            const r=label.getBoundingClientRect()
            return label.scrollWidth>label.clientWidth+1||r.top<box.top||r.bottom>box.bottom
          })
          label.textContent=saved
          return cut
        }""")
        assert not cut,(width,cut)
        t.select_option('#category','Language Models')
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
    assert not nojs.is_visible('#page-size') and not nojs.is_visible('#pagination')
    assert not errors,errors
    print('Shuffle and JavaScript-disabled reading passed.')
