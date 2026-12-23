// Render the same values the live controls use. Readers without scripts can
// walk every stop, including a non-integer step or a two-state comparison.
import './graphics.js'
const esc=PI.escape
export function readings(f){
 if(!f.label||!f.readout)return ''
 const step=f.step??1
 const values=Array.from({length:1+Math.round((f.max-f.min)/step)},(_,i)=>+(f.min+i*step).toFixed(8))
 return '<noscript><details class="static-steps"><summary>'+esc(f.label)+' · '+values.length+' settings</summary><ol>'+
   values.map(n=>'<li><b>'+n+'</b> &nbsp; '+esc(f.readout(n))+'</li>').join('')+'</ol></details></noscript>'
}

export const staticStyle='<noscript><style>header :is(#motion,#mark),.lesson-figure .control,.example-toggle,.example-replay{display:none!important}</style></noscript>'
export function staticDiffusion(html,runs){
 const image=(url,label)=>'<div><img src="'+url+'" alt="'+label+'"><span>'+label+'</span></div>'
 const row=values=>'<div class="static-frames">'+values.join('')+'</div>'
 const panels={
  opening:row([1000,325,175,75,0].map(t=>image(runs[0].state[t],'t = '+t))),
  mixFig:'At the clean end the fox coefficient is nearly one. At the far end the noise coefficient is nearly one. The same saved noise supplies the answer key throughout.',
  practiceFig:'Noisy sample and time → model → noise estimate. Compare the estimate with the saved draw, which stays hidden from the model.',
  pixelFig:'With target 0.80, a guess of −0.20 costs 1.00 in squared error. Raising the guess to 0.20 lowers the cost to 0.36. At 0.80 it reaches zero.',
  scoreFigure:'A shade left of center favors the darker group. At the midpoint their pulls cancel. Right of center the lighter group is more likely.',
  undoFig:'An exact noise estimate recovers both originals. With the same small error, the weaker signal at step 675 amplifies that error more than at step 120.',
  loopFig:row([1000,975,250,225].map(t=>image(runs[0].state[t],'t = '+t)))+'Read each pair from left to right. After 25 updates, the newly sampled state becomes the next input.',
  results:row([image(runs[0].state[850],'State at 850'),image(runs[0].estimate[850],'Clean guess'),image(runs[0].state[0],'Final result')])+'Only the first square and the time step go into this prediction. The last square is a reference.',
  bars:'On CIFAR-10 the original and simplified weights give FID 13.51 and 3.17, Inception Score 7.67 and 9.46, and test bounds of 3.70 and 3.75 bits per dimension respectively.',
  closing:row(runs.slice(0,2).flatMap((run,i)=>[image(run.state[1000],'Start '+(i+1)),image(run.state[0],'Result '+(i+1))]))
 }
 return html.replace('</head>','<noscript><style>article .live-sampler,.scene-aside{display:none!important}</style></noscript></head>')
  .replace(/<figure (id|class)="([a-zA-Z]+)"[^>]*>/g,(tag,attr,key)=>{
    if(!panels[key])return tag
    const copy=panels[key]
    if(copy.includes('undefined'))throw Error('Missing sampler checkpoint '+key)
    return '<noscript><div class="static-sampler">'+copy+'</div></noscript>'+
      (tag.includes(' class="')?tag.replace(' class="',' class="live-sampler '):tag.replace('<figure ','<figure class="live-sampler" '))
  })
}
