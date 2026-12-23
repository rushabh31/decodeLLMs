"""Check the introductory example and diagram, including no-script paths."""
from __future__ import annotations

import json
from pathlib import Path
from shutil import which
from sys import argv
from playwright.sync_api import sync_playwright

COVERAGE = json.loads(Path('coverage.json').read_text())
ARTICLES = COVERAGE['articles']
ROOT = Path('dist').resolve()
COVER = """({title,labels})=>{
 const svg=document.documentElement
 if(svg.getAttribute('aria-label')!==title)return ['wrong cover']
 const blocks=[...svg.querySelectorAll('rect')].slice(1)
 const errors=[]
 if(blocks.length!==labels.length)errors.push('block count')
 const lines=[...svg.querySelectorAll('text')]
 for(const [i,block] of blocks.entries()){
  const b=block.getBBox()
  const contained=lines.filter(line=>{
    const a=line.getBBox()
    if(a.x+a.width/2>b.x&&a.x+a.width/2<b.x+b.width&&a.y+a.height/2>b.y&&a.y+a.height/2<b.y+b.height){
     if(a.x<b.x+1||a.x+a.width>b.x+b.width-1||a.y<b.y||a.y+a.height>b.y+b.height)
       errors.push('label over edge '+line.textContent)
     return true
    }
    return false
  })
  if(contained.map(n=>n.textContent).join(' ')!==labels[i])errors.push('missing label '+labels[i])
 }
 for(const line of lines){
   if(+line.getAttribute('font-size')<12)errors.push('small label '+line.textContent)
   const b=line.getBBox()
   for(const p of svg.querySelectorAll(':root>path')){
    for(let f=0;f<=1;f+=0.02){
     const a=p.getPointAtLength(p.getTotalLength()*f)
     if(a.x>b.x&&a.x<b.x+b.width&&a.y>b.y&&a.y<b.y+b.height){
       errors.push('line crosses '+line.textContent)
       break
     }
    }
   }
 }
 return errors
}"""
LARGE_TEXT = """async () => {
  await document.fonts.ready
  document.querySelectorAll('article details').forEach(d=>d.open=true)
  const copy=[...document.querySelectorAll('article :is(p,h1,h2,h3,figcaption,summary,li,td,th,.map-back,.map-meta,.map-zoom,.map-key)')]
  const sizes=copy.map(el=>parseFloat(getComputedStyle(el).fontSize))
  copy.forEach((el,i)=>{
    el.style.fontSize=sizes[i]*2+'px'
    el.style.lineHeight='1.5'
  })
  const issues=[]
  if(copy.length<10||document.documentElement.scrollWidth>innerWidth+1)issues.push('overflow or missing copy')
  for (const el of copy){
    if(!el.clientWidth||el.closest('.comparison,.art-scroll'))continue
    const r=el.getBoundingClientRect()
    if(r.right>innerWidth+1||r.left< -1||el.scrollWidth>el.clientWidth+2)
      issues.push(el.tagName+'.'+el.className+' '+el.textContent.trim().slice(0,22))
  }
  return issues
}"""
BEGINNER = """(data) => {
  const errors=[]
  const lead=document.querySelector('#first-lesson')
  if(!lead)return ['missing beginner example']
  const before=(a,b)=>a&&b&&Boolean(a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING)
  const bridge=document.querySelector('#main-lesson')
  const intro=document.querySelector('article > .intro')
  const graph=document.querySelector('#architecture')
  const inside=document.querySelector('#inside')
  const main=[...document.querySelectorAll('article > section')]
    .filter(el=>!el.matches('[id^="paper-"],#everyday,#check'))
  if(!before(lead,bridge)||!before(bridge,intro)||!main.length||!main.every(el=>before(intro,el)))
    errors.push('beginner example needs to precede the main lesson')
  if(!main.length||!main.every(el=>before(el,graph))||!before(graph,inside))
    errors.push('architecture needs to sit between the main lesson and evidence')
  const diagramLink=lead.querySelector('.first-links a[href="#architecture"]')
  if(!diagramLink||!graph)errors.push('beginner diagram link is missing')
  const links=[...lead.querySelectorAll('.first-path a')]
  const stages=['start','change','idea']
  if(links.length!==stages.length)errors.push('expected three example links')
  stages.forEach((stage,i)=>{
    const anchor='example-'+stage
    const destinations=document.querySelectorAll('#'+anchor)
    const destination=destinations[0]
    if(links[i]?.getAttribute('href')!=='#'+anchor||destinations.length!==1||
       !lead.contains(destination)||!destination?.matches('p')||destination.textContent.trim()!==data[stage])
      errors.push('wrong example target '+stage)
    if(!links[i]?.textContent.trim().endsWith(data.visual[i]))errors.push('wrong example label '+stage)
  })
  const toggle=lead.querySelector('details')
  const question=toggle?.querySelector(':scope > summary')
  const answer=toggle?.querySelector(':scope > p')
  if(!question||question.textContent.trim()!==data.question||!answer||answer.textContent.trim()!==data.answer)
    errors.push('missing prediction question or answer')
  if(toggle?.open||answer?.checkVisibility())errors.push('prediction answer already visible')
  const result=lead.querySelector('#paper-result')
  const target=document.getElementById(data.evidence)
  if(lead.querySelector('.paper-why')?.textContent!==data.why||
     result?.querySelector('p')?.textContent!==data.finding||
     result?.querySelector('p+p')?.textContent!==data.limit||
     result?.querySelector('a')?.hash!=='#'+data.evidence||
     target?.querySelector('.evidence-note p')?.textContent!==data.finding||
     target?.querySelector('.evidence-note a')?.hash!=='#paper-result')
    errors.push('incorrect summary or evidence link')
  if(!lead.querySelector('a[href="#first-picture"]')||!main[0]?.querySelector('#first-picture')||
     !main[0]?.querySelector('.example-return[href="#first-lesson"]'))
    errors.push('missing illustration link or return')
  if(main.length!==data.cues.length)errors.push('cue count')
  const ink=document.documentElement.dataset.theme==='dark'?'rgb(193, 173, 255)':'rgb(97, 65, 200)'
  main.forEach((section,i)=>{
    const cue=section.querySelector('.picture-cue .hand')
    if(!cue||cue.textContent!==data.cues[i]||!before(cue,section.querySelector('figure'))){
      errors.push('missing cue for '+section.id)
      return
    }
    const style=getComputedStyle(cue),rect=cue.getBoundingClientRect()
    if(!style.fontFamily.startsWith('Pen,')||style.fontWeight!=='600'||style.color!==ink||
       !rect.height||rect.left<0||rect.right>innerWidth+1)
      errors.push('handwriting style or clipping '+section.id)
  })
  const words=[...document.querySelectorAll('.word-help')]
  if(!words.length||!bridge.querySelector('small'))errors.push('missing word help')
  for(const button of words){
    const note=button.popoverTargetElement
    if(!note?.matches('.word-definition[popover]')||!note.querySelector('p')?.textContent||
       note.querySelector('button')?.popoverTargetElement!==note||button.closest('a,figure'))
      errors.push('unusable definition '+button.textContent)
  }
  return errors
}"""
BEGINNER_OPEN = """() => {
  const lead=document.querySelector('#first-lesson')
  const answer=lead.querySelector('details[open] > p')
  const issues=[]
  if(!answer?.checkVisibility())issues.push('prediction answer did not open')
  if(document.documentElement.scrollWidth>innerWidth+1)issues.push('beginner page overflow')
  for(const el of [lead,...lead.querySelectorAll('p,details,summary,.first-path,.first-links')]){
    const rect=el.getBoundingClientRect()
    if(rect.left < -1||rect.right > innerWidth+1||el.scrollWidth > el.clientWidth+2)
      issues.push('beginner example overflow '+el.textContent.trim().slice(0,36))
  }
  for(const link of lead.querySelectorAll('.first-path a')){
    // The decorative arrows intentionally extend beyond the cards.
    const card=link.getBoundingClientRect()
    const range=document.createRange()
    range.selectNodeContents(link)
    const label=range.getBoundingClientRect()
    if(!label.width||label.left<card.left-1||label.right>card.right+1)
      issues.push('beginner label outside its card '+link.textContent.trim())
  }
  return issues
}"""
CHECK = """async ({slug, steps, narrow, expanded})=>{
  await document.fonts.ready
  const errors=[]
  const graph=document.querySelector('#architecture')
  if(!graph)return ['missing architecture']
  const svg=graph.querySelector(narrow&&!expanded?'.route-narrow':'.route-wide')
  if(!svg.getBoundingClientRect().height)errors.push('missing visible graph')
  if(document.documentElement.scrollWidth>innerWidth+1)errors.push('page overflow')
  if(graph.querySelectorAll('details a').length<steps.length)errors.push('incomplete alternative')
  const links=[...svg.querySelectorAll('a')]
  if(links.length!==steps.length)errors.push('missing nodes')
  links.forEach((a,i)=>{
    const anchor=typeof steps[i]==='number'?'step-'+steps[i]:steps[i]
    const destination=document.getElementById(anchor)
    if(a.getAttribute('href')!=='#'+anchor||!destination?.querySelector('.map-back[href="#architecture"]'))
      errors.push('bad target '+anchor)
    if(!a.ariaLabel)errors.push('no accessible name')
    const frame=a.querySelector('rect').getBBox()
    for(const el of a.querySelectorAll('text')){
      const b=el.getBBox()
      if(b.x<frame.x+2||b.x+b.width>frame.x+frame.width-2)errors.push('outside block '+el.textContent)
    }
  })
  for(const el of graph.querySelectorAll('a,.map-zoom')){
    const r=el.getBoundingClientRect()
    if(r.height&&r.height<43.98&&!el.closest('details,.map-caption,.parent-map'))errors.push('small link '+el.textContent)
  }
  for(const a of graph.querySelectorAll('.parent-map a')){
    const href=a.getAttribute('href')
    const dest=document.querySelector(href)
    if(!dest||href!=='#route-title'&&!dest.querySelector('.map-back[href="#architecture"]'))
      errors.push('parent return missing '+href)
    if(!a.ariaLabel&&!a.textContent.trim())errors.push('unnamed parent link')
    const r=a.getBoundingClientRect()
    if(href!=='#route-title'&&(r.height<43.98||r.width<43.98)&&!matchMedia('print').matches)
      errors.push('small parent target '+a.textContent)
  }
  const frame=svg.getBoundingClientRect()
  const labels=[...svg.querySelectorAll('text')]
  for(const [i,label] of labels.entries()){
    const a=label.getBoundingClientRect()
    if(a.left<frame.left-1||a.right>frame.right+1||a.top<frame.top-1||a.bottom>frame.bottom+1)errors.push('outside diagram '+label.textContent)
    for(const other of labels.slice(i+1)){
      const b=other.getBoundingClientRect()
      if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2)
        errors.push('clash '+label.textContent+' / '+other.textContent)
    }
  }
  return errors
}"""


def check() -> None:
    """Open each guide at all viewports and exercise its reader controls."""
    docs = [a for a in ARTICLES if len(argv) == 1 or a['id'] in argv[1:]]
    assert len(docs) == (len(set(argv[1:])) if argv[1:] else 145)
    examples = {doc['id']: json.loads(Path('beginner', doc['id'] + '.json').read_text()) for doc in docs}
    issues = []
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=which('chromium'))
        covers = browser.new_page()
        for doc in docs:
            slug = doc['id']
            assert doc.get('architecture'), slug
            covers.goto((ROOT / 'assets' / COVERAGE['version'] / (slug + '.map.svg')).as_uri())
            issues.extend((slug, 'cover', problem) for problem in covers.evaluate(COVER, doc['architecture']))
        covers.close()
        for width, scripts, theme in [(320, False, 'light'), (768, True, 'dark'), (1280, True, 'light')]:
            page = browser.new_page(viewport={'width': width, 'height': 840}, java_script_enabled=scripts,
                                    reduced_motion='reduce', color_scheme=theme)
            page.set_default_timeout(4000)
            page.on('pageerror', lambda e: issues.append(str(e)))
            for doc in docs:
                slug = doc['id']
                data = doc['architecture']
                args = dict(slug=slug, steps=data['steps'], narrow=width < 711, expanded=False)
                page.goto((ROOT / 'papers' / (slug + '.html')).as_uri())
                for problem in page.evaluate(CHECK, args):
                    issues.append((slug, width, problem))
                beginner_errors = page.evaluate(BEGINNER, examples[slug])
                issues.extend((slug, width, err) for err in beginner_errors)
                if not beginner_errors:
                    page.locator('#first-lesson details > summary').press('Space')
                    issues.extend((slug, width, err) for err in page.evaluate(BEGINNER_OPEN))
                    word = page.locator('.word-help:visible').first
                    word.press('Enter')
                    note = page.locator('.word-definition:popover-open')
                    assert note.is_visible() and note.evaluate('e=>e.scrollWidth<=e.clientWidth+1'), (slug, width)
                    page.keyboard.press('Escape')
                    assert not note.count(), (slug, width)
                    if width == 1280:
                        for source, target, back in [
                            ('.first-links a[href="#first-picture"]', 'first-picture', '.example-return'),
                            ('#paper-result a', examples[slug]['evidence'], '.evidence-note a'),
                        ]:
                            page.locator(source).press('Enter')
                            link = page.locator(back)
                            assert page.url.endswith('#' + target) and link.is_visible(), (slug, target)
                            link.press('Enter')
                            assert page.url.endswith(link.get_attribute('href')), slug
                if width == 320:
                    static_errors = page.evaluate('''()=>{
                      const live=document.querySelectorAll('.lesson-figure[data-widget]')
                      const list=[...document.querySelectorAll('.static-steps')]
                      const issues=[]
                      if(list.length!==live.length)issues.push('missing readings '+list.length+'/'+live.length)
                      list.forEach(d=>d.open=true)
                      if(list.some(d=>!d.querySelector('li')||!d.offsetHeight))issues.push('hidden readings')
                      if(document.querySelectorAll('.live-sampler').length){
                        const samples=document.querySelectorAll('.static-sampler')
                        if(samples.length!==10||[...samples].some(d=>!d.offsetHeight))issues.push('missing sampler')
                        const frames=[...document.querySelectorAll('.static-frames img')]
                        if(frames.length!==16||frames.some(d=>!d.naturalWidth))issues.push('missing frames')
                        if(document.querySelector('.live-sampler').offsetHeight)issues.push('live sampler visible')
                      }
                      if(document.documentElement.scrollWidth>innerWidth+1)issues.push('readout overflow')
                      list.forEach(d=>d.open=false)
                      return issues
                    }''')
                    issues.extend((slug,width,err) for err in static_errors)
                    if slug == 'diffusion':
                        for w in (375, 390, 414, 430, 540, 541):
                            page.set_viewport_size({'width': w, 'height': 840})
                            assert page.evaluate('''()=>[...document.querySelectorAll('.static-frames')]
                                .filter(row=>row.children.length===4).every(row=>{
                                  const y=[...row.children].map(child=>child.getBoundingClientRect().y)
                                  return y[0]===y[1]&&y[2]===y[3]
                                })'''), w
                        page.set_viewport_size({'width': width, 'height': 840})
                    page.locator('.map-zoom input').press('Space')
                    for problem in page.evaluate(CHECK, {**args, 'expanded': True}):
                        issues.append((slug, 'zoom', problem))
                    assert page.locator('#map-art').evaluate('el=>el.scrollWidth>=840'), slug
                    page.locator('.map-zoom input').press('Space')
                    page.set_viewport_size({'width': 390, 'height': 840})
                    issues.extend((slug, 'double text', err) for err in page.evaluate(LARGE_TEXT))
                    page.set_viewport_size({'width': width, 'height': 840})
                if width == 1280:
                    first = page.locator('.route-wide a').first
                    first.press('Enter')
                    assert page.url.endswith(first.get_attribute('href')), slug
                    page.locator(first.get_attribute('href') + ' .map-back').press('Enter')
                    assert page.url.endswith('#architecture'), slug
                    page.emulate_media(media='print')
                    for problem in page.evaluate(CHECK, args):
                        issues.append((slug, 'print', problem))
                    page.emulate_media(media='screen')
            page.close()
        browser.close()
    assert not issues, issues
    print(f'{len(docs)} examples, cues, definitions, covers and overviews passed link, label, zoom, keyboard, print, dark tablet, doubled text and script-free phone checks.')


if __name__ == '__main__':
    check()
