import {themeButton,themeHead} from './theme.mjs'
import fs from 'node:fs'
import {crc32,deflateRawSync} from 'node:zlib'
import {wordSvg,icon,iconSvg,logo,intro,line,drawing} from './identity.mjs'
import {readingFox} from './fox.mjs'

const read=file=>fs.readFileSync(file,'utf8')
const b64=s=>Buffer.from(s).toString('base64')
const svgData=svg=>'data:image/svg+xml;base64,'+b64(svg)
const root='https://decodellms.com'
const arrow='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>'
const download='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>'
const replay='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 3-6L4 9m0-6v6h6"/></svg>'
const colors=[['Ink','#202238'],['Iris','#6141C8'],['Lilac','#E6DDFF'],['Mint','#00796E'],['Marigold','#FFC447'],['Fox','#FF832D']]
const fox=readingFox.replace('aria-hidden="true"','width="980" height="506" role="img" aria-label="A fox in glasses reading a book"')
 .replace(/<text x="86".*?<\/text>/,'<g transform="rotate(-10 86 48)">'+line('Aha!',86,48,59,'#6340cc')+'</g>')
// The animation is self-contained in the download. Keep social posters still.
const animatedFox=fox.replace('</svg>', '<style>'+read('src/fox.css')+'</style></svg>')
const foxArt=fox.slice(fox.indexOf('>')+1,fox.lastIndexOf('</svg>'))
function social(w,h){
 const square=h>=w
 const sign=square?164:70
 const y=square?Math.round(h*.21):278
 const scale=square?1.1:.821
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="decodeLLMs. AI papers, illustrated. decodellms.com">
 <rect width="${w}" height="${h}" fill="#f2efff"/>
 <path d="M-14 ${h-130}Q${w/3} ${h-185} ${w*.61} ${h-124}T${w+65} ${h-121}V${h}H-14Z" fill="#e4dcff"/>
 <g transform="translate(${sign} ${y-95}) scale(${scale*.97})">${drawing(false,false,'#f2efff')}</g>
 ${line('AI papers, illustrated.',square?(w-513*scale)/2:sign+3,y+60,513*scale,'#453a74')}
 <g transform="translate(${square?96:670} ${square?(h-435)/2+95:168}) scale(${square?1.81:1.01})">${foxArt}</g>
 ${line('decodellms.com',square?(w-300)/2:74,h-48,300,'#6141c8')}</svg>`
}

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
 ...marks,'reading-fox.svg':animatedFox,
 'intro.svg':intro(), 'poster.svg':intro(false),
 'share-wide.svg':social(1200,630), 'share-square.svg':social(1080,1080), 'share-portrait.svg':social(1080,1350)
}
const image=(file,alt)=>`<img src="${svgData(art[file])}" alt="${alt}">`
const save=(file,label='SVG')=>`<a class="save" download="decodeLLMs-${file}" href="${svgData(art[file])}">${download} ${label}</a>`
const kit=archive({...art,'colors.txt':[...colors,['Middle token','#8866DF'],['Dark background','#151522'],['Dark theme lettering','#F3F1FC'],['Dark theme iris','#C1ADFF'],['Dark theme middle token','#C0ADFF']].map(c=>c.join(' ')).join('\n'),'DM-Sans-OFL.txt':read('assets/dmsans.txt'),'Caveat-OFL.txt':read('assets/caveat.txt')})

function layout(page,title,desc,main){
 const brand=page==='branding'
 const fonts=read('assets/fonts.css').replace(/url\(([^)]+\.woff2)\)/g,(_,file)=>'url(data:font/woff2;base64,'+b64(fs.readFileSync('assets/'+file))+')')
 const css=fonts+read('src/stack.css')+read('src/identity.css')+read('src/studio.css')+read('src/theme.css')+(brand?'':read('src/marketing.css'))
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
 const files=[['wordmark','On light backgrounds'],['wordmark-dark','On dark backgrounds'],['icon','App icon'],['reading-fox','Reading fox']]
 const resource=([id,title],i)=>{
   const still=id+'.svg',motion=id+'-motion.svg'
   const preview=i===3?image(still,title):art[motion]
   const links=i===3?save(still,'Animated SVG'):save(motion,'Animated SVG')+save(still,'Still SVG')
   return `<figure><div class="piece asset-${i}">${preview}</div><figcaption><strong>${title}</strong><div class="actions">${links}</div></figcaption></figure>`
 }
 return layout('branding','Brand kit','Download the decodeLLMs logo, animated introduction, illustrations and social artwork.',`
 <section class="lead"><div><h1>Brand <span>kit</span></h1><p>One gold token opens into three layers. Download the logo, reading fox and social artwork.</p></div>
 <a class="primary" download="decodeLLMs-brand.zip" href="data:application/zip;base64,${b64(kit)}">${download} Download kit</a></section>
 <figure class="reveal">
 <div id="intro">${art['intro.svg']}</div>
 <figcaption><strong>Logo animation</strong><div class="actions"><a class="playlink" href="launch.html">Open intro ↗</a><button id="replay" type="button">${replay} Replay</button>${save('intro.svg','Animated SVG')}${save('poster.svg','Still SVG')}</div></figcaption></figure>
 <section class="block"><h2>Logos and illustrations</h2><p>Keep a full stack of space around the logo. The kit includes light and dark versions of the wordmark and icon.</p>
 <button id="replay-logos" type="button">${replay} Replay logos</button>
 <div class="resources">${files.map(resource).join('')}</div></section>
 <section class="block"><h2>Color palette</h2><p>Select a swatch to copy its hex code.</p>
 <div class="swatches">${colors.map(([name,value])=>`<button type="button" data-copy="${value}" aria-label="Copy ${name} ${value}"><span style="background:${value}"></span><strong>${name}</strong><small>${value}</small></button>`).join('')}</div></section>
 <section class="block"><h2>Typography</h2><div class="typegrid"><div><div class="example">AI papers, illustrated.</div><strong>DM Sans</strong><p>Headings, explanations and controls</p></div><div><div class="example pen">Follow this word.</div><strong>Caveat</strong><p>Notes and prompts inside illustrations</p></div></div></section>
 <section class="block"><h2>Social artwork</h2><p>Choose a size for your post. Each layout uses the same vector artwork.</p>
 <div class="share"><div class="preview" id="preview">${image('share-wide.svg','decodeLLMs campaign graphic')}</div>
 <div class="formats"><label for="size">Image size</label>
 <select id="size">${[['wide','Wide · 1200 × 630'],['square','Square · 1080 × 1080'],['portrait','Portrait · 1080 × 1350']].map(([id,label])=>`<option value="${id}" data-src="${svgData(art['share-'+id+'.svg'])}">${label}</option>`).join('')}</select>
 <button id="png" class="primary" type="button">${download} Download PNG</button>
 <button type="button" data-copy="See how attention connects words, change the numbers, and follow the result. Explore illustrated AI papers at https://decodellms.com/marketing">Copy caption</button>
 </div></div></section>`)
}
function marketing(guides){
 const features=[
   ['attention','The Transformer','How can two words share information from opposite ends of a sentence?'],
   ['diffusion','Diffusion models','Follow a drawing of a fox from a field of dots to a pair of pointed ears.'],
   ['forest','Random forests','Why might five trees make a better decision about a speckled apple?']]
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
 <svg class="syntax" viewBox="0 0 376 215" aria-hidden="true" focusable="false">
 <g transform="translate(88 36)"><g class="mini-fox">
 <path fill="#fa882e" d="M-20 7Q-24-3-20-19L-8-11Q0-14 8-11L20-19Q24-2 20 7Q0 26-20 7Z"/>
 <path fill="#a84725" d="M-18-13L-12-9L-18-5ZM18-13L12-9L18-5Z"/>
 <path fill="#fff5e4" d="M-21 6Q-13 0-4 7Q0 2 4 7Q13 0 21 6Q0 27-21 6Z"/>
 <g fill="none" stroke="#252443" stroke-width="1.9"><circle cx="-8" cy="2" r="7"/><circle cx="8" cy="2" r="7"/><path d="M-1 2H1"/></g>
 <g fill="#252443"><circle cx="-7" cy="2" r="1.7"/><circle cx="7" cy="2" r="1.7"/><path d="M-3 9Q0 7 3 9Q0 14-3 9Z"/></g></g></g>
 <g transform="translate(254 36)"><g class="mini-book" stroke-linejoin="round" stroke-width="2">
 <path d="M-23-11L0-6L23-11V15L0 19L-23 15Z" fill="#6841c9" stroke="#442d91"/>
 <path d="M0-9Q-8-15-20-13V10Q-7 9 0 15Q7 9 20 10V-13Q8-15 0-9Z" fill="#fff" stroke="#8462cf"/>
 <path d="M0-8V14M-16-6L-5-4M-16-1L-5 1M16-6L5-4M16-1L5 1" stroke="#bca5fa"/>
 <path d="M10-12V1L13-2L16 0V-13" fill="#ffc447"/></g></g>
 <rect id="fox-bg" x="61" y="60" width="54" height="39" rx="10" fill="#e6ddff" opacity="0"/>
 <rect id="book-bg" x="218" y="60" width="72" height="39" rx="10" fill="#e6ddff" opacity="1"/>
 <rect x="89" y="159" width="38" height="39" rx="10" fill="#ffdd87"/>
 <g fill="none" stroke="#7046d0" stroke-linecap="round" stroke-linejoin="round">
 <path id="fox-link" d="M108 152C68 152 62 123 88 107" pathLength="1" stroke-width="2" opacity=".23"/>
 <path id="book-link" d="M108 152C132 116 252 154 254 107" pathLength="1" stroke-width="6" opacity="1"/>
 </g>
 <g fill="#7046d0"><path class="fox-tip" d="M94 102L88 117L78 106Z"/><path class="book-tip" d="M254 101L245 114H263Z"/></g>
 <circle cx="108" cy="152" r="5" fill="#7046d0"/>
 <g font-size="23" fill="#202238" text-anchor="middle" font-weight="600">
 <text x="34" y="87">The</text><text x="88" y="87">fox</text><text x="141" y="87">put</text><text x="191" y="87">the</text><text x="254" y="87">book</text>
 <text x="327" y="87">down.</text><text x="108" y="186">It</text><text x="163" y="186">was</text><text id="last" x="244" y="186" fill="#6141c8" font-weight="800">heavy.</text>
 </g></svg>
 <p class="sentence" id="sentence">The fox put the <strong>book</strong> down. <mark>It</mark> was heavy.</p>
 <p class="reason" id="reason" aria-live="polite">“Heavy” describes the book. The link points back to “book.”</p>
 <p class="note">This drawing illustrates a possible connection. A Transformer learns how much weight to give each word from examples.</p>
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
 const fonts=read('assets/fonts.css').replace(/url\(([^)]+\.woff2)\)/g,(_,file)=>'url(data:font/woff2;base64,'+b64(fs.readFileSync('assets/'+file))+')')
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>AI papers, illustrated · decodeLLMs</title>
 <link rel="icon" href="${svgData(icon)}"><meta property="og:image" content="${root}/share.png"><style>${fonts}
 *{box-sizing:border-box}body{margin:0;min-height:100svh;display:grid;align-content:center;background:#f2efff;color:#202238;font:600 16px/1.4 DM,Arial,sans-serif}
 h1,main{margin:0;width:100%}#intro{overflow:hidden}#intro svg{width:100%;display:block;height:auto;max-height:80svh}
 nav,a,button{display:flex;align-items:center;justify-content:center;gap:10px}
 nav{gap:24px;margin:26px auto 48px}a,button{border:0;text-decoration:none;cursor:pointer;font:inherit;min-height:46px}
 a{background:#6141c8;color:white;border-radius:12px;padding:14px 22px}button{color:#51379a;background:none}
 :focus-visible{outline:3px solid #6141c8;outline-offset:4px}a:hover{background:#432596}button:hover{text-decoration:underline}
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
