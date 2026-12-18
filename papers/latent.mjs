export default {
 id:'latent',year:2021,title:'High-Resolution Image Synthesis with Latent Diffusion Models',authors:'Robin Rombach et al.',source:'https://arxiv.org/abs/2112.10752v2',
 intro:'Suppose you want to draw a mountain at sunset. Would you repaint every blade of grass each time you adjust the horizon? Latent diffusion makes its repeated changes on a smaller canvas.',
 takeaway:'The denoiser works repeatedly on a compact grid. A decoder turns the final grid into a full-sized picture in one pass.',
 sections:[
 {heading:'Keep the layout. Spend less on pixels.',text:'Imagine the finished photo as a grid of colored dots, or pixels. A diffusion model starts with random values and makes a series of small corrections to build a picture. Large pictures make each correction expensive. The authors moved that repeated work into a compact numerical description called a **latent representation**.',
 figure:{alt:'A mountain landscape passes through an encoder to a compact grid, then a decoder reconstructs the landscape.',h:211,
 draw:(v,g)=>{
  const view=x=>g.rect(x,17,173,137,'#ffe2b6',9)+g.circle(x+119,61,27,'#ff8147')+g.path(`M${x} 121 l53 -70 36 49 22 -28 62 65 v17 h-173Z`,'none',0,'#8482d0')+g.path(`M${x} 143q44 -48 110 -20l63 -15v46h-173Z`,'none',0,'#384b80')+g.path(`M${x+33} 77l20 -26 20 27 -21 -9Z`,'none',0,'white')
  let s=view(8)+view(459)+g.flow(193,88,250,88)+g.flow(390,88,446,88)
  for(let i=0;i<25;i++)s+=g.rect(265+22*(i%5),35+22*Math.floor(i/5),19,19,['#ffc18b','#9481dd','#644dc3','#4ea89d'][(i*i+Math.floor(i/5))%4],3)
  return s+g.text(95,193,'Picture')+g.text(320,193,'Latent grid')+g.text(545,193,'Reconstruction')
 },note:'The two ends of Figure 3. Grid colors stand for learned numbers. This is a diagram, not a model output.'},
 after:'The **encoder** on the left packs the picture into a small grid. Each cell contains several numbers that can describe nearby edges, textures or parts of objects. A **decoder** on the right uses these numbers to redraw the scene.\nTrain this pair first, rewarding reconstructions that preserve what people see. The peaks should stay put, although individual blades of grass may differ. Then freeze both functions while teaching a second model to make grids of its own.'},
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
 {heading:'Teach the model one correction',text:'Encode our sunset photo and pick a noise level. We know exactly which random numbers we add, so we can check the model’s predictions. Let’s follow one number in one cell.\nSuppose the clean value is 0.5. At this level we keep 0.8 times the signal and mix in 0.6 times a random draw of 1. The noisy value is 0.8 × 0.5 + 0.6 × 1 = **1.0**. What clean value would we infer if the model guessed the noise was only 0.8?',
 figure:{h:229,label:'Noise guess',value:.8,min:.4,max:1.6,step:.1,alt:'One noisy value is 1. Subtract the predicted noise contribution, then divide by the signal strength to estimate the original 0.5.',
 draw:(v,g)=>{
 const residual=1-.6*v,est=residual/.8
 return g.tag(73,70,'1.00','#ddeeff','#235cb4',115)+g.flow(140,70,249,70)+g.text(196,28,'− '+(.6*v).toFixed(2),23)+g.tag(320,70,residual.toFixed(2),'#eee8ff','#6141c8',112)+g.flow(388,70,497,70)+g.text(442,28,'÷ 0.8',23)+g.tag(567,70,est.toFixed(3),'#d6f5ee','#00796e',115)+g.text(73,133,'Noisy')+g.text(320,133,'Remainder')+g.text(567,133,'Estimate')+g.line(100,189,540,189)+g.line(320,172,320,201,'#00796e',4)+g.circle(100+440*est,189,10,'#6141c8')+g.text(320,225,'Original = 0.5',20,'#00796e')
 },readout:v=>v===1?'The estimate now matches the original.':v<1?'Too little noise removed. The estimate is high.':'Too much noise removed. The estimate is low.',note:'A single invented coordinate. The dot shows the estimated clean value, not the next sampling step.'},
 after:'The guessed contribution is 0.6 × 0.8 = 0.48. Subtract it and divide by 0.8 to get **0.65**. The true value was 0.5. Move the guess to 1 to see the error disappear. Training compares the predicted noise with the known draw across many cells and noise levels.'},
 {heading:'Make the corrections in the middle',text:'For a new image, we have no sunset photo to encode. We start with a grid of fresh random numbers. A network called a **U-Net** examines both broad patterns and fine features to predict noise. A sampling rule uses its prediction to make a small update.\nWhy take small steps? At high noise levels, several different scenes could fit the same input. An early guess is uncertain. Each update gives the network a slightly clearer grid to work with.',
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
 },readout:v=>v===100?'The final grid is ready for the decoder.':v===0?'The grid begins as random noise.':'The middle grid shows the pattern after '+v+'% of the example steps.',note:'A sketch of repeated changes. Real latent channels need not resemble a landscape. The progress percentage is illustrative.'},
 after:'The decoder runs only after the last update. That explains the savings. But what steers this process toward a mountain instead of a sailboat?'},
 {heading:'Give the sky and ridge different clues',text:'A text encoder converts the prompt into lists of numbers. Inside the denoiser, each location can compare what it needs with what each word offers. This is **cross-attention**. It happens during the updates, while there is still time to change the scene.\nLook at one location near the sky. Imagine one feature of “mountain” has value 0.2 and the same feature of “sunset” has value 1. If the location gives sunset 80% of its attention, what reaches the denoiser?',
 figure:{h:240,min:0,max:100,value:80,step:5,label:'Sunset share (%)',alt:'Two prompt features feed a weighted mixture. As the sunset share increases, the combined feature moves from 0.2 to 1.',
 draw:(v,g)=>{
 const p=v/100
 return g.tag(120,54,'mountain · 0.2','#e5dfff','#4935a0',216)+g.tag(120,186,'sunset · 1.0','#ffe5d0','#984512',216)+g.text(295,40,(100-v)+'%',22,'#4935a0')+g.text(295,219,v+'%',22,'#984512')+g.arrow(242,61,424,109,'#7253e5',2+9*(1-p))+g.arrow(242,179,424,131,'#cd6b22',2+9*p)+g.rect(438,69,193,102,'#d5f6ee')+g.text(534,109,'Mixed feature',21)+g.text(534,151,(.2+.8*p).toFixed(2),28,'#00796e')
 },readout:v=>(100-v)+'% × 0.2 + '+v+'% × 1 = '+(.2+.008*v).toFixed(2),note:'Two words and one feature for clarity. A real prompt includes other tokens. The model computes its own shares for each location.'},
 after:'At 80% the mixture is 0.04 + 0.8 = **0.84**. At the ridge, a different location might give sunset only 20% and get 0.36. The network uses these features to adjust its guess. They are clues about the scene, rather than literal pixel colors.',
 aside:{title:'How do pixels and words communicate?',ref:'Section 3.3',formula:'Attention(Q, K, V) = softmax(QKᵀ / √d) V',body:'The image features supply queries Q. The prompt supplies keys K for comparison and values V to carry information. Each dot product measures a match. Dividing by the square root of the key dimension stabilizes the scores. Softmax turns each row into weights that sum to one. The weighted values feed back into the image network.'}},
 {heading:'Does it save time in practice?',text:'Try filling a missing patch of a photograph. This task is called **inpainting**. The researchers compared models of the same parameter count on the Places dataset.',
 figure:{h:214,alt:'A pixel diffusion system samples 0.26 images per second and the latent model samples 0.97 at resolution 256.',
 draw:(v,g)=>[[.26,'Pixels','#9584df'],[.97,'Latent grid','#12877d']].map(([r,n,c],i)=>g.text(18,52+i*81,n,24,'#202238',600,'start')+g.rect(170,24+i*81,350*r,40,c,8)+g.text(190+350*r,52+i*81,r,25,c,600,'start')).join('')+g.text(320,202,'Images per second · 256 × 256',22),note:'Table 6. Same resolution and sampling task. The latent row uses the fourfold compression model with KL regularization and attention.'},
 after:'In Table 6 one factor-four latent model produced 0.97 images per second, compared with 0.26 in pixel space. That is about 3.7 times as many in this particular setup. A sixteenfold drop in grid positions did not translate to a sixteenfold speedup. The larger network operations inside each cell and the final decoding still cost time. This comparison measures filling patches, so it cannot tell us the speed of every text-to-image system.'}
 ],check:{question:'For a 512 × 512 image and an eightfold reduction on each edge, where do 50 sampling steps happen? How many times must the model turn that grid back into a picture?',answer:'All 50 steps work on a 64 × 64 grid. One final decoding pass gives us the picture. The diffusion network still has to model the scene, and the decoder must produce the full 512 × 512 result. The repeated steps happen on a grid with one sixty-fourth as many spatial positions.'}
}
