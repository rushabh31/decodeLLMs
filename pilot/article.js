const $=id=>document.getElementById(id),all=q=>[...document.querySelectorAll(q)]
const clamp=x=>Math.max(0,Math.min(1,x))
const runs=RUN_DATA
const frames=runs.map(run=>Object.fromEntries(Object.entries(run.state).map(([k,v])=>{
 const img=new Image();img.src=v;return [k,img]
})))
const arrow='<svg viewBox="0 0 38 22" aria-hidden="true"><path d="M2 11H35M27 3L35 11L27 19"/><circle r="5" cx="4" cy="11"/></svg>'
function network(){
 const pts=[[34,80,126],[21,60,100,139],[34,80,126]],xs=[22,80,138]
 let s='<svg viewBox="0 0 160 160" role="img" aria-label="Connected processing units">'
 for(let k=0;k<2;k++)for(const y of pts[k])for(const z of pts[k+1])s+='<line x1="'+xs[k]+'" y1="'+y+'" x2="'+xs[k+1]+'" y2="'+z+'"/>'
 pts.forEach((ys,k)=>ys.forEach(y=>s+='<circle cx="'+xs[k]+'" cy="'+y+'" r="10" style="--d:'+k*.45+'s"/>'))
 return s+'</svg>'
}
all('.net').forEach(el=>el.innerHTML=network())
const thumbs=[]
for(let i=0;i<5;i++){
 if(i){let a=document.createElement('div');a.className='arr';a.style.setProperty('--d',(i-1)*.8+'s');$('chain').append(a)}
 const box=canvas(192);$('chain').append(box);thumbs.push(box.getContext('2d'))
}
all('.arr').forEach(el=>el.innerHTML=arrow)
let initial=[1000,325,175,75,0]
function fillChain(){
 thumbs.forEach((c,i)=>c.drawImage(i===4?foxes[0]:frames[0][initial[i]],0,0,192,192))
}
function transition(ctx,time,from,to){
 const t=time/25,amount=clamp(t),one=frames[0][from],two=frames[0][to]
 ctx.drawImage(one,0,0,192,192);ctx.globalAlpha=amount;ctx.drawImage(two,0,0,192,192);ctx.globalAlpha=1
}
function put(el,arr){
 const g=el.getContext('2d'),d=g.createImageData(el.width,el.height)
 for(let k=0;k<arr.length;k++)d.data[k]=k%4===3?255:127.5*(1+arr[k])
 g.putImageData(d,0,0)
}
function initMix(){
 const w=132,c=canvas(w),g=c.getContext('2d',{willReadFrequently:true})
 g.drawImage(foxes[0],0,0,w,w)
 $('original').src=foxes[0].src
 const r=rng(312),pic=Float32Array.from(g.getImageData(0,0,w,w).data,v=>v/127.5-1),eps=Float32Array.from(pic,()=>gauss(r))
 const xt=new Float32Array(pic.length),pred=new Float32Array(pic.length)
 // Choose a fixed red-channel training target that rounds to 0.80.
 let loc=0
 for(let y=50;y<95&&!loc;y++)for(let x=45;x<85;x++){
  const k=(y*w+x)*4
  if(Math.round(eps[k]*100)===80){loc=k;break}
 }
 all('.zoom').forEach(el=>{
  el.style.setProperty('--x',((loc/4%w+.5)/w)*100+'%')
  el.style.setProperty('--y',((Math.floor(loc/(4*w))+.5)/w)*100+'%')
 })
 const indexes=[-w-1,-w,-w+1,-1,0,1,w-1,w,w+1].map(i=>loc+4*i)
 function colorPatch(id,values){
  indexes.forEach((k,j)=>{
   if(j===4)return
   const color=Array.from(values.slice(k,k+3),x=>Math.round(255*clamp((x+1)/2)))
   $(id).children[j].style.background='rgb('+color.join(',')+')'
  })
 }
 colorPatch('realPatch',eps)
 undo(pic,eps,r)
 put($('noise'),eps);put($('answer'),eps)
 let lastStep
 function mix(){
  const t=+$('amount').value
  if(lastStep===t)return
  lastStep=t
  $('practice-amount').value=t
  $('practice-step').textContent=t
  const a=Math.sqrt(ab[t]),b=Math.sqrt(1-ab[t])
  for(let k=0;k<pic.length;k++)xt[k]=a*pic[k]+b*eps[k]
  // The classroom predictor estimates the signal locally from its input alone.
  for(let y=0;y<w;y++)for(let x=0;x<w;x++){
   let k=(y*w+x)*4,left=x?k-4:k,right=x<w-1?k+4:k,up=y?k-w*4:k,down=y<w-1?k+w*4:k
   for(let j=0;j<3;j++){
    const smooth=.25*(xt[left+j]+xt[right+j]+xt[up+j]+xt[down+j])
    pred[k+j]=(xt[k+j]-a*smooth)/Math.max(.18,b)
   }
  }
  put($('input'),xt);put($('dirty'),xt);put($('guess'),pred);colorPatch('guessPatch',pred)
  $('picStrength').style.width=100*a+'%';$('noiseStrength').style.width=100*b+'%'
  $('stepText').textContent=$('inputStep').textContent='Step '+t
  $('mixNumbers').innerHTML='<span class="blue">Picture at '+t+'</span> = <span class="clean">'+a.toFixed(3)+' × fox</span> + <span class="pink">'+b.toFixed(3)+' × noise</span>'
 }
 mix()
 $('amount').oninput=mix
 $('practice-amount').oninput=()=>{
  $('amount').value=$('practice-amount').value
  mix()
 }
}
function undo(pic,eps,r){
 const err=Float32Array.from(pic,()=>gauss(r)),recovered=new Float32Array(pic.length)
 const pair=['light','heavy'].map((name,j)=>{
  const t=[120,675][j],a=Math.sqrt(ab[t]),b=Math.sqrt(1-ab[t])
  const observed=Float32Array.from(pic,(v,i)=>a*v+b*eps[i])
  put($(name+'In'),observed)
  $(j?'factorB':'factorA').textContent=(b/a).toFixed(2)+'×'
  return {name,a,b,observed}
 })
 let previous
 function invert(){
  const e=Number($('miss').value)/100
  if(e===previous)return
  previous=e
  for(const {name,a,b,observed} of pair){
   for(let i=0;i<pic.length;i++)recovered[i]=(observed[i]-b*(eps[i]+e*err[i]))/a
   put($(name+'Out'),recovered)
  }
  $('missHelp').textContent=e?'Slide left until the guess is perfect. Which fox clears up last?':'With a perfect guess, both drawings come back exactly.'
 }
 invert();$('miss').oninput=invert
}
function unet(){
 let s='<svg viewBox="0 0 420 216" role="img" aria-label="The network passes details across levels and combines them on the way up">'
 for(let i=0;i<3;i++){
  let x=22+59*i,y=9+i*57
  s+='<path d="M'+x+' '+(y+18)+'H'+(420-x)+'" fill="none" stroke="#977adc" stroke-width="2" class="route"/>'
  for(let j=0;j<2;j++)s+='<rect x="'+(j?420-x-65:x)+'" y="'+y+'" width="65" height="36" rx="6" fill="'+(j?'#c0eae1':'#dacbfd')+'" stroke="#7663b7"/>'
 }
 s+='<path d="M55 45V55H113V66 M113 102V114H172V123 M172 159V179H248V159 M248 123V114H307V102 M307 66V55H365V45" fill="none" stroke="#7059c8" stroke-width="2.4"/><g font-family="DM" font-size="15" text-anchor="middle" fill="#4d35a1"><text x="210" y="15">Detail shortcut</text><text x="210" y="207">Whole picture</text><text x="55" y="32">Input</text><text x="365" y="32">Noise</text></g></svg>'
 document.querySelector('.unet').innerHTML=s
}
function patch(el){
 const r=rng(321);for(let k=0;k<9;k++){
  const s=document.createElement('span')
  s.style.background='hsl(250 20% '+(52+42*r())+'%)';$(el).append(s)
 }
 return $(el).children[4]
}
patch('realPatch').textContent='0.8'
const middle=patch('guessPatch')
function compare(){
 const g=+$('prediction').value,miss=80-g,loss=miss*miss/10000
 middle.textContent=g/100;$('predText').textContent=(g/100).toFixed(2)
 $('diff').textContent=(miss/100).toFixed(2)
 $('lossText').textContent=loss===0?'Exact match. No error on this pixel.':'Squared error = ('+(miss/100).toFixed(2)+')² = '+loss
 $('lossFill').style.width=(loss/3.24*100)+'%'
}
$('prediction').oninput=compare;compare()
function hills(){
 const a=+.58,s=.28,x=+$('shade').value/100,f=(x,u)=>Math.exp(-.5*((x-u)/s)**2),X=x=>320+247*x,Y=x=>197-133*(f(x,-a)+f(x,a))
 const num=Math.round(127.5*(1+Math.min(1,Math.max(-1,x))))
 let d='M36 197'
 for(let i=-115;i<=115;i++)d+='L'+X(i/100)+' '+Y(i/100)
 const avg=a*(f(x,a)-f(x,-a))/(f(x,a)+f(x,-a)),slope=(avg-x)/s**2
 const dx=94*Math.tanh(slope/4),cx=X(x),cy=Y(x)
 let s1='<defs><linearGradient id="fade"><stop stop-color="#8574d7"/><stop offset="1" stop-color="#f8d9a5"/></linearGradient></defs><path d="'+d+'L604 197Z" stroke="#6856aa" stroke-width="2" fill="url(#fade)" fill-opacity=".62"/><g font-family="DM" font-size="22" fill="#292342" text-anchor="middle"><text x="177" y="32">Dark examples</text><text x="463" y="32">Light examples</text></g>'
 s1+='<path d="M'+cx+' 199 V'+cy+'" stroke="#363053" stroke-dasharray="5 4" stroke-width="2"/><circle cx="'+cx+'" cy="'+cy+'" r="10" stroke="#fff" stroke-width="3" fill="#5134b5"/><rect x="'+(cx-14)+'" y="207" width="28" height="28" rx="3" stroke="#222" fill="rgb('+[num,num,num].join(',')+')"/>'
 if(Math.abs(dx)>6)s1+='<path d="M'+cx+' 171h'+dx+'m'+(-Math.sign(dx)*9)+' -8l'+(Math.sign(dx)*9)+' 8l'+(-Math.sign(dx)*9)+' 8" fill="none" stroke="#4c2dba" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
 $('hills').innerHTML=s1
 $('hint').textContent=x===0?'Exactly in the middle. Either group could explain this pixel.':Math.abs(dx)<6?'Near the top. Almost no push in either direction.':'The arrow points '+(dx>0?'right, toward lighter values.':'left, toward darker values.')+' Drag the pixel across the two groups.'
}
hills();$('shade').oninput=hills
function positionOn(el,e){
 const r=el.getBoundingClientRect()
 return clamp((e.clientX-r.left)/r.width)
}
function bindDrag(id,fn){
 const el=$(id)
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);fn(positionOn(el,e))}
 el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId))fn(positionOn(el,e))}
}
bindDrag('hills',pos=>{
 $('shade').value=Math.round((640*pos-320)/2.47)
 $('shade').dispatchEvent(new Event('input'))
})
let run=0
function sampleAt(){
 const t=1000-Number($('iteration').value)
 if($('before').src===frames[run][t].src)return
 $('before').src=frames[run][t].src;$('after').src=frames[run][t-25].src
 $('done').textContent=(1000-t)+' → '+(1025-t)
}
$('iteration').oninput=sampleAt
$('again').onclick=()=>{
 run=(run+1)%runs.length
 sampleAt()
 $('iteration').dispatchEvent(new Event('input'))
}
// Keep the two noise-prediction training setups fixed while changing metric.
$('metric').oninput=()=>{
 const [name,scores,lesson]=[
   ['FID ↓',[13.51,3.17],'Lower FID means closer feature statistics. The simplified rule reduces FID by 10.34.'],
   ['Inception Score ↑',[7.67,9.46],'Higher is better here. The simplified rule gains 1.79 points on this measure of image quality and diversity.'],
   ['NLL bound ↓',[3.70,3.75],'Lower is better. The test bound rises by 0.05 bits per dimension. Better FID came with a slightly worse bound.']
 ][+$('metric').value-1]
 $('metric-name').textContent=name
 $('metric').setAttribute('aria-valuetext',name)
 $('metric-reading').textContent=lesson
 all('.bars .bar').forEach((bar,i)=>{
   bar.querySelector('i').style.width=82*scores[i]/Math.max(...scores)+'%'
   bar.querySelector('b').textContent=scores[i].toFixed(2)
 })
}
$('metric').oninput()
async function compareEstimates(){
 const steps=Object.keys(runs[0].estimate).map(Number).sort((a,b)=>b-a)
 const guesses=runs.map(run=>steps.map(t=>{
   const img=new Image()
   img.src=run.estimate[t]
   return img
 }))
 const slider=$('column')
 slider.max=steps.length-1
 let example=0
 const panels=['Current state','Expected clean image','Final output'].map(label=>{
   const panel=canvas(96)
   panel.setAttribute('aria-label',label)
   $('loupe').append(panel)
   return panel.getContext('2d')
 })
 await Promise.all([...frames.flatMap(row=>steps.map(t=>row[t])),...guesses.flat()].map(img=>img.decode()))
 function update(){
   const i=+slider.value,t=steps[i],states=frames[example]
   const label='Run '+(example+1)+' · '+(1000-t)+' of 1,000 steps'
   $('checkpoint').textContent=label
   slider.setAttribute('aria-valuetext',label)
   panels[0].drawImage(states[t],0,0)
   panels[1].drawImage(guesses[example][i],0,0)
   panels[2].drawImage(states[0],0,0)
 }
 slider.oninput=update
 $('switch-run').onclick=()=>{
   example=(example+1)%runs.length
   slider.dispatchEvent(new Event('input'))
 }
 update()
 return steps
}
const data=[[0,67.60125],[.00013,60.9717],[.00081,54.18826],[.00282,46.12765],[.00716,38.03236],[.01507,30.80948],[.02866,24.43656],[.05415,18.47482],[.11994,12.02277],[1.77581,.95136]]
function coding(){
 let pts=data.map(([a,b])=>[62+a*295,230-2.9*b])
 $('coding').innerHTML='<svg viewBox="0 0 640 286" role="img" aria-label="Image error falls sharply as more bits arrive"><path d="M60 20V230H608" fill="none" stroke="#646578"/><polyline stroke="#6c4dcf" stroke-width="3" fill="none" points="'+pts.map(a=>a.join(',')).join(' ')+'"/>'+pts.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="5" fill="#6240bd"/>').join('')+'<g fill="#38364d" font-size="21" font-family="DM"><text x="18" y="41">68</text><text x="34" y="232">0</text><text x="97" y="45">Pixel error</text><text x="60" y="262">0</text><text x="230" y="262">Bits per color value</text><text x="561" y="262">1.78</text><text x="115" y="182">0.12 bits, error ≈ 12</text></g></svg>'
}
drawingsReady.then(async()=>{
 await Promise.all(Object.values(frames[0]).map(a=>a.decode()))
 fillChain()
 initMix()
 for(const f of foxes){let img=f.cloneNode();img.alt='';$('examples').append(img)}
 let choice=1
 function showRun(){
   $('dotsEnd').src=frames[choice][1000].src
   $('foxEnd').src=frames[choice][0].src
   $('seed').textContent='Run '+(choice+1)+' of '+runs.length+' · 1,000 updates'
 }
 $('new-seed').onclick=()=>{choice=(choice+1)%runs.length;showRun()}
 showRun()
 sampleAt();unet();coding()
 const checkpoints=await compareEstimates()
 installScenes(checkpoints)
})

// The diagrams use the same clock as the guide. Each canvas continues to use
// the original sampler, noise arrays and manual range input.
function installScenes(checkpoints){
 const {player,spotlight,reserveReadouts}=window.foxPlayer
 function focus(name,scene,groups,captions,draw){
   let last=-1
   const box=scene.closest('figure,.scene-aside')
   return player({box,scene,name,captions,insert:box.querySelector('figcaption'),paint(i,p){
     if(i!==last){
       for(const nodes of groups)for(const el of nodes)el.classList.remove('spotlit')
       groups[i].forEach(el=>el.classList.add('spotlit'))
       last=i
     }
     if(draw)draw(i,p)
   }})
 }
 function range(id,view,stops,caption){
   const slider=$(id),box=slider.closest('figure'),scene=document.querySelector(view)
   const name=slider.getAttribute('aria-label')||slider.labels[0].textContent
   const step=Number(slider.step)||1
   const captions=stops.map(caption)
   const samples=Array.from({length:Math.min(101,Number(slider.max)-Number(slider.min)+1)},(_,i)=>i)
   const collect=new Set(samples.map((n,i,a)=>caption(+slider.min+Math.round((+slider.max-slider.min)*n/((a.length-1)*step))*step)))
   return player({box,scene,slider,name,captions,collect,insert:box.querySelector('figcaption'),
     read:()=>[stops.indexOf(+slider.value),caption(+slider.value)],
     paint(i,p){
       const a=stops[Math.max(0,i-1)],b=stops[i]
       const v=Math.abs(b-a)<=step?b:a+step*Math.round((b-a)*p/step)
       if(+slider.value!==v){
         slider.value=v
         slider.oninput()
       }
       return caption(+slider.value)
     }
   })
 }
 const chain=thumbs.map(t=>t.canvas)
 focus('From noise to a fox',$('chain'),[[chain[0]],[chain[1],chain[2],chain[3]],[chain[4]]],[
   'Begin with random colors. The sampler has no clean picture to uncover.',
   'Each correction leaves a new input. Watch the outline of the ears emerge across the middle frames.',
   'After 1,000 updates, this run arrives at an orange fox. Another start can lead to a different drawing.'
 ],(i,p)=>{
   for(let j=1;j<=3;j++){
     const t=i===0?0:i===2?1:clamp(2*p-(j-1)/2)
     transition(thumbs[j],25*t,initial[j],initial[j]-50)
   }
 })
 const mix=range('amount','#mixture',[1,245,1000],v=>{
   const signal=Math.sqrt(ab[v]).toFixed(3),noise=Math.sqrt(1-ab[v]).toFixed(3)
   return 'Step '+v+' mixes '+signal+' × fox with '+noise+' × noise. '+(v<120?'The outline is still clear.':v<600?'Look for the ears through the speckles.':'Very little of the picture remains.')
 })
 const practice=focus('Guess the added noise',$('practiceFig').querySelector('.predict'),[[$('input')],[$('net')],[$('guess'),$('answer')]],[
   'The model sees a noisy fox and the step number. The saved noise stays hidden.',
   'This classroom model uses nearby pixels to estimate how much noise was added.',
   'Compare the prediction with the saved noise at the marked pixel. The difference supplies a training signal.'
 ])
 // Both controls edit the same mixture. A manual edit in either panel wins.
 $('practice-amount').addEventListener('input',()=>{practice.hold();mix.syncRange()})
 for(const event of ['pointerdown','focus'])$('practice-amount').addEventListener(event,mix.hold)
 $('mix').querySelector('details').addEventListener('toggle',mix.hold)
 const unetScene=document.querySelector('.unet')
 player({box:unetScene.parentElement,scene:unetScene,name:'U-Net shortcuts',captions:[
   'On the way down, each smaller map describes a wider part of the original image.',
   'At the bottom, the model can combine clues from distant parts of the fox.',
   'On the way up, matching shortcuts restore fine detail for the noise prediction.'
 ],paint:spotlight(unetScene.querySelector('svg'),[[14,5,141,112],[125,117,170,95],[264,5,142,112]])})
 range('prediction','#patches',[-20,20,80],v=>{
   const error=(80-v)/100
   return 'The target is 0.80. '+(error===0?'A matching guess leaves zero loss.':
    'A guess of '+(v/100).toFixed(2)+' misses by '+Math.abs(error).toFixed(2)+'. Squaring gives '+Number((error*error).toFixed(4))+'.')
 })
 range('shade','#hills',[-31,0,31],v=>v===0?'The two groups are equally likely at the midpoint. Their pushes cancel.':
   'The shade lies '+(v<0?'left':'right')+' of center. The '+(v<0?'dark':'light')+' group is the more likely source of this pixel.')
 range('miss','.recover',[0,10,35],v=>!v?'An exact noise estimate recovers both foxes. The amount of noise alone does not prevent inversion.':
   'Error strength '+(v/100).toFixed(2)+'. The faint signal at step 675 amplifies the same mistake much more than the stronger signal at step 120.')
 range('iteration','#loopFig .predict',[0,725,975],v=>v===0?'Start with a fresh noise sample. The right square shows the first 25 small corrections.':
   v===975?'The last 25 updates finish the drawing. The final step adds no new random noise.':
   'After '+v+' updates, the model uses its current picture to take another 25 steps. The output becomes the next input.')
 const samples=all('#examples img')
 focus('Which drawings are possible?',$('examples'),[[samples[0]],[samples[3]],[$('examples')]],[
   'This orange fox is one possible clean drawing. The sampler knows its pixels.',
   'The white fox is another candidate. Compare its outline and background with the first.',
   'The sampler weights all eight drawings by how well each could explain the current noisy image.'
 ])
 range('column','#loupe',[0,Math.floor(checkpoints.length/2),checkpoints.length-1],v=>{
   const n=1000-checkpoints[v]
   return n===0?'The sampler starts with noise. The middle picture averages possible drawings using their likelihoods.':
    n===1000?'The current image now matches the final result. Earlier clean estimates had to use the evidence available then.':
    'After '+n+' updates, compare the middle estimate with the final drawing. Only the left image and step are available to the sampler.'
 })
 range('metric','.bars .bar',[1,2,3],v=>[
   'FID falls from 13.51 to 3.17. The simplified loss produces image features closer to the real collection.',
   'Inception Score rises from 7.67 to 9.46. This measure also favors the simplified loss.',
   'The likelihood bound rises from 3.70 to 3.75 bits per dimension. Here the original weighting wins.'
 ][v-1])
 player({box:$('coding').parentElement,scene:$('coding'),name:'Compression and pixel error',captions:[
   'With no bits received, the image estimate is off by about 68 color levels.',
   'At roughly 0.12 bits per color value, the error has already dropped to about 12 levels.',
   'Getting below one level takes about 1.78 bits per color value. Fine details cost considerably more.'
 ],paint:spotlight($('coding').querySelector('svg'),[[39,14,52,50],[74,166,49,50],[561,203,49,44]])})
 focus('A different starting point',$('closing'),[[$('dotsEnd')],[$('endNet')],[$('foxEnd')]],[
   'Each run begins with a new set of random dots.',
   'The same prediction rule makes 1,000 updates. Only the starting noise and random draws change.',
   'Compare this fox with the opening run. Try another starting point to see which details change.'
 ])
 reserveReadouts()
 all('.scene-aside').forEach(el=>el.closest('details').addEventListener('toggle',()=>{
   if(el.closest('details').open)reserveReadouts()
 }))
}
