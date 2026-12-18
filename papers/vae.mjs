export default {
 id:'vae',title:'Auto-Encoding Variational Bayes',authors:'Diederik P. Kingma and Max Welling',source:'https://arxiv.org/abs/1312.6114v11',year:2013,
 intro:'Imagine a map where every address opens a different handwritten digit. Can we build that map from a stack of drawings, then visit places nobody marked?',
 takeaway:'A VAE learns to redraw an example from nearby addresses. It also gives us a known distribution of addresses to try when we have no example.',
 sections:[
 {heading:'Send a drawing through a tiny opening',text:'Try drawing a zero. You could tell a friend the color of every pixel, or say “a little wider, leaning right.” An **encoder** turns the drawing into a few numbers. A **decoder** gets only those numbers and tries to draw the original again. Training these two functions together gives us an **autoencoder**.\nImagine the middle point stores two numbers. These hidden coordinates are called **latent variables**. Look at the last zero. Its stroke is a little wider. That difference gives the pair something to improve.\nThe middle representation has a limited number of coordinates, so the reconstruction encourages it to keep information that helps draw the whole digit again. Look at which parts of the zero survive when you change its width.',
 figure:{h:226,label:'Width of the original zero',min:1,max:5,step:1,value:3,
 alt:'The original zero grows wider, its toy two-coordinate code changes, and the decoded zero changes width.',
 note:'Original hand-built encoder and decoder. Width is encoded as the first coordinate, tilt stays fixed, and the reconstruction adds a small width error.',
 draw(v,g){
  const {text,rect,flow}=g,t=v-3;
  const zero=(x,r,c,fill)=>rect(x,30,127,129,fill,11)+
   '<ellipse cx="'+(x+64)+'" cy="94" rx="'+r+'" ry="45" fill="none" stroke="'+c+'" stroke-width="9" transform="rotate(13 '+(x+64)+' 94)"/>';
  return zero(18,14+5*v,'#235cb4','#edf4fb')+flow(154,96,222,96)+rect(232,55,176,76,'#e6ddff',10)+
   text(319,108,'['+t+', 1]',27,'#6141c8')+flow(419,96,485,96)+zero(495,18+5*v,'#00796e','#edf8f3')+
   text(81,201,'Original',23,'#235cb4')+text(320,201,'Width and tilt',22,'#6141c8')+text(557,201,'Redrawn',23,'#00796e');
 },
 readout(v){return 'The toy encoder outputs ['+(v-3)+', 1]. The reconstructed zero grows with the first coordinate, and stays slightly wider than the source.';}
},
 after:'A plain encoder might put one drawing here and another far away. Ask the decoder to draw something in between and it may have no idea what belongs there.'},
 {heading:'Give each drawing a neighborhood',text:'A variational autoencoder, or VAE, describes an input with a **distribution**. Think of a dot surrounded by a cloud. For each coordinate the encoder now supplies two numbers. The **center** tells us where to look. The **spread** sets how far a typical draw might land from the center.\nWe pick an address at random from that cloud and give it to the decoder. On the next pass, the same zero can send a slightly different address. The decoder has to redraw the zero from all these nearby examples.\nThe encoder’s distribution answers a question about one supplied drawing. It represents a cloud of useful addresses. The shape and size of that set can change when a different digit comes in.',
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
 {heading:'How do you learn through a random draw?',text:'The clever part is where the randomness goes. Draw a random number from a bell curve centered on zero, with a spread of one. Multiply it by the spread for our digit and add the center.\nTake a center of 0.5 and a spread of 0.5. A random draw of 1 gives 0.5 + 0.5 × 1 = **1**. What draw would put us back at the center?\nWith the same fixed noise draw, increasing the spread makes a positive draw move farther right and a negative draw move farther left. For zero noise, changing the spread does not move the chosen point at all. This separates the role of shift from the role of stretch in the gradient.',
 figure:{alt:'Number line showing the center and a sampled point whose displacement is spread times a random draw.',h:200,label:'Random draw',min:-2,max:2,step:.25,value:1,
 draw:(v,g)=>{
 const x=382+100*v
 return g.line(50,108,590,108)+Array.from({length:6},(_,i)=>g.line(82+i*100,102,82+i*100,114)+g.text(82+i*100,145,(i-2)*.5,20)).join('')+g.line(382,77,382,118,'#00796e',4)+g.text(382,187,'Center = 0.5',23,'#00796e')+g.line(382,77,x,77,'#6746ce',4)+g.circle(x,77,10,'#6746ce')+g.text(Math.min(547,x),44,'z = '+(.5+.5*v).toFixed(3),24,'#6746ce')
 },readout:v=>'0.5 + (0.5 × '+v+') = '+(.5+.5*v).toFixed(3),note:'One coordinate of the reparameterization trick in §2.4. The center and spread both happen to be 0.5.'},
 after:'A draw of zero lands at 0.5. Now hold any draw still. Raising the center by 0.1 moves the address by exactly 0.1. This lets the training algorithm trace a drawing error back to the center, even though we used randomness. Moving the random part outside the learned calculation is called **reparameterization**.',
 aside:{title:'How this scales to many drawings',ref:'Algorithm 1',formula:'z = μ + σ ⊙ ε',body:'Each input gets its own centers μ and spreads σ from a shared encoder. Draw independent standard normal values ε and multiply coordinate by coordinate. A small batch of examples and random draws gives a practical estimate of the gradient. The paper used one draw per example in batches of 100.'}},
 {heading:'Score a single speck of ink',text:'Take our address of 1. Suppose one pixel belongs to the dark outline. The decoder gives that pixel an 80% chance of being dark. A prediction of 95% would fit this particular pixel better. At a white pixel, the same 95% would be a costly mistake.\nFor an ink pixel, compare an 80 percent prediction with a 20 percent one. Penalizing the negative log probability of what actually occurred gives about 0.22 versus 1.61. This lets confident mistakes on a stroke contribute more to the total cost than uncertain ones elsewhere.',
 figure:{h:210,alt:'An example address of one gives an 80 percent probability of ink. The observed pixel is dark. A more confident correct prediction has a smaller cost.',label:'Chance of ink (%)',min:5,max:95,step:5,value:80,
 draw:(v,g)=>g.tag(77,90,'z = 1','#eee8ff','#4935a0',126)+g.flow(152,90,211,90)+g.text(315,35,'Decoder')+g.rect(225,62,180,58,'#eeeef4',5)+g.rect(225,62,1.8*v,58,'#302865',4)+g.text(315,161,v+'% ink')+g.arrow(420,90,481,90)+g.rect(516,56,68,68,'#302865',6)+g.text(550,161,'Observed')+g.text(320,202,'Cost = '+(-Math.log(v/100)).toFixed(3),22,'#6141c8'),
 readout:v=>'Ink was present. The decoder gave it a '+v+'% chance.',note:'A toy black-and-white decoder. The slider changes the prediction for this pixel while the address and target stay fixed.'},
 after:'We add up the costs for the pixels in the drawing. A decoder that exactly copied each training digit might score well here. We also want to draw something new. Where should we look for a fresh address?'},
 {heading:'Make it possible to start without a drawing',text:'Choose a reference cloud in advance, usually a bell curve with center 0 and spread 1 in each direction. This is the **prior**. We charge the encoder a second cost when its cloud differs from this one. The cost is called KL divergence. It accounts for spread as well as location.\nThe map pays a cost if the encoder sends one digit to a very far address that the prior rarely draws. It also pays for squeezing every digit into an extremely narrow cloud. A useful compromise preserves identifying details in regions that a fresh prior draw can plausibly reach.',
 figure:{h:258,label:'Encoder center × 10',min:0,max:20,step:1,value:5,
 alt:'The encoder’s narrow Gaussian moves relative to the fixed standard normal prior, changing their KL divergence.',
 note:'One toy coordinate. Encoder spread stays 0.5, prior is standard normal, and the readout uses the closed-form Gaussian KL in nats.',
 draw(v,g){
  const {text,line,path,circle}=g,m=v/10,x=z=>320+99*z,y=(z,u,d)=>177-(62/d)*Math.exp(-.5*((z-u)/d)**2);
  let out=text(137,30,'Prior',23,'#00796e')+text(486,30,'For this zero',23,'#6141c8')+line(29,177,610,177,'#d0c8de',2);
  for(const [u,d,c] of [[0,1,'#00796e'],[m,.5,'#6141c8']]){
   let p='';
   for(let i=0;i<=280;i++){const z=-2.8+i/50;p+=(i?'L':'M')+x(z)+' '+y(z,u,d);}
   out+=path(p,c,3)+circle(x(u),177,6,c);
  }
  return out+text(320,225,'KL = '+(.5*(m*m+.25-1-Math.log(.25))).toFixed(3)+' nats',24,'#6141c8');
 },
 readout(v){const m=v/10,kl=.5*(m*m+.25-1-Math.log(.25));return 'Center '+m.toFixed(1)+', spread 0.5, KL '+kl.toFixed(3)+' nats. '+(v===0?'The centers match, but the spreads differ.':'Moving away from the prior center adds a penalty.');}
},
 after:'The two costs pull in different directions. Good reconstruction rewards keeping useful information about the digit. Matching the prior rewards using addresses we will actually try. If every input had exactly the same cloud, its address could tell us nothing about which digit to draw.',
 aside:{title:'Put the two costs together',ref:'Eq. 3 and Appendix B',formula:'cost = expected reconstruction cost + KL',body:'For the single dark pixel above, the cost at 80% is −ln(0.8) ≈ 0.223. For one Gaussian coordinate with center 0.5 and spread 0.5, the KL cost is (0.5² + 0.5² − 1 − ln 0.5²) / 2 ≈ 0.443. In a one-pixel, one-coordinate toy model, this draw gives a cost estimate of 0.666. We usually sum across all pixels and coordinates. Averaging over random draws estimates the negative of the lower bound the authors maximize.'}},
 {heading:'Try an address in the digit map',text:'For a fresh digit, skip the encoder. Draw an address from the prior and send it directly to the trained decoder.\nKingma and Welling learned a two-dimensional map of handwritten digits from MNIST. In their Figure 4b, nearby addresses often produce related shapes even though no one gave the axes names. Slide through our simpler map to see how a decoder can change a stroke as its address moves.\nWatch both the thin part of the outline and the emerging middle stroke as the address moves. Smoothly blending a particular pair of addresses is an illustration of local structure. A sample from the whole prior can also hit points far from that one route.',
 figure:{h:300,label:'Address between zero and eight',min:0,max:10,step:1,value:2,
 alt:'A point advances on an original latent-map sketch, and a continuous hand-drawn stroke develops a waist between an oval and a figure eight.',
 note:'Original explanatory redrawing inspired by Figure 4b. All strokes are generated by a hand-set formula. The authors’ learned map contains more varied digit shapes and uses probability-spaced sample addresses.',
 draw(v,g){
  const {text,rect,line,path,circle,flow}=g,p=v/10;
  let out=text(178,32,'A route through latent space',23)+text(498,32,'Toy decoder output',23)+rect(43,54,269,165,'#eef7f5',11)+
    line(76,192,276,192,'#abc3bf',2)+line(76,192,76,78,'#abc3bf',2)+line(102,166,266,104,'#6141c8',3)+
    circle(102,166,7,'#00796e')+circle(266,104,7,'#00796e')+circle(102+164*p,166-62*p,10,'#6141c8','#fff',2)+
    flow(325,137,369,137)+rect(386,54,226,165,'#f0e9fa',12);
  let curve='';
  for(let i=0;i<=96;i++){
   const a=2*Math.PI*i/96,z=Math.sin(a)*40*(1-p)+Math.sin(2*a)*39*p;
   curve+=(i?'L':'M')+(500+z+11*Math.cos(a))+' '+(136-56*Math.cos(a));
  }
  return out+path(curve,'#6141c8',9)+text(102,251,'Zero end',21,'#00796e')+text(260,251,'Eight end',21,'#00796e')+
    text(497,258,p===0?'Oval':p===1?'Crossed stroke':'Changing waist',22,'#6141c8');
 },
 readout(v){return 'The selected cartoon address is '+10*v+'% along the route. '+(v===0?'It decodes to an oval.':v===10?'It decodes to a figure eight.':'The toy stroke changes continuously as the point moves.');}
},
 after:'In Figure 2 their method reached a better training objective faster than the wake-sleep method in the experiments shown. That comparison measures an optimization goal. Inspect the original Figure 4b for learned digit samples, including some ambiguous shapes. The map above uses a hand-drawn rule to isolate the idea of moving between nearby addresses.'}
 ],check:{question:'What if the encoder always returns the prior, for a zero and for an eight? Could the decoder reliably redraw the one you showed it?',answer:'No. Both digits send addresses from the same distribution. A decoder might still produce a plausible digit, but the address gives it no evidence about which digit went in.\nThe decoder’s input has the same statistical distribution for both cases, so any rule it applies to the address sees identical evidence. It could default to whichever digit was more frequent, or assign probability to both. To know what you showed it, it would need the encoder to preserve some difference in the two sets of addresses.'}
}
