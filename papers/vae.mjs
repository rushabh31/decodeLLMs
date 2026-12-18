export default {
 id:'vae',title:'Auto-Encoding Variational Bayes',authors:'Diederik P. Kingma and Max Welling',source:'https://arxiv.org/abs/1312.6114',year:2013,
 intro:'Imagine a map where every address opens a different handwritten digit. Can we build that map from a stack of drawings, then visit places nobody marked?',
 sections:[
 {heading:'Send a drawing through a tiny opening',text:'Try drawing a zero. You could tell a friend the color of every pixel, or say “a little wider, leaning right.” An **encoder** squeezes a drawing into a short description. A **decoder** tries to draw it again from that description.',
 figure:{alt:'An oval stroke is encoded as two coordinates, then decoded as a second oval.',h:204,
 draw:(v,{text,rect,path,circle,flow})=>{
  const zero=(x,r)=>rect(x,22,125,128,'#f2effc')+`<ellipse cx="${x+62}" cy="87" rx="${r}" ry="44" fill="none" stroke="#6141c8" stroke-width="10" transform="rotate(14 ${x+62} 87)"/>`
  return zero(11,27)+flow(146,86,218,86)+rect(228,20,184,130,'#e1f8ee')+path('M260 46V125H387')+circle(348,63,9,'#00796e')+text(320,189,'Short description')+flow(423,86,494,86)+zero(505,30)+text(72,189,'Original')+text(567,189,'Redrawn')
 },note:'Two numbers are enough for our sketch. The model learns for itself what the coordinates mean.'},
 after:'A plain encoder might put one drawing here and another far away. Ask the decoder to draw something in between and it may have no idea what belongs there.'},
 {heading:'Give each drawing a neighborhood',text:'A variational autoencoder, or VAE, describes an input with a **distribution**. Think of a dot surrounded by a cloud. Points near the center are more likely. During training, the decoder gets one sampled address from the cloud.',
 figure:{label:'Spread',min:0.2,max:1.4,step:0.1,value:0.6,alt:'A cloud of sampled addresses grows wider around its center. A highlighted address selects a slightly different oval.',h:236,
 draw:(v,g)=>{
  let s=g.rect(12,10,322,178,'#f6f4ff')
  for(let i=0;i<145;i++){
   const a=i*2.4,r=Math.sqrt(-2*Math.log((i+1)/146))*21*v
   s+=g.circle(171+1.4*r*Math.cos(a),99+r*Math.sin(a),3.6,'#a491e7')
  }
  return s+g.circle(171,99,5,'#382079')+g.circle(171+v*42,99-v*29,10,'#ee7847','white',3)+g.flow(342,99,444,99)+g.rect(455,10,170,178,'#fff1db')+`<ellipse cx="540" cy="99" rx="${32+v*13}" ry="60" stroke="#c34e0e" stroke-width="11" fill="none" transform="rotate(${v*14} 540 99)"/>`+g.text(173,224,'Possible addresses')+g.text(540,224,'One reading')
 },note:'A toy decoder maps a sampled address to width and tilt. Here we keep the random draw fixed as you change the spread.'},
 after:'The model balances two goals. It should reconstruct each example well. It should also keep its clouds close to a familiar reference cloud, usually a bell curve centered at zero. That gives us somewhere to sample from when we want a new drawing.',
 aside:{title:'How the two goals fit together',ref:'Equation 3',formula:'L = Eᵩ[log p(x | z)] − KL(q(z | x) ‖ p(z))',body:'We maximize a lower bound on the log probability of the data. The first term rewards decoders that assign high probability to the original x given the sampled address z. The second measures how far the encoder distribution q strays from the reference p. Too much pressure to match the reference can make the decoder ignore z.'}},
 {heading:'How do you learn through a random draw?',text:'The clever part is where the randomness goes. Draw a standard random number first. Stretch it by the spread and shift it by the center. Now the parts we want to learn are ordinary arithmetic.',
 figure:{alt:'Number line showing the center and a sampled point whose displacement is spread times a random draw.',h:200,label:'Random draw',min:-2,max:2,step:.25,value:1,
 draw:(v,g)=>{
 const x=382+100*v
 return g.line(50,108,590,108)+Array.from({length:6},(_,i)=>g.line(82+i*100,102,82+i*100,114)+g.text(82+i*100,145,(i-2)*.5,20)).join('')+g.line(382,77,382,118,'#00796e',4)+g.text(382,187,'Center = 0.5',23,'#00796e')+g.line(382,77,x,77,'#6746ce',4)+g.circle(x,77,10,'#6746ce')+g.text(Math.min(547,x),44,'z = '+(.5+.5*v).toFixed(3),24,'#6746ce')
 },readout:v=>'0.5 + (0.5 × '+v+') = '+(.5+.5*v).toFixed(3),note:'One coordinate of the reparameterization trick in §2.4. The center and spread both happen to be 0.5.'},
 after:'Hold the draw still. Shifting the center a little moves the sample by exactly that much. This gives the optimizer a path to trace a drawing error back through the sample to the encoder.',
 aside:{title:'How this scales to many drawings',ref:'Algorithm 1',formula:'z = μ + σ ⊙ ε',body:'Each input gets its own centers μ and spreads σ from a shared encoder. Draw independent standard normal values ε and multiply coordinate by coordinate. A small batch of examples and random draws gives a practical estimate of the gradient. The paper used one draw per example in batches of 100.'}},
 {heading:'Visit the authors’ map',text:'Kingma and Welling learned a two-dimensional map of handwritten digits from MNIST. Start near the top. Notice the round zeros on the right. Follow a column downward. The shape changes even though no one gave the two axes names.',
 figure:{h:360,label:'Row',min:1,max:20,step:1,value:2,alt:'Figure 4b from the paper, with a selected row and a magnified window showing five neighboring MNIST digits.',
 draw:(v,g)=>{
  return '<image href="../assets/vae-fig4.png" x="4" y="16" width="326" height="326"/>'+g.rect(6,16+(v-1)*16.3,322,16.3,'none',2,'#7050d8',2.5)+g.text(485,105,'Same row, closer',23,'#6746ce')+`<svg x="353" y="147" width="262" height="53" viewBox="1047 ${(v-1)*69.8} 349 69.8" overflow="hidden"><image href="../assets/vae-fig4.png" width="1396" height="1396"/></svg>`+g.text(485,248,'Last five columns',22)
 },note:'Figure 4b, Kingma & Welling. The authors spaced samples by probability, so the steps on this page do not represent equal distances in the underlying coordinates.'},
 after:'In Figure 2 their method reached a better training objective faster than the wake-sleep method in the experiments shown. That comparison measures an optimization goal. The digit map helps us see what the decoder learned, including some ambiguous shapes.'}
 ],check:{question:'Can you make a fresh digit if you have the trained decoder but no input picture?',answer:'Yes. Sample an address from the reference distribution and pass it to the decoder. The encoder is the part you need when starting from a particular drawing.'}
}
