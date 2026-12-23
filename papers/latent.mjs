export default {
 id:'latent',year:2021,title:'High-Resolution Image Synthesis with Latent Diffusion Models',authors:'Robin Rombach et al.',source:'https://arxiv.org/abs/2112.10752v2',
 intro:"Follow a sunset through a smaller representation and back. Rombach and colleagues first train a program to make that round trip, then make new images by doing the repeated work in the smaller space.",
 takeaway:"Latent diffusion makes repeated changes to a smaller grid of picture clues. When that process finishes, the decoder turns the grid into a full picture.",
 sections:[
 {heading:"What must survive the trip through the compressor?",text:"Give the mountain picture to an **encoder**, a program that describes it with a smaller grid of numbers. A **decoder** uses those numbers to redraw the scene. Compare the ridge and the grass. The ridge might survive the trip, while some individual blades change. The compact grid of clues is called **latent** because it stores a picture in a form we do not see directly.\nThe authors first train the pair to keep details that matter for how a picture looks. They hold the pair fixed while training a second program to make new grids.",
 figure:{h:245,label:'Compressor stage',min:1,max:3,step:1,value:2,
 alt:'An original mountain picture becomes a compact latent grid, then the selected final stage reconstructs the scene.',
 note:"Hand-drawn round-trip illustration for the first stage of Figure 3. Starting from an existing picture here lets us inspect the compressor.",
 draw(v,g){
  const {text,rect,circle,path,flow}=g;
  const scene=(x,detail)=>{
   let s=rect(x,61,168,123,'#ffe2b6',9)+circle(x+118,99,24,'#f67953')+
     path('M'+x+' 154 l53 -65 36 46 22 -28 57 53 v14 h-168Z','none',0,'#8581cd')+
     path('M'+x+' 165 q43 -29 101 -17 l67 -8 v44 h-168Z','none',0,'#3e5183');
   if(detail)for(let i=0;i<6;i++)s+=path('M'+(x+11+i*13)+' 173 l9 -4','#aec5e9',1.5);
   return s;
  };
  let out=text(321,33,['Start with pixels','Encoder makes a small grid','Decoder redraws the scene'][v-1],25);
  out+=scene(19,true)+flow(197,123,253,123)+rect(261,62,118,123,'#f0ebf8',10)+flow(389,123,444,123);
  if(v>=2)for(let i=0;i<25;i++)out+=rect(269+21*(i%5),69+21*Math.floor(i/5),18,18,['#ffc18b','#9481dd','#644dc3','#4ea89d'][(i*i+Math.floor(i/5))%4],3);
  out+=v===3?scene(453,false):rect(453,61,168,123,'#f1eef7',9);
  return out+text(103,220,'Photo',22)+text(320,220,'Latent grid',22,'#6141c8')+text(537,220,'Reconstruction',22);
 },
 readout(v){return ['The first stage begins with an observed sunset photograph.','A compact grid holds the information that will be sent to the decoder.','The decoder reconstructs the mountain and sunset. This toy example loses some foreground texture.'][v-1];}
},
 after:"During practice, make the compact grid from a real picture and add random changes. To make a new picture, start with a grid the same size filled with fresh random numbers."},
 {heading:"How many locations does one update visit?",text:"Count the tiny squares in a 256-by-256 picture and get 65,536. Divide each side by four. The smaller grid has 64 × 64 = 4,096 positions, one sixteenth as many. A program that repeatedly removes noise now visits fewer positions each time. Each position may store several clues, so one sixteenth the positions does not fix the exact time saved.\nIncrease the compression in the drawing to see how much work moves to the final program that redraws the picture.",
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
 },readout:v=>((256/2**v)**2).toLocaleString('en-US')+' spatial positions. Each side is divided by '+(2**v)+'.',note:"Each square on this chart stands for eight by eight places the program must visit. The chart counts places. It does not time the calculation."},
 after:"A useful grid size balances what the compressor can retain with the cost of running the denoiser repeatedly."},
 {heading:"Can you undo one noisy coordinate?",text:"To teach the noise remover, turn the sunset into its small grid of clues. Pick a practice step and add a known set of random changes, called noise. Save those changes as the answer key. In one invented latent coordinate, start at 0.5, retain 0.8 of its signal and add 0.6 times noise 1. The mixture is 0.8 × 0.5 + 0.6 × 1 = 1.0.\nSuppose the denoiser guesses noise 0.8. Subtract 0.6 × 0.8 = 0.48 and divide the remaining 0.52 by 0.8. The clean estimate is 0.65, too high because some noise remains.",
 figure:{h:245,label:'Noise guess',value:.8,min:.4,max:1.6,step:.1,alt:'One noisy value is 1. Subtract the predicted noise contribution, then divide by the signal strength to estimate the original 0.5.',
 draw:(v,g)=>{
 const residual=1-.6*v,est=residual/.8
 return g.tag(73,70,'1.00','#ddeeff','#235cb4',115)+g.flow(140,70,249,70)+g.text(196,28,'− '+(.6*v).toFixed(2),23)+g.tag(320,70,residual.toFixed(2),'#eee8ff','#6141c8',112)+g.flow(388,70,497,70)+g.text(442,28,'÷ 0.8',23)+g.tag(567,70,est.toFixed(3),'#d6f5ee','#00796e',115)+g.text(73,133,'Noisy')+g.text(320,133,'Remainder')+g.text(567,133,'Estimate')+g.line(100,189,540,189)+g.line(320,172,320,201,'#00796e',4)+g.circle(100+440*est,189,10,'#6141c8')+g.text(320,225,'Original = 0.5',20,'#00796e')
 },readout:v=>v===1?'The estimate now matches the original.':v<1?'Too little noise removed. The estimate is high.':'Too much noise removed. The estimate is low.',note:"Invented one-coordinate noise calculation. The dot marks a clean estimate that can be inspected separately from the next sampled state."},
 after:"A prediction of 1 would leave 0.40 before division, giving the true 0.5. Training checks the predicted noise against the saved draw across the whole grid and many noise levels."},
 {heading:"When does the decoder run?",text:"To make a new scene, start with a fresh random **latent grid**. A U-Net is a picture-processing network that can combine small details with wider features. It reads the noisy grid and the step number, and predicts which random changes may have been added. Use the sampling rule to update the grid, then give the updated state and the next time to the same model. Repeat until the schedule finishes. The values can still be hard to interpret by eye because they are learned features.\nDecode the last grid once to produce pixels. Inspecting an intermediate image would require an additional decoder call. It is not needed for the next latent update.",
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
 },readout:v=>v===100?'The final grid is ready for the decoder.':v===0?'The grid begins as random noise.':'The middle grid shows the pattern after '+v+'% of the example steps.',note:"Schematic latent sampling from Figure 3. The sketches visualize the stages, without depicting actual latent channels or measured progress."},
 after:"A prompt can affect each repeated update before that final image is drawn."},
 {heading:"Which words can change a sky feature?",text:"Encode “mountain sunset” into text rows. In **cross-attention**, each position in the small picture grid asks for relevant clues. Each text row gives a key for deciding how well it matches and a value with the information it can contribute. Near the sky, imagine a feature of “mountain” has value 0.2 and “sunset” has value 1. At a 20% mountain and 80% sunset mixture, the output entry is 0.20 × 0.2 + 0.80 × 1 = 0.84.\nA ridge query that gives sunset just 20% gets 0.80 × 0.2 + 0.20 × 1 = 0.36. Both locations receive the same prompt, but their attention weights differ.",
 figure:{h:240,min:0,max:100,value:80,step:5,label:'Sunset share (%)',alt:'Two prompt features feed a weighted mixture. As the sunset share increases, the combined feature moves from 0.2 to 1.',
 draw:(v,g)=>{
 const p=v/100
 return g.tag(120,54,'mountain · 0.2','#e5dfff','#4935a0',216)+g.tag(120,186,'sunset · 1.0','#ffe5d0','#984512',216)+g.text(295,40,(100-v)+'%',22,'#4935a0')+g.text(295,219,v+'%',22,'#984512')+g.arrow(242,61,424,109,'#7253e5',2+9*(1-p))+g.arrow(242,179,424,131,'#cd6b22',2+9*p)+g.rect(438,69,193,102,'#d5f6ee')+g.text(534,109,'Mixed feature',21)+g.text(534,151,(.2+.8*p).toFixed(2),28,'#00796e')
 },readout:v=>(100-v)+'% × 0.2 + '+v+'% × 1 = '+(.2+.008*v).toFixed(2),note:"Invented feature coordinate for two prompt tokens. The proportions describe a feature mixture, without assigning a literal pixel region to either token."},
 after:"The program that guesses the noise, called a U-Net, uses those word clues to change its guess on this step.",
 aside:{title:'How do pixels and words communicate?',ref:'Section 3.3',formula:'Attention(Q, K, V) = softmax(QKᵀ / √d) V',body:"Take the image network’s queries and compare them with prompt keys. Scale by the square root of key width. Softmax gives weights across each query’s candidate keys, then the associated text values are weighted and added."}},
 {heading:"What throughput did the paper measure?",text:"Table 6 measures inpainting, the job of filling missing patches, on Places. At 256 × 256, the factor-four latent model with attention makes 0.97 images per second versus 0.26 for the pixel-space model of the same parameter count, about 3.7 times as many. At 512 × 512 the corresponding throughputs are 0.34 and 0.07, about 4.9 times as many in that setup.\nThe 16-fold change in locations is only one part of the cost. Both methods slow down on the larger image, and the latent system also spends compute on its decoder.",
 figure:{h:250,label:'Inpainting image size',min:1,max:2,step:1,value:1,
 alt:'Reported pixel and latent-space inpainting throughput changes when the image size moves from 256 square to 512 square.',
 note:"Reported Table 6 inpainting throughput under the paper’s sampling setup. Both curves describe filling missing regions rather than text-to-image speed.",
 draw(v,g){
  const {text,rect,line}=g,[size,a,b]=[[256,.26,.97],[512,.07,.34]][v-1];
  let out=text(320,34,'Inpainting at '+size+' × '+size,25)+line(186,61,186,199,'#d2c8e1',2);
  [[78,'Pixels',a,'#6141c8'],[145,'Latent grid',b,'#00796e']].forEach(([y,s,n,c])=>{
   out+=text(169,y+24,s,22,c,650,'end')+rect(186,y,353*n,31,c,6)+text(200+353*n,y+23,n.toFixed(2),22,c,700,'start');
  });
  return out+text(320,229,'Images per second',22);
 },
 readout(v){return v===1?'At 256 square, 0.97 versus 0.26 images per second is about 3.7 times as many.':'At 512 square, 0.34 versus 0.07 images per second is about 4.9 times as many.';}
},
 after:"Deciding whether the saved computation was worthwhile also requires checking image quality. Throughput alone cannot settle which outputs have the most plausible fills."}
 ],check:{question:"A 512 × 512 picture uses factor-eight compression and 50 update steps. How many positions receive repeated updates? If you want previews after five steps, which extra operation is required?",answer:"Each update covers 64 × 64 = 4,096 latent positions. A final decode makes the full 512 × 512 image. An intermediate preview needs a separate decode of the grid after step five. The denoising loop can continue using the stored latent grid."}
}
