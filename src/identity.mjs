import fs from 'node:fs'
import lettering from './lettering.mjs'

const fanStyle=fs.readFileSync(new URL('./stack.css',import.meta.url),'utf8')
const svg='xmlns="http://www.w3.org/2000/svg"'
const palette=dark=>dark
  ? ['#f3f1fc','#c1adff','#c0adff','#151522']
  : ['#202238','#6141c8','#8866df','#fff']

function stack(dark,motion,surface){
  const [,violet,lilac,bg]=palette(dark)
  return `<g class="token-stack${motion?' fan':''}" stroke="${surface||bg}" stroke-width="3">
    <rect class="back" x="3" y="14" width="64" height="40" rx="12" fill="${violet}"/>
    <rect class="middle" x="17" y="27" width="64" height="40" rx="12" fill="${lilac}"/>
    <rect class="front" x="31" y="40" width="64" height="40" rx="12" fill="#ffc447"/>
  </g>`
}
export function iconSvg(dark=false,motion=false){
  return `<svg ${svg} viewBox="0 0 98 98" width="196" height="196" role="img" aria-label="decodeLLMs layered tokens">${motion?'<style>'+fanStyle+'</style>':''}${stack(dark,motion)}</svg>`
}
export const icon=iconSvg()

export function drawing(dark=false,motion=false,surface){
  const [ink,violet]=palette(dark)
  const [,letters]=lettering.decodeLLMs
  return `<g class="brand-letters" transform="translate(4 97) scale(.1 -.1)">${letters.map(([x,d],i)=>
    `<path transform="translate(${x} 0)" fill="${i>=6?violet:ink}" d="${d}"/>`).join('')}</g>
    <g transform="translate(602 14)">${stack(dark,motion,surface)}</g>`
}

export function wordSvg(dark=false,motion=false,inline=false){
  const attr=inline?'aria-hidden="true"':'role="img" aria-label="decodeLLMs"'
  return `<svg ${svg} class="brand-wordmark" ${attr} viewBox="0 0 704 124" width="1408" height="248">${motion&&!inline?'<style>'+fanStyle+'</style>':''}${drawing(dark,motion)}</svg>`
}
export const logo=wordSvg(false,true,true)

export function line(word,x,y,width,fill){
  const [w,letters]=lettering[word]
  return `<g fill="${fill}" transform="translate(${x} ${y}) scale(${width/w} ${-width/w})">${letters.map(([dx,d])=>`<path transform="translate(${dx})" d="${d}"/>`).join('')}</g>`
}

const sparkle=(x,y,r,color)=>`<path transform="translate(${x} ${y}) scale(${r})" d="M0 -14Q1 -1 12 0Q1 1 0 14Q-1 1 -12 0Q-1 -1 0 -14" fill="${color}"/>`

export function intro(motion=true){
 const tiles=['The','cat','sat','on','the','mat']
 const end=[[120,87,-12],[172,257,9],[288,415,-8],[932,82,10],[1033,247,-11],[1090,408,13]]
 const accents=['#AD99EF','#ff9f70','#9b83ef','#9f8aee','#54c9b8','#ffbc39']
 const style=tiles.map((_,i)=>{
   const [x,y,a]=end[i],start=235+i*146
   return `.piece${i}{animation:piece${i} 4.8s cubic-bezier(.23,.85,.22,1) both}
   @keyframes piece${i}{
   0%,${3*i}%{transform:translate(${start}px,235px) scale(.9);opacity:.22}
   ${3*i+8}%,38%{transform:translate(${start}px,255px);opacity:1}
   64%,100%{transform:translate(${x}px,${y}px) rotate(${a}deg);opacity:1}}`
 }).join('')
 const token=tiles.map((word,i)=>{
   const [x,y,a]=end[i],w=lettering[word][0]*.035
   return `<g class="piece${i}" transform="translate(${x} ${y}) rotate(${a})">
   <rect x="-55" y="-28" width="110" height="75" rx="17" fill="${accents[i]}"/>
   <rect x="-55" y="-37" width="110" height="75" rx="17" fill="${i===5?'#ffdb81':'#fff'}" stroke="#352a6224" stroke-width="2"/>
   <g class="${i===5?'prediction':'given'}">${line(word,-w/2,12,w,'#202238')}</g></g>`
 }).join('')
 const strands=Array.from({length:15},(_,i)=>`<path d="M-24 ${18+i*13}C${234+4*i} -20 ${12-i*7} ${390+i*10} ${367+i*12} 537"/>`).join('')
 const threads=`<g fill="none" stroke="#a88bed" stroke-width="1.5" opacity=".46">${strands}<g transform="translate(1200 500) rotate(180)">${strands}</g></g>`
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 500" width="1200" height="500" role="img" aria-label="The cat sat on the mat. Six word tiles move aside to reveal decodeLLMs. A gold tile opens into a violet and gold stack. AI papers, illustrated.">
 ${motion?`<style>${fanStyle}.signature .token-stack{--fan-start:2.92s}@media(prefers-reduced-motion:no-preference){${style}
 .prediction{animation:choice 4.8s ease both}.signature{animation:show 4.8s cubic-bezier(.22,.78,.2,1) both}
 .byline{animation:tagline 4.8s ease both}.ribbons{animation:threads 4.8s ease both}
 @keyframes choice{0%,22%{opacity:0;transform:translateY(-18px)}32%,100%{opacity:1;transform:translateY(0)}}
 @keyframes show{0%,48%{opacity:0;transform:translateY(22px)}67%,100%{opacity:1;transform:translateY(0)}}
 @keyframes tagline{0%,61%{opacity:0;transform:translateY(12px)}78%,100%{opacity:1;transform:translateY(0)}}
 @keyframes threads{0%,33%{opacity:.12}65%,100%{opacity:1}}}</style>`:''}
 <rect width="1200" height="500" fill="#f2efff"/><g class="ribbons">${threads}
 ${sparkle(402,110,1.45,'#f9ad23')}${sparkle(828,395,1.1,'#8868ea')}${sparkle(855,375,.62,'#997ee6')}${sparkle(397,380,.75,'#13af98')}${sparkle(829,131,.85,'#27bfad')}</g>
 ${token}
 <g class="signature"><g transform="translate(261 157) scale(${678/704})">${drawing(false,motion,'#f2efff')}</g></g>
 <g class="byline">${line('AI papers, illustrated.',436,353,328,'#514d6c')}</g></svg>`
}
