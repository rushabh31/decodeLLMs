"""Render the author manual with real examples from a completed static build."""
import re,markdown,json
from shutil import which
from pathlib import Path
from playwright.sync_api import sync_playwright
repo='https://github.com/rushabh31/decodeLLMs/blob/main/'
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
dist=Path('dist')
assets=url+'dist/assets/'+json.loads(Path('coverage.json').read_text())['version']
css='''
@page{size:800px 1100px;margin:0}*{box-sizing:border-box}
body{margin:0;font-family:Public,Arial,sans-serif;color:#202437;background:white;print-color-adjust:exact;-webkit-print-color-adjust:exact}
.sheet{width:800px;height:1099px;padding:43px 63px 40px;break-after:page;position:relative;overflow:hidden}
header,footer{display:flex;align-items:center;justify-content:space-between;font-size:14px;font-weight:600;color:#555F75}
header{border-bottom:1px solid #e2e1f0;padding:0 0 14px;margin:0 0 29px}
footer{position:absolute;bottom:30px;left:63px;right:63px;border-top:1px solid #e2e1f0;padding:13px 0 0}
.logo{color:#202437;font-weight:700;display:flex;align-items:center;gap:8px;letter-spacing:-.7px;font-size:20px}
.logo svg{width:144px;height:auto}
main{position:absolute;left:63px;top:109px;width:674px;font-size:17.6px;line-height:1.46}
h1,h2,h3{font-weight:700;letter-spacing:-.038em;line-height:1.12;margin:0 0 20px}
h1{font-size:65px;max-width:630px;line-height:1.02;letter-spacing:-.057em;margin:34px 0 24px}
h1 span{color:#4F40B8}
h2{font-size:36px;line-height:1.13;text-wrap:balance}
h3{font-size:22px;color:#4b379e;margin:24px 0 10px;letter-spacing:-.02em}
p{margin:0 0 14px}a{color:#4F40B8;text-decoration-color:#c4b8f0;text-underline-offset:3px}
pre,code{font-family:Plex,monospace;font-size:.86em;white-space:pre-wrap;overflow-wrap:anywhere}
code{color:#4b3487;background:#f5f3fe;padding:1px 3px;border-radius:3px}
pre{padding:18px 21px;background:#f7f6fc;margin:15px 0;line-height:1.32;border-radius:12px}
pre code{font-size:1em;background:transparent;padding:0}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:.93em;line-height:1.36}
th,td{text-align:left;border-bottom:1px solid #dedfeb;padding:9px 13px;vertical-align:top}
th{background:#eee9ff;color:#453587;font-weight:700}
td:first-child{width:32%;font-weight:600}
ul{padding-left:1.2em}li{padding-left:4px;margin-bottom:9px}li::marker{color:#7052be}
.eyebrow{font-size:14px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#4F40B8;margin:0 0 9px}
.art{width:100%;margin:22px auto 0;text-align:center}
.art svg{display:block;width:100%;height:auto;max-height:254px;margin:auto}
.art p{font-size:15px;color:#5b6076;margin:14px auto 22px;max-width:590px}
.art .pulse{display:none}
.cover main{font-size:21px;line-height:1.5}
.cover .art{margin:40px auto}
.cover .art svg{max-height:295px}
.cover footer{color:#483296}
.thumb{display:block;width:148px;border-radius:10px}
.strip{display:flex;gap:14px;margin:24px 0}
.swatch{display:inline-block;width:1.1em;height:1.1em;margin-right:8px;vertical-align:middle;border:1px solid #ddd;border-radius:5px}
.toc{display:grid;grid-template-columns:1fr 1fr;gap:0 26px;font-size:16px;line-height:1.4}
.toc a{border-bottom:1px solid #dedfeb;padding:10px 0;display:flex;align-items:baseline;gap:11px;text-decoration:none}
.toc b{color:#00796e;}
'''
def md(text):
 rendered=markdown.markdown(text,extensions=['tables','fenced_code'])
 def link(m):
  href=m[1]
  if href.startswith(('http','#')):return m[0]
  if href.startswith('../research/') and href.endswith('/'):
   return 'href="'+repo.replace('/blob/','/tree/')+href[3:]+'"'
  return 'href="'+repo+(href[3:] if href.startswith('../') else 'docs/'+href)+'"'
 return re.sub(r'href="([^"]+)"',link,rendered).replace('[ ] ','☐ ')
css+=Path('src/edition.css').read_text().split(':root')[0].replace('url(', 'url('+assets+'/')
index=(dist/'index.html').read_text()
sample=(dist/'papers/attention.html').read_text()
overview=re.search(r'<svg viewBox="0 0 840 [^>]*class="route-wide".*?</svg>',sample,re.S)[0]
overview=overview.replace('</svg>',re.search(r'<defs><marker id="tip".*?</defs>',sample,re.S)[0]+'</svg>')
overview=overview.replace('href="#step-', 'href="https://decodellms.com/papers/attention#step-')
mark=re.search('<a class="logo".*?(<svg.*?</svg>)',index,re.S)[1]
def fig(slug,i,caption):
 svg=re.findall(r'<figure class="lesson-figure"[^>]*>(<svg.*?</svg>)',(dist/'papers'/(slug+'.html')).read_text(),re.S)[i-1]
 return '<div class="art">'+svg+'<p>'+caption+'</p></div>'
def draw(title,tag,body,cover=False):
 return f'<main><div class="eyebrow">{tag}</div><h2>{title}</h2>{body}</main>' if not cover else f'<main><h1>{title}</h1>{body}</main>'
def render(pages,label):
 out=f'<!doctype html><html lang="en"><meta charset="utf-8"><title>decodeLLMs · {label}</title><link rel="stylesheet" href="{assets}/fonts.css"><style>{css}</style>'
 for i,(tag,body) in enumerate(pages):
  out+=f'<section class="sheet {"cover" if not i else ""}" id="p{i+1}"><header><span class="logo">{mark}</span><span>{label}</span></header>{body}<footer><span>{tag}</span><span>{i+1:02d} &nbsp; / &nbsp; {len(pages):02d}</span></footer></section>'

 page.set_content(out,wait_until="networkidle")
 page.evaluate('document.fonts.ready')
 print(label,page.evaluate('''()=>Array.from(document.querySelectorAll('main')).map(m=>{
 let low=.58,high=1.01
 for(let i=0;i<13;i++){
    const k=(low+high)/2
    m.style.zoom=k
    m.style.left=63/k+'px';m.style.top=109/k+'px';m.style.width=674/k+'px'
    if(m.getBoundingClientRect().height>875)high=k
    else low=k
 }
  m.style.zoom=low
  m.style.left=63/low+'px';m.style.top=109/low+'px';m.style.width=674/low+'px'
  return Math.round(m.getBoundingClientRect().height)+'/'+Math.round(m.getBoundingClientRect().width)
})'''))
 assert page.evaluate('''[...document.querySelectorAll("main")].every(m=>m.getBoundingClientRect().bottom<=m.nextElementSibling.getBoundingClientRect().top-8 && m.scrollWidth<=m.clientWidth+2)'''), 'Manual content overlaps a footer or page edge'
 page.pdf(path='docs/DESIGN-SYSTEM.pdf',print_background=True,prefer_css_page_size=True,tagged=True,outline=True)
with sync_playwright() as py:
 browser=py.chromium.launch(executable_path=which('chromium'),args=['--no-sandbox'])
 page=browser.new_page()
 intro,*parts=re.split(r'^## ',Path('docs/DESIGN-SYSTEM.md').read_text(),flags=re.M)
 titles=[p.split('\n')[0].split('. ',1)[1] for p in parts]
 pages=[]
 toc=''
 names=['The learner’s question','The reading sequence','A Transformer, step by step','Drawing and typography','Meaningful interaction','Handling evidence','Guide implementation','Review and handoff','Depth and themes','From paper to animation','Build a guide']
 plan=[[0],[0,1],[0,3,4],[0,2],[0,2],[0],[0,2,3],[0],[0],[0,1,2],[0,1,2,3]]
 extra={(2,1):fig('attention',1,'Start at the scale of the task. Where does the English sentence go?'),(2,2):fig('clip',3,'CLIP · Compare the directions of the vectors. The image arrow stays five units long.'),(3,1):fig('attention',5,'Focus on a single comparison and label what each row supplies.'),(3,2):fig('attention',6,'The four displayed positions share the available weight.'),(3,3):fig('attention',10,'Each row can read its prefix. Future tokens stay hidden.'),(4,1):fig('vae',1,'Three objects and two arrows tell the story of a round trip.'),(5,1):fig('latent',5,'Follow the prompt through refinement. The decoder turns the final latent into an image.'),(5,2):fig('attention',3,'The six source words remain in view while the highlighted connections change.'),(7,3):fig('clip',1,'One image, one caption and one highlighted connection.')}
 def art(slug,key,caption):
  source=(dist/'papers'/(slug+'.html')).read_text()
  svg=re.search(r'<figure [^>]*id="'+key+r'"[^>]*>(<svg.*?</svg>)',source,re.S)[1]
  return '<div class="art"><a href="https://decodellms.com/papers/'+slug+'#'+key+'">'+svg+'</a><p>'+caption+'</p></div>'
 extra.update({
  (10,1):art('vae','visual-1-1','A solid starting example. Trace the generative path, then reverse the question to infer a code.'),
  (10,2):art('attention','visual-3-1','Switch from encoder to decoder and inspect which keys remain available.'),
  (10,3):art('diffusion','visual-7-1','Read each scale separately. Select a later checkpoint to test the claim.'),
  (11,2):art('latent','visual-2-1','A concrete conditioning experiment can sit beside the paper’s abstract diagram.')
 })
 assert len(parts)==len(plan)==len(names)
 for n,(part,starts) in enumerate(zip(parts,plan),1):
  toc+=f'<a href="#p{len(pages)+2}"><b>{n:02d}</b>{names[n-1]}</a>'
  clusters=re.split(r'(?=^### )',part.split('\n',1)[1].strip(),flags=re.M)
  if clusters[0]=='':clusters[0]='\n'
  for j,start in enumerate(starts,1):
   end=starts[j] if j<len(starts) else len(clusters)
   t=''.join(clusters[start:end])
   title=titles[n-1]
   if start and t.startswith('### '):title,t=t[4:].split('\n',1)
   body=md(t)+extra.get((n,j),'')
   body=re.sub(r'<code>(#[a-fA-F0-9]{6})</code>',r'<i class="swatch" style="background:\1"></i><code>\1</code>',body)
   pages.append((names[n-1],draw(title,f'Chapter {n:02d}'+(f' &nbsp; / &nbsp; {j} of {len(starts)}' if len(starts)>1 else ''),body)))
 cover=draw('The illustrated paper&nbsp;<br><span>design system</span>','',md(intro.split('\n\n')[2])+f'<div class="art">{overview}</div><div class="toc">{toc}</div>',True)
 pages.insert(0,('Astra’s field guide for authors, illustrators and reviewers',cover))
 render(pages,'Design system')
 browser.close()
server.shutdown()
