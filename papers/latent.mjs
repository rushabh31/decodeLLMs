export default {
 id:'latent',year:2021,title:'High-Resolution Image Synthesis with Latent Diffusion Models',authors:'Robin Rombach et al.',source:'https://arxiv.org/abs/2112.10752',
 intro:'Suppose you want to draw a mountain at sunset. Would you repaint every blade of grass each time you adjust the horizon? Latent diffusion makes its repeated changes on a smaller canvas.',
 sections:[
 {heading:'Keep the layout. Spend less on pixels.',text:'A diffusion model builds an image by making many small corrections to noise. Large pictures make each correction expensive. The authors moved that repeated work into a compact numerical description called a **latent representation**.',
 figure:{alt:'A mountain landscape passes through an encoder to a compact grid, then a decoder reconstructs the landscape.',h:211,
 draw:(v,g)=>{
  const view=x=>g.rect(x,17,173,137,'#ffe2b6',9)+g.circle(x+119,61,27,'#ff8147')+g.path(`M${x} 121 l53 -70 36 49 22 -28 62 65 v17 h-173Z`,'none',0,'#8482d0')+g.path(`M${x} 143q44 -48 110 -20l63 -15v46h-173Z`,'none',0,'#384b80')+g.path(`M${x+33} 77l20 -26 20 27 -21 -9Z`,'none',0,'white')
  let s=view(8)+view(459)+g.flow(193,88,250,88)+g.flow(390,88,446,88)
  for(let i=0;i<25;i++)s+=g.rect(265+22*(i%5),35+22*Math.floor(i/5),19,19,['#ffc18b','#9481dd','#644dc3','#4ea89d'][(i*i+Math.floor(i/5))%4],3)
  return s+g.text(95,193,'Picture')+g.text(320,193,'Latent grid')+g.text(545,193,'Reconstruction')
 },note:'The two ends of Figure 3. Grid colors stand for learned numbers. This is a diagram, not a model output.'},
 after:'First train an encoder to compress a picture and a decoder to reconstruct it. This pair learns which details it can afford to lose. Then keep the pair fixed while training the diffusion model.'},
 {heading:'How much smaller?',text:'A picture 256 pixels across and 256 down has 65,536 positions. Shrink each edge by a factor of four and the grid fits into 64 by 64. That is only 4,096 positions.',
 figure:{label:'Compression level',min:0,max:5,step:1,value:2,h:245,alt:'A 256 by 256 grid and its compressed counterpart are shown side by side, with both edges scaled by the chosen factor.',
 draw:(v,g)=>{
  const f=2**v,grid=(x,r)=>{
   let s=g.rect(x-r/2,99-r/2,r,r,'#8062d1',0)
   for(let i=1;i<32/f;i++)if(i<32)s+=g.line(x-r/2+i*6,99-r/2,x-r/2+i*6,99+r/2,'white',.75)+g.line(x-r/2,99-r/2+i*6,x+r/2,99-r/2+i*6,'white',.75)
   return s
  }
  let s=g.rect(49,3,192,192,'#3d9f9a',0)
  for(let i=1;i<32;i++)s+=g.line(49+i*6,3,49+i*6,195,'white',.75)+g.line(49,3+i*6,241,3+i*6,'white',.75)
  return s+g.flow(265,99,375,99)+g.text(320,72,'÷ '+f)+grid(491,192/f)+g.text(145,231,'256 × 256')+g.text(492,231,256/f+' × '+256/f)
 },readout:v=>((256/2**v)**2).toLocaleString('en-US')+' spatial positions. Each side is divided by '+(2**v)+'.',note:'Each visible grid square represents 8 × 8 positions. Each latent position stores multiple numbers, so the area ratio alone cannot predict speed.'},
 after:'Compress too far and the decoder might lose the ridge line. Compress too little and the model spends most of its time handling tiny details. The best balance depends on the pictures and task.'},
 {heading:'Make the corrections in the middle',text:'During practice, encode a real picture, add noise to its latent grid, then train a network to predict the added noise. To draw something new, start with a grid of fresh random values. Take small steps toward a plausible grid, then decode once.',
 figure:{alt:'Three schematic grids progress from noise to a pattern as the step count rises. A prompt supplies context to the middle grid.',label:'Denoising progress',min:0,max:100,step:5,value:65,h:304,
 draw:(v,g)=>{
  let s=g.tag(320,33,'“mountain at sunset”','#ffe4bd','#993600',280)+g.flow(320,67,320,98)
  for(let k=0;k<3;k++){
   const progress=[0,v/100,1][k],x=33+215*k
   for(let i=0;i<49;i++){
    const u=i%7,y=Math.floor(i/7),r=(i*73+31)%97/97
    const c=(y>5-Math.max(0,4-Math.abs(2-u))||y>6-Math.max(0,3-Math.abs(5-u)))?'#4c4687':y<2?'#ffb978':'#f38375'
    s+=g.rect(x+u*21,110+y*21,19,19,r<progress?c:['#c5b8fc','#7f6bbc','#9eb7ef','#7460ad'][i*17%4],3)
   }
  }
  return s+g.flow(189,180,238,180)+g.flow(403,180,451,180)+g.text(106,288,'Noise')+g.text(320,288,'Refine')+g.text(536,288,'Decode next')
 },note:'A sketch of repeated changes. Real latent channels need not resemble a landscape. The progress percentage is illustrative.'},
 after:'How do the words help? At several stages, locations in the image network compare their current features with words in the prompt. One region might draw more information from “sunset” while another uses “mountain.” This is **cross-attention**.',
 aside:{title:'How do pixels and words communicate?',ref:'Section 3.3',formula:'Attention(Q, K, V) = softmax(QKᵀ / √d) V',body:'The image features supply queries Q. The prompt supplies keys K for comparison and values V to carry information. Each dot product measures a match. Dividing by the square root of the key dimension stabilizes the scores. Softmax turns each row into weights that sum to one. The weighted values feed back into the image network.'}},
 {heading:'Does it save time in practice?',text:'Try filling a missing patch of a photograph. This task is called **inpainting**. The researchers compared models of the same parameter count on the Places dataset.',
 figure:{h:214,alt:'A pixel diffusion system samples 0.26 images per second and the latent model samples 0.97 at resolution 256.',
 draw:(v,g)=>[[.26,'Pixels','#9584df'],[.97,'Latent grid','#12877d']].map(([r,n,c],i)=>g.text(18,52+i*81,n,24,'#202238',600,'start')+g.rect(170,24+i*81,350*r,40,c,8)+g.text(190+350*r,52+i*81,r,25,c,600,'start')).join('')+g.text(320,202,'Images per second · 256 × 256',22)},
 after:'In Table 6 the factor-four latent model with KL regularization and attention in the autoencoder produced 0.97 images per second, compared with 0.26 in pixel space. That is about 3.7 times as many in this particular setup. A sixteenfold drop in grid positions did not translate to a sixteenfold speedup.'}
 ],check:{question:'For a 512 × 512 image and an eightfold reduction on each edge, how large is the denoising grid?',answer:'64 × 64. The diffusion network still has to model the scene, and the decoder must produce the full 512 × 512 result. The repeated steps happen on a grid with one sixty-fourth as many spatial positions.'}
}
