export default {
 id:'vae',title:'Auto-Encoding Variational Bayes',authors:'Diederik P. Kingma and Max Welling',source:'https://arxiv.org/abs/1312.6114v11',year:2013,
 intro:"What happens if a short numerical description sits between two handwritten zeros? Learn why the authors train a program to draw from a neighborhood around a description instead of only one point.",
 takeaway:"The encoder makes a range of short descriptions for an image. The decoder learns to draw from those nearby descriptions and can later draw from a new one sampled on its own.",
 sections:[
 {heading:"What does the narrow middle carry?",text:"Give an image of a zero to a program called an **encoder**. It writes a small row of numbers summarizing the image. A **decoder** uses that row to try to recreate the original. Our toy uses the first number for width and the second for tilt. Move the width and compare the new drawing with the original stroke. That difference can help train both programs. A system trained to summarize its own input and draw it back is an **autoencoder**.\nIn the authors’ design, one drawing can have a range of possible descriptions, giving the decoder practice at nearby points.",
 figure:{h:226,label:'Width of the original zero',min:1,max:5,step:1,value:3,
 alt:'The original zero grows wider, its toy two-coordinate code changes, and the decoded zero changes width.',
 note:"Hand-designed encoder and decoder. The first toy coordinate tracks width, with fixed tilt and a small reconstruction error.",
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
 after:"The coordinates are called **latent variables** because the training images don’t come with those hidden quantities labeled."},
 {heading:"Why give each digit a cloud?",text:"At each entry of the description, the encoder gives a center and a measure of spread called a **standard deviation**. Instead of sending just the center, pick a random point from this range and let the decoder try to reproduce the same digit. A second draw can land farther from the center.\nHold the random draw fixed in the diagram and widen the range. It lands farther from the center, so the decoder has to work with a larger variety of descriptions.",
 figure:{label:'Spread',min:0.2,max:1.4,step:0.1,value:0.6,alt:'A cloud of sampled addresses grows wider around its center. A highlighted address selects a slightly different oval.',h:236,
 draw:(v,g)=>{
  let s=g.rect(12,10,322,178,'#f6f4ff')
  for(let i=0;i<145;i++){
   const a=i*2.4,r=Math.sqrt(-2*Math.log((i+1)/146))*21*v
   s+=g.circle(171+1.4*r*Math.cos(a),99+r*Math.sin(a),3.6,'#a491e7')
  }
  return s+g.circle(171,99,5,'#382079')+g.circle(171+v*42,99-v*29,10,'#ee7847','white',3)+g.flow(342,99,444,99)+g.rect(455,10,170,178,'#fff1db')+`<ellipse cx="540" cy="99" rx="${32+v*13}" ry="60" stroke="#c34e0e" stroke-width="11" fill="none" transform="rotate(${v*14} 540 99)"/>`+g.text(173,224,'Possible addresses')+g.text(540,224,'One reading')
 },readout:v=>v<.6?'Smaller spread keeps this draw closer to the center.':v===.6?'The orange point is the address sent to the decoder.':'The same random draw now gives a wider, more tilted zero.',note:"Widen the range of possible widths and tilts. The dot keeps the same place relative to the cloud’s center and spread."},
 after:"Clouds that overlap too much can send similar addresses for distinct digits. Clouds that stay tiny and scattered can leave many plausible generation addresses poorly trained."},
 {heading:"Where can a derivative cross the random choice?",text:"First draw a random number ε from a bell-shaped curve centered at zero with spread one, then set the address to μ + σ ε. At μ = 0.5, σ = 0.5 and ε = 1, our toy address is 1. At ε = 0 it is 0.5 regardless of spread. For a negative ε, widening the cloud moves the sampled point left.\nThis rearrangement, called **reparameterization**, keeps the random draw separate from the learned center and spread. It lets us keep that draw fixed when we ask how those learned numbers should change. Holding ε fixed during the derivative leaves ordinary slopes into the center and spread.",
 figure:{alt:'Number line showing the center and a sampled point whose displacement is spread times a random draw.',h:200,label:'Random draw',min:-2,max:2,step:.25,value:1,
 draw:(v,g)=>{
 const x=382+100*v
 return g.line(50,108,590,108)+Array.from({length:6},(_,i)=>g.line(82+i*100,102,82+i*100,114)+g.text(82+i*100,145,(i-2)*.5,20)).join('')+g.line(382,77,382,118,'#00796e',4)+g.text(382,187,'Center = 0.5',23,'#00796e')+g.line(382,77,x,77,'#6746ce',4)+g.circle(x,77,10,'#6746ce')+g.text(Math.min(547,x),44,'z = '+(.5+.5*v).toFixed(3),24,'#6746ce')
 },readout:v=>'0.5 + (0.5 × '+v+') = '+(.5+.5*v).toFixed(3),note:"One invented coordinate for §2.4. Center and standard deviation are both 0.5."},
 after:"Increase μ by 0.1 and the sample always rises by 0.1. Increase σ by 0.1 and it moves by 0.1 ε, which can have either sign. Training learns from many draws.",
 aside:{title:'How this scales to many drawings',ref:'Algorithm 1',formula:'z = μ + σ ⊙ ε',body:"An encoder predicts μ and σ for each example. Multiply independent ε values by the corresponding spreads and add the centers. The paper uses one draw per training example in batches of 100."}},
 {heading:"How does one ink pixel teach the decoder?",text:"The decoded address predicts an 80% chance of ink at a point on the zero. The pixel is indeed dark, so the pressure on that prediction is −ln(0.8) ≈ 0.22 nats. Drop the predicted ink chance to 20% and the cost becomes −ln(0.2) ≈ 1.61. If the observed pixel were white, the target probability would be one minus the ink prediction.\nAdd up the costs across the image. This evaluates how well one sampled coordinate row preserves the information needed to complete the original digit.",
 figure:{h:210,alt:'An example address of one gives an 80 percent probability of ink. The observed pixel is dark. A more confident correct prediction has a smaller cost.',label:'Chance of ink (%)',min:5,max:95,step:5,value:80,
 draw:(v,g)=>g.tag(77,90,'z = 1','#eee8ff','#4935a0',126)+g.flow(152,90,211,90)+g.text(315,35,'Decoder')+g.rect(225,62,180,58,'#eeeef4',5)+g.rect(225,62,1.8*v,58,'#302865',4)+g.text(315,161,v+'% ink')+g.arrow(420,90,481,90)+g.rect(516,56,68,68,'#302865',6)+g.text(550,161,'Observed')+g.text(320,202,'Cost = '+(-Math.log(v/100)).toFixed(3),22,'#6141c8'),
 readout:v=>'Ink was present. The decoder gave it a '+v+'% chance.',note:"Invented binary-pixel decoder. Vary the probability while the sampled address and ink target remain fixed."},
 after:"A small change to the sampled numbers can help the decoder draw a better zero. Follow that change backward to see how the encoder could move the cloud’s center or change its spread."},
 {heading:"How can generation find a useful address?",text:"Set a **prior** before training, typically a standard normal across latent coordinates. Add a cost when an input’s range of possible codes differs from that starting pattern. The paper uses KL, a measure of how different two probability patterns are, to calculate the cost. For our one-coordinate cloud with μ = σ = 0.5, the cost is about 0.443 nats. Push the center further from zero without changing the spread and see the KL increase. A very narrow cloud also pays a price because its width differs from the prior’s.\nReconstruction rewards retaining details about an individual digit. The KL term makes it costly to rely on addresses that a fresh prior draw seldom visits.",
 figure:{h:258,label:'Encoder center × 10',min:0,max:20,step:1,value:5,
 alt:'The encoder’s narrow Gaussian moves relative to the fixed standard normal prior, changing their KL divergence.',
 note:"Toy encoder mean. The spread stays at 0.5 and the prior at mean zero and standard deviation one.",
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
 after:"If every input produces the same prior distribution, the address reveals nothing about which drawing the encoder saw. Good reconstruction generally needs some input dependence.",
 aside:{title:'Put the two costs together',ref:'Eq. 3 and Appendix B',formula:'cost = expected reconstruction cost + KL',body:"For a one-dimensional Gaussian, the KL cost to standard normal is ½(μ² + σ² − 1 − ln σ²). At 0.5 for both parameters that gives about 0.443. Adding the dark-pixel reconstruction cost 0.223 gives about 0.666 for this invented single draw and pixel. The actual objective averages reconstruction over latent draws and sums over features."}},
 {heading:"What happens when nobody supplies a digit?",text:"Draw a fresh address directly from the prior and ask the trained decoder to draw a digit. This route skips the encoder. In Figure 4b the authors inspect nearby addresses on a two-dimensional MNIST map. Related shapes often sit nearby, with some ambiguous transitions. Slide our hand-designed decoder from zero toward eight to see one such transition assembled step by step.\nFigure 2 separately compares the training objectives and shows faster improvement with this variational approach than wake-sleep in the tested runs. That measured result addresses optimization. The latent map reveals what the resulting trained decoder can draw at specified addresses.",
 figure:{h:300,label:'Address between zero and eight',min:0,max:10,step:1,value:2,
 alt:'A point advances on an original latent-map sketch, and a continuous hand-drawn stroke develops a waist between an oval and a figure eight.',
 note:"Original hand-drawn digit traversal inspired by Figure 4b. The paper’s displays use probability-spaced addresses in a learned latent space.",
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
 after:"This slider follows one path through the map. When drawing a new digit the program can pick a point anywhere in the range it learned to use."}
 ],check:{question:"Suppose zero and eight are encoded to exactly the same distribution. Would shrinking this shared cloud make their reconstructions distinguishable?",answer:"It would make their addresses less variable, but the two inputs would still send identical distributions to the decoder. No address would carry extra evidence about which digit was selected. To distinguish them, the encoder would need distinct conditional distributions with enough separation for the decoder to use."}
}
