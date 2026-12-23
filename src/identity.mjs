import fs from 'node:fs'
import lettering from './lettering.mjs'

const fanStyle=fs.readFileSync(new URL('./stack.css',import.meta.url),'utf8')
const svg='xmlns="http://www.w3.org/2000/svg"'
const palette=dark=>dark
  ? ['#f3f1fc','#c1adff','#c0adff','#151522']
  : ['#202437','#4f40b8','#978cde','#fff']

function stack(dark,motion,surface){
  const [,violet,lilac,bg]=palette(dark)
  return `<g class="token-stack${motion?' fan':''}" stroke="${surface||bg}" stroke-width="3">
    <rect class="back" x="3" y="14" width="64" height="40" rx="5" fill="${violet}"/>
    <rect class="middle" x="17" y="27" width="64" height="40" rx="5" fill="${lilac}"/>
    <rect class="front" x="31" y="40" width="64" height="40" rx="5" fill="#ffebb8"/>
  </g>`
}
export function iconSvg(dark=false,motion=false){
  return `<svg ${svg} viewBox="0 0 98 98" width="196" height="196" role="img" aria-label="decodeLLMs layered tokens">${motion?'<style>'+fanStyle+'</style>':''}${stack(dark,motion)}</svg>`
}
export const icon=iconSvg()

export function drawing(dark=false,motion=false,surface){
  const [ink,violet]=palette(dark)
  const [,letters]=lettering.decodeLLMs
  return `<g class="brand-letters" transform="translate(4 97) scale(.051 -.051)">${letters.map(([x,d],i)=>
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

// Outline the type so that downloaded SVGs and offline PNG exports match.
export function invitation(w,h,motion=false){
 const tall=h>=w
 const ink='#202437'
 const block=(x,y,width,value,z,fill,i)=>{
    const length=lettering[value][0]*z/2000
    return `<g class="phase p${i}"><rect x="${x}" y="${y}" width="${width}" height="90" rx="8" fill="${fill}" stroke="${ink}" stroke-width="3"/>
      ${line(value,x+(width-length)/2,y+56,length,ink)}</g>`
 }
 const top=tall?Math.round(h*.41):321,second=top+154
 const bottom=second+155
 const wire=d=>'<path d="'+d+'" fill="none" stroke="'+ink+'" stroke-width="3.5"/>'
 const tip=(x,y)=>'<path d="M'+x+' '+y+'l-9-16h18Z" fill="'+ink+'"/>'
 const cx=tall?w/2:476
 const target=tall?wire('M'+cx+' '+(second+90)+'V'+bottom)+tip(cx,bottom)+block(cx-166,bottom,332,'Row for “fly”',39,'#C9F1E6',4):
    wire('M686 520H817')+'<path d="M817 520l-17 -9v18Z" fill="'+ink+'"/>'+block(818,475,304,'Row for “fly”',39,'#C9F1E6',4)
 const styles=motion?`<style>${fanStyle}@media(prefers-reduced-motion:no-preference){
 .phase,.signature,.byline,.flow-lines,.question{animation:enter 600ms ease both}
 .question{animation-delay:.25s}.p1{animation-delay:.6s}.p2{animation-delay:.82s}
 .flow-lines{animation-delay:1.18s}.p3{animation-delay:1.42s}.p4{animation-delay:1.85s}.byline{animation-delay:2.15s}
 @keyframes enter{0%,15%{opacity:0;transform:translateY(8px)}100%{opacity:1;transform:translateY(0)}}}</style>`:''
 const header=tall?102:58
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="decodeLLMs. Which words can fly use? The encoder row for fly can use both Birds and fly.">
 ${styles}<rect width="${w}" height="${h}" fill="white"/>
 <g class="signature"><g transform="translate(72 ${header}) scale(.53)">${drawing(false,motion)}</g></g>
 <g class="byline">${line('decodellms.com',w-315,header+46,243,'#4f40b8')}</g>
 <g class="question">${line('Which words can “fly” use?',90,tall?Math.round(h*.31):235,w-180,ink)}</g>
 <g class="flow-lines">${[-1,1].map(i=>wire('M'+(cx+i*144)+' '+(top+90)+'v32H'+(cx+i*32)+'V'+second)+tip(cx+i*32,second)).join('')}</g>
 ${block(cx-278,top,268,'Birds',40,'#DCEBFF',1)}${block(cx+10,top,268,'fly',40,'#DCEBFF',2)}
 ${block(cx-210,second,420,'Self-attention',40,'#E6E1FF',3)}${target}</svg>`
}
export const intro=(motion=true)=>invitation(1200,630,motion)
