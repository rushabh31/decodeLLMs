// The eight custom controls sit outside the serialized SVG widget registry.
// Drive real input events and compare each output with independent arithmetic.
() => {
 const el=id=>document.getElementById(id)
 const text=id=>el(id).textContent.trim()
 const counts={}
 function sweep(id,check){
   const input=el(id)
   const saved=input.value
   counts[id]=0
   for(let n=+input.min;n<=+input.max;n+=+input.step||1){
     input.value=n
     input.dispatchEvent(new Event('input',{bubbles:true}))
     if(+input.value!==n||!check(n))throw Error('Diffusion · '+id+' at '+n)
     counts[id]++
   }
   input.value=saved
   input.dispatchEvent(new Event('input',{bubbles:true}))
 }
 for(const name of ['amount','practice-amount']){
   let retained=1
   sweep(name,n=>{
     retained*=1-(.0001+.0199*(n-1)/999)
     const signal=parseFloat(el('picStrength').style.width)/100
     const noise=parseFloat(el('noiseStrength').style.width)/100
     return +el('amount').value===n&&+el('practice-amount').value===n&&+text('practice-step')===n&&
       text('inputStep')==='Step '+n&&Math.abs(signal**2-retained)<.00001&&Math.abs(noise**2+retained-1)<.00001
   })
 }
 sweep('prediction',n=>{
   const error=(80-n)/100
   return +text('diff')===error&&+text('predText')===n/100&&
     Math.abs(parseFloat(el('lossFill').style.width)/100-error**2/3.24)<.00001
 })
 sweep('shade',n=>{
   const x=+el('hills').querySelector('circle').getAttribute('cx')
   return Math.abs(x-(320+247*n/100))<.001&&text('hint')&&!/NaN|Infinity/.test(el('hills').innerHTML)
 })
 sweep('miss',n=>text('missHelp')&&
   (el('lightOut').toDataURL()===el('heavyOut').toDataURL())===(n===0))
 let previous
 sweep('iteration',n=>{
   const linked=n===0||el('before').src===previous
   previous=el('after').src
   return linked&&text('done')===n+' → '+(n+25)
 })
 const checkpoints=new Set()
 sweep('column',n=>{
   const position=text('checkpoint')
   checkpoints.add(position)
   return el('column').getAttribute('aria-valuetext')===position&&checkpoints.size===n+1
 })
 sweep('metric',n=>[...document.querySelectorAll('.bars b')].map(b=>b.textContent).join('/')===
   ['13.51/3.17','7.67/9.46','3.70/3.75'][n-1])
 return counts
}
