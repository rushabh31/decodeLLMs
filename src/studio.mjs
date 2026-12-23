import {readingFox} from './fox.mjs'
import {themeButton,themeHead} from './theme.mjs'
import fs from 'node:fs'
import {crc32,deflateRawSync} from 'node:zlib'
import {wordSvg,icon,iconSvg,logo,intro,invitation} from './identity.mjs'
import {feature} from './feature.mjs'
import {maps,poster} from './architecture.mjs'

const read=file=>fs.readFileSync(file,'utf8')
const b64=s=>Buffer.from(s).toString('base64')
const svgData=svg=>'data:image/svg+xml;base64,'+b64(svg)
const root='https://decodellms.com'
const arrow='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>'
const download='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>'
const replay='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 3-6L4 9m0-6v6h6"/></svg>'
const colors=[['Ink','#202437'],['Annotation','#4F40B8'],['Secondary','#555F75'],['Input','#DCEBFF'],['Model','#E6E1FF'],['Operation','#FFEBB8'],['Result','#C9F1E6'],['Addition','#FFD8CF']]
const fox=readingFox.replace('aria-hidden="true"','width="980" height="506" role="img" aria-label="A fox in glasses reading a book"')
const animatedFox=fox.replace('</svg>', '<style>'+read('src/fox.css')+'</style></svg>')
const social=(w,h)=>invitation(w,h)
const edition=read('src/edition.css').split('body[data-paper]')[0].replace(/url\(([^)]+\.woff2)\)/g,(_,file)=>'url(data:font/woff2;base64,'+b64(fs.readFileSync('assets/'+file))+')')
// Build a small, deterministic ZIP in memory. No network or third-party scripts in the HTML files.
function archive(files){
 const body=[],directory=[]
 let offset=0
 for(const [name,source] of Object.entries(files)){
  const file=Buffer.from(source), compressed=deflateRawSync(file), filename=Buffer.from(name)
  const fields=Buffer.alloc(26)
  fields.writeUInt16LE(20,0)
  fields.writeUInt16LE(8,4)
  fields.writeUInt16LE(33,8)
  fields.writeUInt32LE(crc32(file),10)
  fields.writeUInt32LE(compressed.length,14)
  fields.writeUInt32LE(file.length,18)
  fields.writeUInt16LE(filename.length,22)
  const local=Buffer.concat([Buffer.from([80,75,3,4]),fields,filename,compressed])
  const entry=Buffer.alloc(14)
  entry.writeUInt32LE(offset,10)
  directory.push(Buffer.concat([Buffer.from([80,75,1,2,20,0]),fields,entry,filename]))
  body.push(local)
  offset+=local.length
 }
 const entries=Buffer.concat(directory),end=Buffer.alloc(22)
 end.writeUInt32LE(0x06054b50)
 end.writeUInt16LE(directory.length,8)
 end.writeUInt16LE(directory.length,10)
 end.writeUInt32LE(entries.length,12)
 end.writeUInt32LE(offset,16)
 return Buffer.concat([...body,entries,end])
}

const marks={
 'wordmark.svg':wordSvg(), 'wordmark-dark.svg':wordSvg(true),
 'wordmark-motion.svg':wordSvg(false,true), 'wordmark-dark-motion.svg':wordSvg(true,true),
 'icon.svg':icon, 'icon-dark.svg':iconSvg(true),
 'icon-motion.svg':iconSvg(false,true), 'icon-dark-motion.svg':iconSvg(true,true)
}
const art={
 ...marks,'attention.svg':feature.replace('viewBox=', 'width="968" height="484" viewBox='),
 'intro.svg':intro(), 'poster.svg':intro(false),
 'share-wide.svg':social(1200,630), 'share-square.svg':social(1080,1080), 'share-portrait.svg':social(1080,1350)
}
const image=(file,alt)=>`<img src="${svgData(art[file])}" alt="${alt}">`
const save=(file,label='SVG')=>`<a class="save" download="decodeLLMs-${file}" href="${svgData(art[file])}">${download} ${label}</a>`
const covers=Object.fromEntries([...maps.keys()].sort().map(id=>['covers/'+id+'.svg',poster(id)]))
const fonts=Object.fromEntries(['public-sans400','public-sans700','ibm-plex-mono500','pen'].map(file=>
 ['fonts/'+file+'.woff2',fs.readFileSync('assets/'+file+'.woff2')]))
const kit=archive({...art,...covers,...fonts,
 'covers/index.txt':[...maps].map(([id,graph])=>[id+'.svg',graph.title,root+'/papers/'+id].join('  ')).join('\n'),
 'colors.txt':[...colors,['Middle token','#978CDE'],['Dark background','#151522'],['Dark theme lettering','#F3F1FC'],['Dark theme iris','#C1ADFF'],['Dark theme middle token','#C0ADFF']].map(c=>c.join(' ')).join('\n'),'Caveat-OFL.txt':read('assets/caveat.txt'),'Public-Sans-OFL.txt':read('assets/public-sans.LICENSE'),'IBM-Plex-Mono-OFL.txt':read('assets/ibm-plex-mono.LICENSE')})

function layout(page,title,desc,main){
 const brand=page==='branding'
 const pen=read('assets/fonts.css').split('\n').find(rule=>rule.includes('font-family:Pen;'))
   .replace('pen.woff2','data:font/woff2;base64,'+b64(fonts['fonts/pen.woff2']))
 const css=edition+pen+read('src/stack.css')+read('src/identity.css')+read('src/studio.css')+read('src/theme.css')+(brand?'':read('src/marketing.css'))+`
 body,button,.syntax{font-family:Public,Arial,sans-serif}
 :root:not([data-theme=dark]){--ink:#202437;--iris:#4f40b8;--muted:#555f75;--paper:#f2f4fa}
 .typegrid .example.mono,.swatches small{font-family:Plex,monospace;font-weight:500}
 .typegrid .example.mono{font-size:clamp(20px,2.5vw,31px);color:var(--iris)}
 @media(min-width:960px){.typegrid{grid-template-columns:repeat(3,minmax(0,1fr))}}

 .swatches{grid-template-columns:repeat(4,minmax(0,1fr))}
 @media(max-width:600px){.swatches{grid-template-columns:repeat(2,minmax(0,1fr))}}
 `
 const link=(id,title)=>`<a href="${id}.html" ${id===page?'aria-current="page"':''}>${title}</a>`
 return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} · decodeLLMs</title><meta name="description" content="${desc}">
<meta property="og:title" content="${title} · decodeLLMs"><meta property="og:description" content="${desc}"><meta property="og:image" content="${root}/share.png">
<link rel="icon" href="${svgData(icon)}"><style>${css}</style>${themeHead}</head>
<body class="${page}">
<a class="skip" href="#main">Skip to content</a>
<header><nav class="wrap"><a class="logo" href="${root}/" aria-label="decodeLLMs home">${logo}</a>
<div class="links">${themeButton}${link('branding','Brand kit')}${link('marketing','About')}<a class="visit" href="${root}/">Library ${arrow}</a></div></nav></header>
<main id="main" class="wrap">${main}</main>
<footer class="wrap"><a class="logo" href="${root}/" aria-label="decodeLLMs home">${logo}</a><div class="links">${brand?link('marketing','About the library'):link('branding','Brand kit')}<a href="launch.html">Logo intro</a><a href="${root}/">Browse papers ${arrow}</a></div></footer>
<div role="status" id="status" aria-live="polite"></div>
<script>${read('src/identity.js')}
;${read('src/studio.js')}
;${brand?'':read('src/marketing.js')}</script></body></html>`
}

function branding(){
 const files=[['wordmark','On light backgrounds'],['wordmark-dark','On dark backgrounds'],['icon','App icon'],['attention','A worked attention head']]
 const resource=([id,title],i)=>{
   const still=id+'.svg',motion=id+'-motion.svg'
   const preview=i===3?image(still,title):art[motion]
   const links=i===3?save(still,'Diagram SVG'):save(motion,'Animated SVG')+save(still,'Still SVG')
   return `<figure><div class="piece asset-${i}">${preview}</div><figcaption><strong>${title}</strong><div class="actions">${links}</div></figcaption></figure>`
 }
 return layout('branding','Brand kit','Download the decodeLLMs logo, animated introduction, illustrations and social artwork.',`
 <section class="lead"><div><h1>Brand <span>kit</span></h1><p>Start with a question. Show the calculation that answers it. Download the wordmark, campaign artwork, web fonts and all ${maps.size} illustrated guide covers.</p></div>
 <a class="primary" download="decodeLLMs-brand.zip" href="data:application/zip;base64,${b64(kit)}">${download} Download kit</a></section>
 <figure class="reveal">
 <div id="intro">${art['intro.svg']}</div>
 <figcaption><strong>From words to a row</strong><div class="actions"><a class="playlink" href="launch.html">Open intro ↗</a><button id="replay" type="button">${replay} Replay</button>${save('intro.svg','Animated SVG')}${save('poster.svg','Still SVG')}</div></figcaption></figure>
 <section class="block"><h2>Logos and illustrations</h2><p>Keep a full stack of space around the logo. The kit includes light and dark versions of the wordmark and icon.</p>
 <button id="replay-logos" type="button">${replay} Replay logos</button>
 <div class="resources">${files.map(resource).join('')}</div></section>
 <section class="block"><h2>Color palette</h2><p>Select a swatch to copy its hex code.</p>
 <div class="swatches">${colors.map(([name,value])=>`<button type="button" data-copy="${value}" aria-label="Copy ${name} ${value}"><span style="background:${value}"></span><strong>${name}</strong><small>${value}</small></button>`).join('')}</div></section>
 <section class="block"><h2>Typography</h2><div class="typegrid"><div><div class="example">AI papers, illustrated.</div><strong>Public Sans</strong><p>Headings, explanations and controls</p></div><div><div class="example pen">Follow this word.</div><strong>Caveat</strong><p>Notes and prompts inside illustrations</p></div><div><div class="example mono">01 / 57.9%</div><strong>IBM Plex Mono</strong><p>Step numbers, values and source notes</p></div></div></section>
 <section class="block"><h2>Social artwork</h2><p>Choose a size for your post. Each layout uses the same vector artwork.</p>
 <div class="share"><div class="preview" id="preview">${image('share-wide.svg','decodeLLMs campaign graphic')}</div>
 <div class="formats"><label for="size">Image size</label>
 <select id="size">${[['wide','Wide · 1200 × 630'],['square','Square · 1080 × 1080'],['portrait','Portrait · 1080 × 1350']].map(([id,label])=>`<option value="${id}" data-src="${svgData(art['share-'+id+'.svg'])}">${label}</option>`).join('')}</select>
 <button id="png" class="primary" type="button">${download} Download PNG</button>
 <button type="button" data-copy="Which words can “fly” use in “Birds fly”? Follow one row through self-attention and try the calculation at https://decodellms.com/papers/attention#step-4">Copy caption</button>
 </div></div></section>`)
}
function marketing(guides){
 const features=[
   ['attention','The Transformer','How can two words share information from opposite ends of a sentence?'],
   ['diffusion','Diffusion models','Follow a drawing of a fox from a field of dots to a pair of pointed ears.'],
   ['forest','Random forests','Why might three trees make a better decision about a speckled apple?']]
 const topicCount=new Set(guides.map(g=>g.category)).size
 return layout('marketing','AI papers, illustrated','See how AI works by moving a slider, following a drawing and tracing the evidence back to the original paper.',`
 <section class="pitch">
 <div><h1>See how <span>AI works.</span></h1>
 <p>Follow one example from the first question to the final calculation. Explore ${guides.length} illustrated guides across ${topicCount} areas of AI.</p>
 <div class="actions"><a class="primary" href="${root}/">Browse papers ${arrow}</a><a href="#try">Try an example ↓</a></div></div>
 <div class="hero-fox">${animatedFox}</div></section>
 <section class="try" id="try">
 <div class="prompt"><p class="pen">Try it yourself</p>
 <h2>What does “it” refer to?</h2>
 <p>Change the last word. Watch which earlier word gives “it” its meaning.</p>
 <div role="group" aria-label="Last word" class="toggle"><button type="button" data-pick="heavy" aria-pressed="true">Heavy</button><button type="button" data-pick="tired" aria-pressed="false">Tired</button></div>
 </div>
 <div class="demo" data-target="book">
 <svg class="syntax" viewBox="0 0 376 229" aria-hidden="true" focusable="false">
 <g fill="#202437" text-anchor="middle" font-weight="700" font-size="19">
 <text x="188" y="27">The fox put the book down.</text>
 <g class="mini-fox"><rect x="12" y="49" width="155" height="47" rx="5" fill="#DCEBFF" stroke="#202437" stroke-width="1.65"/>
 <rect id="fox-bg" x="12" y="49" width="155" height="47" rx="5" fill="#E6E1FF" stroke="#4F40B8" stroke-width="3" opacity="0"/>
 <text x="89" y="79">fox</text></g>
 <g class="mini-book"><rect x="209" y="49" width="155" height="47" rx="5" fill="#DCEBFF" stroke="#202437" stroke-width="1.65"/>
 <rect id="book-bg" x="209" y="49" width="155" height="47" rx="5" fill="#E6E1FF" stroke="#4F40B8" stroke-width="3"/>
 <text x="286" y="79">book</text></g>
 <g fill="none" stroke="#4F40B8" stroke-linejoin="round">
 <path id="fox-link" d="M95 171V107" pathLength="1" stroke-width="2" opacity="0"/>
 <path id="book-link" d="M95 171V133H286V107" pathLength="1" stroke-width="3" opacity="1"/>
 </g>
 <g fill="#4F40B8"><path class="fox-tip" d="M95 97L89 109H101Z"/><path class="book-tip" d="M286 97L280 109H292Z"/></g>
 <rect x="65" y="171" width="60" height="45" rx="5" fill="#FFEBB8" stroke="#202437" stroke-width="1.65"/>
 <text x="95" y="200">It</text><text x="162" y="200">was</text><text id="last" x="244" y="200" fill="#4F40B8">heavy.</text>
 </g></svg>
 <p class="sentence" id="sentence">The fox put the <strong>book</strong> down. <mark>It</mark> was heavy.</p>
 <p class="reason" id="reason" aria-live="polite">“Heavy” makes the book a plausible referent for “it.”</p>
 <p class="note">The arrow shows one reading of the sentence. It does not measure a model’s attention weights.</p>
 <a href="${root}/papers/attention">Explore self-attention ${arrow}</a></div>
 </section>
 <section class="block start"><h2>Pick a question to start</h2>
 <div class="cards">${features.map(([id,title,desc])=>`<a class="card" href="${root}/papers/${id}"><img src="${svgData(read('assets/'+id+'.svg'))}" alt=""><h3>${title} ${arrow}</h3><p>${desc}</p></a>`).join('')}</div>
 </section>
 <section class="end">
 <div class="mark-stage">${wordSvg(false,true)}
 <button type="button" id="replay-mark" aria-label="Replay logo animation" title="Replay logo animation" hidden>${replay}</button></div>
 <h2>From illustration to original paper</h2><p>Open the math when you want it. Check your reasoning with a new example, then follow the source link to see what the researchers measured.</p>
 <a class="primary" href="${root}/">Explore all ${guides.length} guides ${arrow}</a></section>`)
}

function launch(){
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>AI papers, illustrated · decodeLLMs</title>
 <link rel="icon" href="${svgData(icon)}"><meta property="og:image" content="${root}/share.png"><style>${edition}
 *{box-sizing:border-box}body{margin:0;min-height:100svh;display:grid;align-content:center;background:#fff;color:#202437;font:600 16px/1.4 Public,Arial,sans-serif}
 h1,main{margin:0;width:100%}#intro{overflow:hidden}#intro svg{width:100%;display:block;height:auto;max-height:80svh}
 nav,a,button{display:flex;align-items:center;justify-content:center;gap:10px}
 nav{gap:24px;margin:26px auto 48px}a,button{border:0;text-decoration:none;cursor:pointer;font:inherit;min-height:46px}
 a{background:#4f40b8;color:white;border-radius:12px;padding:14px 22px}button{color:#51379a;background:none}
 :focus-visible{outline:3px solid #4f40b8;outline-offset:4px}a:hover{background:#432596}button:hover{text-decoration:underline}
 @media(max-width:650px) and (orientation:portrait){body{font-size:14px}nav{margin:42px auto 0;gap:14px}a{padding:12px 15px}#intro svg{width:110%;margin-left:-5%}}
 @media(max-height:540px){nav{margin:8px auto}#intro svg{max-height:73svh}}
 @media(prefers-reduced-motion:reduce){#again{display:none}}
 ${read('src/theme.css')}</style>${themeHead}</head><body class="launch">${themeButton}<main><h1 id="intro">${art['intro.svg']}</h1>
 <nav aria-label="Explore"><a href="${root}/">Explore the library ${arrow}</a><button id="again" type="button">${replay} Replay</button></nav></main>
 <script>document.querySelector('#again').onclick=()=>document.querySelector('#intro').getAnimations({subtree:true}).forEach(a=>{a.currentTime=0;a.play()})</script></body></html>`
}

export function studio(guides){
 return {'launch.html':launch(),'branding.html':branding(),'marketing.html':marketing(guides),'decodeLLMs-brand.zip':kit,
   ...marks,'intro.svg':art['intro.svg'],'poster.svg':art['poster.svg']}
}
