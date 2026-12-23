import {staticDiffusion} from './src/static-reading.mjs'
import {addMap,maps,poster} from './src/architecture.mjs'
import {clarification} from './src/clarify.mjs'
import {compile} from './src/guide.mjs'
import {newGuides,listMap} from './src/collection.mjs'
import {validateReading,readingMap} from './src/visual-reading.mjs'
import {upstreamMap} from './src/upstream.mjs'
import {visualTopics,record,checkInventory,figureMap} from './src/visuals.mjs'
import {paperMap} from './src/paper-map.mjs'
import {checkDepth,deepDive,reference} from './src/depth.mjs'
import fs from 'node:fs'
import {studio} from './src/studio.mjs'
import crypto from 'node:crypto'
import {home,mark} from './src/home.mjs'
import {header,crumb,end,article,addOutline,illustrations} from './src/article.mjs'
import catalog from './catalog.mjs'
import {everyday,examples} from './src/everyday.mjs'
import {cards as previews,posters,render} from './src/previews/index.mjs'
const read=f=>fs.readFileSync(f,'utf8')
const dist='dist/'
const files=new Map()
const favicon='<link rel="icon" href="data:image/svg+xml,'+encodeURIComponent(mark)+'">'

for(const f of fs.readdirSync('assets')){
 if(!['article.css','reader.js','graphics.js'].includes(f))files.set(f,fs.readFileSync('assets/'+f))
}
for(const f of ['home.css','home.js','article.css','graphics.js','reader.js'])files.set(f,read('src/'+f))
files.set('graphics.js',files.get('graphics.js')+'\n'+read('src/mechanisms.js')+'\n'+read('src/story.js'))
files.set('graphics.js',files.get('graphics.js')+'\n'+read('src/data-art.js'))
files.set('home.css', files.get('home.css')+'\n'+read('src/fox.css'))
for (const f of ['article.css','home.css']) files.set(f,files.get(f)+'\n'+read('src/previews/timeline.css')+'\n'+read('src/stack.css')+'\n'+read('src/identity.css')+'\n'+read('src/theme.css'))
files.set('home.css',files.get('home.css')+'\n'+read('src/previews/preview.css'))
files.set('home.js',files.get('home.js')+'\n'+read('src/previews/preview.js'))
if(maps.size!==catalog.length)throw Error('Expected one architecture diagram per guide')
for(const {id} of catalog){
 if(!maps.has(id))throw Error('Missing architecture diagram '+id)
 if(posters.has(id))files.set(id+".svg",posters.get(id))
 files.set(id+'.map.svg',poster(id))
 if (!previews[id]) throw Error('Missing hover preview '+id)
 files.set(id+'.preview.svg',render(id,previews[id]))
}
for (const f of ['home.js','reader.js']) files.set(f,files.get(f)+'\n'+read('src/identity.js'))
for(const sheet of ['article.css','home.css'])files.set(sheet,files.get(sheet)+'\n'+read('src/edition.css'))
const runs=JSON.parse(read('pilot/runs.json'))
// Sample the early, ambiguous predictions more densely. Ship only the
// frames used by the teaching diagram alongside the full noisy sequences.
for (const run of runs) for (const step of Object.keys(run.estimate)){
 if(+step<650 && ![500,350,200,100,0].includes(+step))delete run.estimate[step]
}
files.set('diffusion.js',read('pilot/fox.js')+'\n'+read('pilot/article.js').replace('RUN_DATA',JSON.stringify(runs)))
let hash=crypto.createHash('sha256')
for(let k of [...files.keys()].sort())hash.update(k).update(files.get(k))
const version=hash.digest('hex').slice(0,12)
const assets='assets/'+version+'/'
fs.mkdirSync(dist+assets,{recursive:true})
fs.mkdirSync(dist+'papers',{recursive:true})
for(const [name,data] of files) fs.writeFileSync(dist+assets+name,typeof data==='string'?data.replaceAll('../assets/','../'+assets):data)
const DDPM={title:'Denoising Diffusion Probabilistic Models',authors:'Jonathan Ho, Ajay Jain and Pieter Abbeel',source:'https://arxiv.org/abs/2006.11239v2',year:2020,id:'diffusion'}
function diffusion(c,depth,reading,example){
 const {figure,scripts}=illustrations({...DDPM,reading})
 return staticDiffusion(read('pilot/article.html'),runs)
 .replace(/<style>[\s\S]*?<\/style>/,'<link rel="stylesheet" href="../assets/fonts.css"><link rel="stylesheet" href="../assets/article.css"><meta name="description" content="Experiment with a denoising model and see how predicted noise helps create a picture of a fox.">')
 .replace(/<header[\s\S]*?<\/header>/,header(c,DDPM))
 .replace('<body>','<body data-paper="diffusion">')
 .replace('<article>','<article>'+crumb(c,DDPM))
 .replace('<section id="check"',deepDive(DDPM,depth,figure)+example+'<section id="check"')
 .replace('</article>','</article>'+end(c,DDPM))
 .replace(/<script>[\s\S]*?<\/script>/,()=>scripts()+'<script src="../assets/diffusion.js"></script>')
}
const inventory=JSON.parse(read('research/figures.json'))
const readings=JSON.parse(read('research/visual-readings.json'))
const meta=[],coverage=[]
for(const c of catalog){
 const addition=newGuides.has(c.id)?compile(c.id):null
 const pilot=c.id==='diffusion',p=addition?.paper??(pilot?DDPM:(await import('./papers/'+c.id+'.mjs')).default)
 if(p.year!==c.year||p.id!==c.id||!p.source.startsWith('https:')||!files.has(c.id+'.svg'))throw Error(c.id)
 const f=pilot?[]:p.sections.filter(s=>s.figure).map(s=>s.figure)
 if(!pilot&&(f.length<3||f.filter(f=>f.label).length<2||!p.check?.answer||!p.sections.find(s=>s.aside)))throw Error('Incomplete guide '+p.id)
 const depth=await visualTopics(p.id)
 checkDepth(p,depth)
 checkInventory(p.id,depth,addition?.inventory??inventory[p.id])
 const reading=addition?.reading??readings[c.id]
 const example=everyday(c.id)
 const page=pilot?diffusion(c,depth,reading,example):article({...p,reading},depth,example)
 const html=addMap(addOutline(page),p).replace('</head>',favicon+'</head>').replaceAll('../assets/','../'+assets)
 validateReading(c.id,reading,html)
 const {at,heading,figure:detail}=clarification(c.id)
 if(html.split('id="closer-look"').length!==2||!html.includes('href="#closer-look"'))throw Error('Check clarification location for '+c.id)
 const anchor=depth.flatMap(s=>s.art).find(f=>f.label===reading.label)?.anchor||'worked-example'
 fs.writeFileSync(dist+'papers/'+p.id+'.html',html)
 meta.push({...c,title:p.title,authors:p.authors,source:p.source})
 coverage.push({id:p.id,architecture:maps.get(p.id),clarification:{at,heading,anchor:'closer-look',label:detail.label},everyday:{anchor:'everyday',question:examples[p.id][0]},reading:{...reading,anchor},tables:depth.filter(s=>s.table).length,topics:depth.map((s,i)=>({heading:s.heading,anchor:'paper-'+(i+1),animations:record(p,s),ref:s.ref,source:reference(p,s)})),figures:(html.match(/<figure[ >]/g)||[]).length,controls:(html.match(/type="range"/g)||[]).length})
}
const cats={}
for(const c of catalog) (cats[c.category]??=[]).push(c)
if(new Set(meta.map(x=>x.source)).size!==meta.length)throw Error('Coverage')
fs.writeFileSync(dist+'index.html',home(meta.map(p=>({...p,preview:previews[p.id].slice(1).join('. ')}))).replaceAll('assets/',assets))
fs.writeFileSync(dist+'_headers',`/*
  Referrer-Policy: strict-origin-when-cross-origin
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: geolocation=(), microphone=(), camera=()
/
  Cache-Control: public, max-age=0, must-revalidate
/papers/*
  Cache-Control: public, max-age=0, must-revalidate
/assets/*
  Cache-Control: public, max-age=31536000, immutable
`)
const articles=meta.map((p,i)=>({...p,...coverage[i]}))
fs.writeFileSync('coverage.json',JSON.stringify({version,articles},null,2))
fs.writeFileSync('docs/PAPER-MAP.md',paperMap(articles))
fs.writeFileSync('docs/VISUAL-SOURCES.md',readingMap(articles))
fs.writeFileSync('docs/LLM-TOP-100.md',listMap(articles))
fs.writeFileSync('docs/UPSTREAM.md',upstreamMap(articles))
fs.writeFileSync('docs/FIGURE-MAP.md',figureMap(articles))
console.log(version,meta.length,'guides',Object.keys(cats).length,'topics',new Set(meta.map(x=>x.year)).size,'years',coverage.reduce((a,x)=>a+x.figures,0),'figures',coverage.reduce((a,x)=>a+x.controls,0),'sliders')
fs.writeFileSync(dist+'favicon.svg',mark)
fs.copyFileSync('src/share.png',dist+'share.png')
fs.writeFileSync(dist+'robots.txt','User-agent: *\nAllow: /\nSitemap: https://decodellms.com/sitemap.xml\n')
for (const [file,content] of Object.entries(studio(meta))) fs.writeFileSync(dist+file,content)
const urls=['/','/branding','/marketing','/launch',...meta.map(({id})=>'/papers/'+id)]
fs.writeFileSync(dist+'sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>'<url><loc>https://decodellms.com'+url+'</loc></url>').join('\n')+'\n</urlset>\n')
fs.writeFileSync(dist+'_redirects',`/lessons/* / 302
/course/* / 302
/papers/ / 302
/papers/attention-is-all-you-need/ /papers/attention 302
/papers/vision-transformer/ /papers/vit 302
/papers/word2vec/ /papers/word2vec 302
/papers/lora/ /papers/lora 302
/papers/adam/ / 302
/papers/bpe/ / 302
/papers/instructgpt/ /papers/instructgpt 302
`)
fs.writeFileSync(dist+'404.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found · decodeLLMs</title><style>body{margin:15vh auto;padding:20px;max-width:32rem;color:#29254a;font:20px/1.5 system-ui}a{color:#543cbd}</style><main><strong>decodeLLMs</strong><h1>Page not found</h1><p>Try browsing by topic or searching for an author.</p><a href="/">Explore the paper library</a></main></html>`)
