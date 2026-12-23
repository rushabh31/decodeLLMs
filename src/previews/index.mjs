import library from './library.json' with {type:'json'}
import {tileDrawing} from './collection.mjs'
import {newGuides} from '../collection.mjs'
import first from './first.mjs'
import language from './language.mjs'
import vision from './vision.mjs'
import graphs from './graphs.mjs'
import learning from './learning.mjs'
import research from './research.mjs'
import {coverArt} from '../../covers.mjs'
import {motion} from './motion.mjs'

const {P,T,R,ink,pur,svg,backgrounds}=coverArt
export const kit={...coverArt,...motion}
const esc=text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')

export function render(id,[art,...lines]){
  if(!backgrounds.has(id)||!art||lines.length!==3||lines.some(s=>!s||s.length>36)||/undefined|NaN|Infinity|scale\(#/.test(art))
    throw Error('Invalid tile '+id+' '+lines.join(' / '))
  const captions=lines.map((s,i)=>motion.step(i+1,T(220,184,esc(s),s.length>32?20:22,ink))).join('')
  const track=R(0,150,440,50,'#ffffff99',0,'none')+
    [0,1,2].map(i=>R(i*148,150,144,4,'#dcd6f5',0,'none')+
      motion.trace(1.6*i,1.45,P('M'+(i*148+2)+' 152h140','none',pur,4))).join('')
  return svg(backgrounds.get(id),'<title>'+esc(lines.join('. '))+'</title><g class="example">'+art+'</g>'+track+captions)
}

export const previews=Object.assign(Object.fromEntries([...newGuides].map(([id,g])=>[id,[coverArt.previews.get(id),...g.tile[2]]])),...[first,language,vision,graphs,learning,research].map(f=>f(kit)))

// The library has its own short stories. Keep their posters, captions and
// frames together even when a longer example in a guide uses other numbers.
export const cards={...previews,matching:learning(kit,true).matching}
export const posters=new Map()
// Apply the original tile palette only to the library artwork.
const original=art=>art.replaceAll("#202437","#30294d").replaceAll("#4f40b8","#7051da").replaceAll("#ffffff\"","#fffefa\"")
for(const [id,g] of newGuides){
 const tile=library[id]??g.tile
 const drawing=tileDrawing({...g,tile},kit)
 cards[id]=[original(drawing.preview),...tile[2]]
 posters.set(id,svg(drawing.background,original(drawing.poster)))
}
