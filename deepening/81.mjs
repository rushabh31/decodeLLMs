export default {
 reading:{
   title:'Adil Alper Dalkıran · RoPE in Llama Nuts and Bolts',
   url:'https://adalkiran.github.io/llama-nuts-and-bolts/10-ROPE-ROTARY-POSITIONAL-EMBEDDINGS/',
   lesson:'Scroll to the polar charts for positions 300 and 301. Follow the same coordinate pair across both. Which pairs turn a long way in one step? Compare that with the two clocks here.'
 },
 sections:[
  {
   heading:'Can two positions look identical on one clock?',
   ref:'§2 · Equations 5 and 6',page:3,
   text:"A four-token clock points in the same direction for gaps 1, 5, and 9. Give the same gap to a 24-token clock and those positions become 15°, 75°, and 135°. Compare the rotated unit arrow with the fixed one to see how each coordinate pair contributes to the score.",
   figure:{
    label:'Gap in tokens',min:1,max:9,value:5,h:313,
    alt:'Two clocks show the angular separation for the same token gap. The four-token clock repeats at gaps one, five and nine. The twenty-four-token clock separates them.',
    draw(v,{circle,line,text,arrow,path}){
     const dial=(x,period,c)=>{
       const t=v*2*Math.PI/period,px=d=>x+80*Math.sin(d),py=d=>141-80*Math.cos(d)
       let a=text(x,33,period+' tokens per turn',24)
       a+=circle(x,141,94,'white',c,3)
       for(let i=0;i<period;i++)a+=circle(px(i*2*Math.PI/period),py(i*2*Math.PI/period),3,c)
       a+=line(x,141,x,61,'#9992b4',5)
       const r=t%(2*Math.PI)
       if(r)a+=path('M'+x+' 94 A47 47 0 '+(r>Math.PI?1:0)+' 1 '+(x+47*Math.sin(r))+' '+(141-47*Math.cos(r)),c,6)
       return a+arrow(x,141,px(t),py(t),c,5)+circle(x,141,6,c)+text(x,278,'Dot product '+Number(Math.cos(t).toFixed(2)),25,c,700)
     }
     return dial(161,4,'#6540ce')+dial(479,24,'#087d70')
    },
    readout(v){
     const a=Math.round(90*v%360),b=Math.round(15*v)
     return 'At a gap of '+v+', the fast hand points to '+a+'° and the slow hand to '+b+'°. '+(v===1?'Keep the fast hand’s direction in mind.':v===5||v===9?'The fast hand matches gap 1. The slow hand rules it out.':'Compare gaps 1, 5 and 9 to find a repeated direction.')
    },
    note:"The arrow periods are invented. The content vector is held fixed to show just the rotation effect."
   },
   after:"At gaps four and eight, the fast arrow returns to zero at each. The slower arrow goes from 60° to 120°, switching its dot-product sign. Combining speeds helps distinguish those offsets."
  },
  {
   heading:'Which distances survive a fourfold stretch?',
   ref:'Figure 1 and §3.2 · Comparing interpolation methods',page:2,
   text:"Across the original span, three pairs start with 1, 16.5, and 40 turns. Uniform interpolation gives 0.25, 4.125, and 10. The YaRN ramp yields 0.25 for the slowest, 10.3125 in the middle, and all 40 for the fastest. Halfway along the ramp the frequency is 0.625 times its old value.",
   figure:{
    kind:'bars',label:'Turns over the original span',names:['Slow','Middle','Fast'],
    frames:[[1,16.5,40],[0.25,4.125,10],[0.25,10.3125,40]],
    "captions": [
      "The three original counts are 1, 16.5, and 40.",
      "Uniform scaling gives 0.25, 4.125, and 10.",
      "The ramp gives 0.25, 10.3125, and 40."
    ],
    note:"Constructed frequencies show the interpolation separate from score sharpening."
   },
   after:"A lower frequency means a longer wavelength. One quarter of a turn over the old span gives one turn across four times as many positions."
  },
  {
   heading:'What does a sharper attention distribution buy?',
   ref:'§3.3 · Equations 14 and 15',page:6,
   text:"A clue score of 2 against one zero yields about 88.1%. Against nine zeros its share becomes 45.1% because the other weights add to nine. For a fourfold extension the toy gap gets multiplied by about 1.296 to give about 2.593. With nine unchanged competitors the share rises to 59.8%.",
   figure:{
    kind:'shares',label:'Attention mass out of 100',names:['Clue','Others'],
    frames:[[88.1,11.9],[45.1,54.9],[59.8,40.2]],
    "captions": [
      "One competitor leaves the leading clue 88.1%.",
      "Nine competitors reduce the clue to 45.1%.",
      "Sharpening raises the clue to 59.8%."
    ],
    note:"The scores are invented and the percentages rounded."
   },
   after:"Sharpening can recover some weight even when many competitors remain. If the leading match is irrelevant, its rank still leads and its weight increases."
  },
  {
   heading:'Why can yesterday’s cached key point the wrong way?',
   ref:'§3.4 · Dynamic scaling and cached keys',page:6,
   text:"At 30° per token, the cached key at position two has angle 60° and the query at four has 120°. A later position scale halves the speed. Rotating only the query brings it to 60°, incorrectly matching the stale transformed key. Rotate both vectors at 15° per token to get the correct 30° separation.",
   figure:{
    kind:'bars',label:'Angles in degrees',names:['Key','Query','Gap'],
    frames:[[60,120,60],[60,60,0],[30,60,30]],
    "captions": [
      "The original key and query are 60° apart.",
      "A stale key gives an erroneous angle gap of zero.",
      "Recompute both angles to recover the 30° difference."
    ],
    note:"The positions and angles are toy choices. This mismatch concerns changing the scale during inference."
   },
   after:"The report caches a representation of the key before rotation for the dynamic-scaling scheme, so later reuse can rotate with the current frequency."
  },
  {
   heading:'Does the extended model still handle short questions?',
   ref:'Table 3 · Llama 2 7B comparison',page:9,
   text:"Compare the 7B checkpoint scores down a test column. MMLU goes from 43.8 to 42.5 and 41.7. HellaSwag goes from 77.8 to 78.8 and 78.4. Those moves are measured on different benchmarks, so interpret each series against its own original value.",
   figure:{
    kind:'grid',label:'Benchmark scores by extension',names:['ARC-c','HellaSwag','MMLU','TruthfulQA'],rows:['Original','16×','32×'],
    frames:[[[53.1,77.8,43.8,39],[null,null,null,null],[null,null,null,null]],[[53.1,77.8,43.8,39],[52.3,78.8,42.5,38.2],[null,null,null,null]],[[53.1,77.8,43.8,39],[52.3,78.8,42.5,38.2],[52.1,78.4,41.7,37.3]]],
    "captions": [
      "The original 7B model scores 43.8 MMLU.",
      "The 16× model gains 1.0 on HellaSwag and loses 1.3 on MMLU.",
      "The 32× model stands 0.6 above the original on HellaSwag and 2.1 below on MMLU."
    ],
    note:"Table 3 reports these test scores for the original, 16×, and 32× checkpoints."
   },
   after:"Fine-tuning changed along with the position extension. The table alone does not establish what a frequency change would do under a different schedule."
  }
 ]
}
