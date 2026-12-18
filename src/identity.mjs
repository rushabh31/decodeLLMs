import lettering from './lettering.mjs'

export const icon = '<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><path d="M1 22 17 32 35 22" stroke="#543cbd" stroke-width="3.5" stroke-linejoin="round" fill="none"/><path d="M1 16 17 26 35 16" stroke="#9882fa" stroke-width="3.5" stroke-linejoin="round" fill="none"/><path d="M0 10 17 0 36 10 17 20Z" fill="#7456e4"/><path d="M18 10 36 10 17 20Z" fill="#4529a6"/></svg>'

// The last two letters of “decode” move together, as in the original nine-beat mark.
const beats = ['d','e','c','o','de','L','L','M','s']
export const name = '<span class="wordmark" aria-hidden="true">'+beats.map((part,i)=>
  '<span style="--beat:'+i+'">'+part+'</span>').join('')+'<i></i></span>'
export const logo = '<span class="small-icon">'+icon+'</span>'+name

export function line(word,x,y,width,fill){
  const [w,letters]=lettering[word]
  return `<g fill="${fill}" transform="translate(${x} ${y}) scale(${width/w} ${-width/w})">${letters.map(([dx,d])=>`<path transform="translate(${dx})" d="${d}"/>`).join('')}</g>`
}

export function drawing(dark=false){
  const ink=dark?'#ffffff':'#202238',purple=dark?'#c5b4ff':'#6141c8'
  const [w,letters]=lettering.decodeLLMs
  return `<g transform="translate(36 789) scale(1 -1)">${letters.map(([x,d],i)=>
    `<path transform="translate(${x} 0)${i>=6?' skewX(9)':''}" fill="${i>=6?purple:ink}" d="${d}"/>`).join('')}<rect x="${w+155}" y="25" width="751" height="527" rx="125" fill="#ffc447"/></g>`
}
const width=lettering.decodeLLMs[0]+982
export function wordSvg(dark=false){
  return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="decodeLLMs" viewBox="0 0 ${width} 924" width="${Math.round(width/5)}" height="185">${drawing(dark)}</svg>`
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
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 500" width="1200" height="500" role="img" aria-label="The cat sat on the mat. Six word tiles move aside to reveal decodeLLMs, AI papers, illustrated.">
 ${motion?`<style>@media(prefers-reduced-motion:no-preference){${style}
 .prediction{animation:choice 4.8s ease both}.signature{animation:show 4.8s cubic-bezier(.22,.78,.2,1) both}
 .byline{animation:tagline 4.8s ease both}.ribbons{animation:threads 4.8s ease both}
 @keyframes choice{0%,22%{opacity:0;transform:translateY(-18px)}32%,100%{opacity:1;transform:translateY(0)}}
 @keyframes show{0%,48%{opacity:0;transform:translateY(22px)}67%,100%{opacity:1;transform:translateY(0)}}
 @keyframes tagline{0%,61%{opacity:0;transform:translateY(12px)}78%,100%{opacity:1;transform:translateY(0)}}
 @keyframes threads{0%,33%{opacity:.12}65%,100%{opacity:1}}}</style>`:''}
 <rect width="1200" height="500" fill="#f2efff"/><g class="ribbons">${threads}
 ${sparkle(402,110,1.45,'#f9ad23')}${sparkle(828,395,1.1,'#8868ea')}${sparkle(855,375,.62,'#997ee6')}${sparkle(397,380,.75,'#13af98')}${sparkle(829,131,.85,'#27bfad')}</g>
 ${token}
 <g class="signature"><g transform="translate(261 176) scale(${678/width})">${drawing()}</g></g>
 <g class="byline">${line('AI papers, illustrated.',436,353,328,'#514d6c')}</g></svg>`
}
