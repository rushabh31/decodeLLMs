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
