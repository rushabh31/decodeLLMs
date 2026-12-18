export default {
 id:'vae',title:'Auto-Encoding Variational Bayes',authors:'Diederik P. Kingma and Max Welling',source:'https://arxiv.org/abs/1312.6114v11',year:2013,
 intro:'Imagine a map where every address opens a different handwritten digit. Can we build that map from a stack of drawings, then visit places nobody marked?',
 takeaway:'A VAE learns to redraw an example from nearby addresses. It also gives us a known distribution of addresses to try when we have no example.',
 sections:[
 {heading:'Send a drawing through a tiny opening',text:'Try drawing a zero. You could tell a friend the color of every pixel, or say “a little wider, leaning right.” An **encoder** turns the drawing into a few numbers. A **decoder** gets only those numbers and tries to draw the original again. Training these two functions together gives us an **autoencoder**.\nImagine the middle point stores two numbers. These hidden coordinates are called **latent variables**. Look at the last zero. Its stroke is a little wider. That difference gives the pair something to improve.',
 figure:{alt:'An oval stroke is encoded as two coordinates, then decoded as a second oval.',h:204,
 draw:(v,{text,rect,path,circle,flow})=>{
  const zero=(x,r)=>rect(x,22,125,128,'#f2effc')+`<ellipse cx="${x+62}" cy="87" rx="${r}" ry="44" fill="none" stroke="#6141c8" stroke-width="10" transform="rotate(14 ${x+62} 87)"/>`
  return zero(11,27)+flow(146,86,218,86)+rect(228,20,184,130,'#e1f8ee')+path('M260 46V125H387')+circle(348,63,9,'#00796e')+text(320,189,'Short description')+flow(423,86,494,86)+zero(505,30)+text(72,189,'Original')+text(567,189,'Redrawn')
 },note:'Two numbers are enough for our sketch. The model learns for itself what the coordinates mean.'},
 after:'A plain encoder might put one drawing here and another far away. Ask the decoder to draw something in between and it may have no idea what belongs there.'},
 {heading:'Give each drawing a neighborhood',text:'A variational autoencoder, or VAE, describes an input with a **distribution**. Think of a dot surrounded by a cloud. For each coordinate the encoder now supplies two numbers. The **center** tells us where to look. The **spread** sets how far a typical draw might land from the center.\nWe pick an address at random from that cloud and give it to the decoder. On the next pass, the same zero can send a slightly different address. The decoder has to redraw the zero from all these nearby examples.',
 figure:{label:'Spread',min:0.2,max:1.4,step:0.1,value:0.6,alt:'A cloud of sampled addresses grows wider around its center. A highlighted address selects a slightly different oval.',h:236,
 draw:(v,g)=>{
  let s=g.rect(12,10,322,178,'#f6f4ff')
  for(let i=0;i<145;i++){
   const a=i*2.4,r=Math.sqrt(-2*Math.log((i+1)/146))*21*v
   s+=g.circle(171+1.4*r*Math.cos(a),99+r*Math.sin(a),3.6,'#a491e7')
  }
  return s+g.circle(171,99,5,'#382079')+g.circle(171+v*42,99-v*29,10,'#ee7847','white',3)+g.flow(342,99,444,99)+g.rect(455,10,170,178,'#fff1db')+`<ellipse cx="540" cy="99" rx="${32+v*13}" ry="60" stroke="#c34e0e" stroke-width="11" fill="none" transform="rotate(${v*14} 540 99)"/>`+g.text(173,224,'Possible addresses')+g.text(540,224,'One reading')
 },readout:v=>v<.6?'Smaller spread keeps this draw closer to the center.':v===.6?'The orange point is the address sent to the decoder.':'The same random draw now gives a wider, more tilted zero.',note:'A toy decoder maps a sampled address to width and tilt. Here we keep the random draw fixed as you change the spread.'},
 after:'Why keep the cloud small? If it overlaps a cloud of eights too much, the decoder can get the same address for both digits. It may return a blurry compromise. Yet tiny clouds scattered far apart would still leave holes in the map.'},
 {heading:'How do you learn through a random draw?',text:'The clever part is where the randomness goes. Draw a random number from a bell curve centered on zero, with a spread of one. Multiply it by the spread for our digit and add the center.\nTake a center of 0.5 and a spread of 0.5. A random draw of 1 gives 0.5 + 0.5 × 1 = **1**. What draw would put us back at the center?',
 figure:{alt:'Number line showing the center and a sampled point whose displacement is spread times a random draw.',h:200,label:'Random draw',min:-2,max:2,step:.25,value:1,
 draw:(v,g)=>{
 const x=382+100*v
 return g.line(50,108,590,108)+Array.from({length:6},(_,i)=>g.line(82+i*100,102,82+i*100,114)+g.text(82+i*100,145,(i-2)*.5,20)).join('')+g.line(382,77,382,118,'#00796e',4)+g.text(382,187,'Center = 0.5',23,'#00796e')+g.line(382,77,x,77,'#6746ce',4)+g.circle(x,77,10,'#6746ce')+g.text(Math.min(547,x),44,'z = '+(.5+.5*v).toFixed(3),24,'#6746ce')
 },readout:v=>'0.5 + (0.5 × '+v+') = '+(.5+.5*v).toFixed(3),note:'One coordinate of the reparameterization trick in §2.4. The center and spread both happen to be 0.5.'},
 after:'A draw of zero lands at 0.5. Now hold any draw still. Raising the center by 0.1 moves the address by exactly 0.1. This lets the training algorithm trace a drawing error back to the center, even though we used randomness. Moving the random part outside the learned calculation is called **reparameterization**.',
 aside:{title:'How this scales to many drawings',ref:'Algorithm 1',formula:'z = μ + σ ⊙ ε',body:'Each input gets its own centers μ and spreads σ from a shared encoder. Draw independent standard normal values ε and multiply coordinate by coordinate. A small batch of examples and random draws gives a practical estimate of the gradient. The paper used one draw per example in batches of 100.'}},
 {heading:'Score a single speck of ink',text:'Take our address of 1. Suppose one pixel belongs to the dark outline. The decoder gives that pixel an 80% chance of being dark. A prediction of 95% would fit this particular pixel better. At a white pixel, the same 95% would be a costly mistake.',
 figure:{h:210,alt:'An example address of one gives an 80 percent probability of ink. The observed pixel is dark. A more confident correct prediction has a smaller cost.',label:'Chance of ink (%)',min:5,max:95,step:5,value:80,
 draw:(v,g)=>g.tag(77,90,'z = 1','#eee8ff','#4935a0',126)+g.flow(152,90,211,90)+g.text(315,35,'Decoder')+g.rect(225,62,180,58,'#eeeef4',5)+g.rect(225,62,1.8*v,58,'#302865',4)+g.text(315,161,v+'% ink')+g.arrow(420,90,481,90)+g.rect(516,56,68,68,'#302865',6)+g.text(550,161,'Observed')+g.text(320,202,'Cost = '+(-Math.log(v/100)).toFixed(3),22,'#6141c8'),
 readout:v=>'Ink was present. The decoder gave it a '+v+'% chance.',note:'A toy black-and-white decoder. The slider changes the prediction for this pixel while the address and target stay fixed.'},
 after:'We add up the costs for the pixels in the drawing. A decoder that exactly copied each training digit might score well here. We also want to draw something new. Where should we look for a fresh address?'},
 {heading:'Make it possible to start without a drawing',text:'Choose a reference cloud in advance, usually a bell curve with center 0 and spread 1 in each direction. This is the **prior**. We charge the encoder a second cost when its cloud differs from this one. The cost is called KL divergence. It accounts for spread as well as location.',
 figure:{h:220,alt:'A narrow purple cloud centered at 0.5 overlaps a wider green reference cloud centered at zero. The two curves have equal area.',
 draw:(v,g)=>{
 let s=g.line(29,180,611,180)
 for(const [m,d,c] of [[0,1,'#00796e'],[.5,.5,'#6141c8']]){
  const points=Array.from({length:281},(_,i)=>(40+2*i)+' '+(180-63/d*Math.exp(-.5*((i/50-2.8-m)/d)**2)))
  s+=g.path('M'+points.join('L'),c,4)
 }
 return s+g.text(135,39,'Prior',22,'#00796e')+g.text(504,39,'For this zero',22,'#6141c8')+g.text(320,212,'0',21)+g.text(370,212,'0.5',21)
 },note:'One coordinate. The taller curve is narrower, so its samples cluster more closely around its center.'},
 after:'The two costs pull in different directions. Good reconstruction rewards keeping useful information about the digit. Matching the prior rewards using addresses we will actually try. If every input had exactly the same cloud, its address could tell us nothing about which digit to draw.',
 aside:{title:'Put the two costs together',ref:'Eq. 3 and Appendix B',formula:'cost = expected reconstruction cost + KL',body:'For the single dark pixel above, the cost at 80% is −ln(0.8) ≈ 0.223. For one Gaussian coordinate with center 0.5 and spread 0.5, the KL cost is (0.5² + 0.5² − 1 − ln 0.5²) / 2 ≈ 0.443. In a one-pixel, one-coordinate toy model, this draw gives a cost estimate of 0.666. We usually sum across all pixels and coordinates. Averaging over random draws estimates the negative of the lower bound the authors maximize.'}},
 {heading:'Visit the authors’ map',text:'For a fresh digit, skip the encoder. Draw an address from the prior and send it directly to the trained decoder.\nKingma and Welling learned a two-dimensional map of handwritten digits from MNIST. Start near the top. Notice the round zeros on the right. Follow a column downward. The shape changes even though no one gave the two axes names.',
 figure:{h:360,label:'Row',min:1,max:20,step:1,value:2,alt:'Figure 4b from the paper, with a selected row and a magnified window showing five neighboring MNIST digits.',
 draw:(v,g)=>{
  return '<image href="../assets/vae-fig4.png" x="4" y="16" width="326" height="326"/>'+g.rect(6,16+(v-1)*16.3,322,16.3,'none',2,'#7050d8',2.5)+g.text(485,105,'Same row, closer',23,'#6746ce')+`<svg x="353" y="147" width="262" height="53" viewBox="1047 ${(v-1)*69.8} 349 69.8" overflow="hidden"><image href="../assets/vae-fig4.png" width="1396" height="1396"/></svg>`+g.text(485,248,'Last five columns',22)
 },readout:v=>'The inset magnifies the five rightmost samples in row '+v+' of 20.',note:'Figure 4b, Kingma & Welling. The authors spaced samples by probability, so the steps on this page do not represent equal distances in the underlying coordinates.'},
 after:'In Figure 2 their method reached a better training objective faster than the wake-sleep method in the experiments shown. That comparison measures an optimization goal. The digit map helps us see what the decoder learned, including some ambiguous shapes.'}
 ],check:{question:'What if the encoder always returns the prior, for a zero and for an eight? Could the decoder reliably redraw the one you showed it?',answer:'No. Both digits send addresses from the same distribution. A decoder might still produce a plausible digit, but the address gives it no evidence about which digit went in.'}
}
