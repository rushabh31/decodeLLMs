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
   text:'Put the word “door” at position zero. We want to tell whether another mention comes one token later or five tokens later. Hold the content vectors fixed so we can see the effect of position alone. Imagine two coordinate pairs whose hands start facing up. Give the first a period of four tokens and the second a period of twenty-four. These are deliberately simple clocks. Real rotary embeddings use many frequencies.\nFor each clock, compare the moving arrow with the fixed arrow at twelve. A dot product of 1 means two unit arrows line up. At a right angle their dot product is zero. Opposite arrows give −1.',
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
    note:'One rotation wraps around. The model can use a combination of speeds to distinguish distances that either clock alone could confuse.'
   },
   after:'Try gaps four and eight. The fast hand points straight up in both cases. The second hand now changes the sign of its contribution to the dot product. This is why discarding all but one clock loses information.\nThese arrows held the word meanings constant. In a real sentence the key for “red” and the key for “blue” already contain different numbers before any rotation. The final score reflects both content and position.'
  },
  {
   heading:'Which distances survive a fourfold stretch?',
   ref:'Figure 1 and §3.2 · Comparing interpolation methods',page:2,
   text:'Now measure a whole training window in turns. Suppose the slow, middle and fast pairs make 1, 16.5 and 40 turns. Stretch to four times the length. The chart follows each clock over the same original span, so you can see the cost to local resolution directly.\nUniform interpolation slows every pair to a quarter of its original speed. With the paper’s ramp, the middle pair has weight (16.5 − 1) ÷ 31 = ½ on the original frequency. Mix half of the full speed with half of the quarter speed and you get 62.5%.',
   figure:{
    kind:'bars',label:'Turns over the original span',names:['Slow','Middle','Fast'],
    frames:[[1,16.5,40],[0.25,4.125,10],[0.25,10.3125,40]],
    captions:['Start with 1, 16.5 and 40 turns. Each row covers the same number of tokens.','Uniform interpolation divides all three counts by four. Even the fastest hand now makes just ten turns.','The ramp keeps the slow hand stretched, restores all forty fast turns and gives the middle hand 10.3125 turns.'],
    note:'These are constructed frequencies. The comparison isolates the interpolation part of YaRN before attention scaling.'
   },
   after:'Look at the slowest row. One quarter turn over the old span becomes one full turn over the extended span. It can now cover the longer sequence without exploring new angles.\nA common error is to stretch the wavelength and the frequency in the same direction. The slower hand needs four times as many tokens to complete one turn, so its wavelength grows while its frequency shrinks.'
  },
  {
   heading:'What does a sharper attention distribution buy?',
   ref:'§3.3 · Equations 14 and 15',page:6,
   text:'Imagine a query with two possible clues. The important clue scores 2 and the other scores 0. Softmax exponentiates the scores and divides each by the total. With just these clues the leader gets e² ÷ (e² + 1), or about 88% of the weight. Add eight more zero-score distractions. None beats the leader, but each now claims a share.\nFor a fourfold context extension, multiply the score gap by roughly 1.296. The leader’s unnormalized weight rises from e² to about e raised to 2.593. The nine distracting weights remain 1 each.',
   figure:{
    kind:'shares',label:'Attention mass out of 100',names:['Clue','Others'],
    frames:[[88.1,11.9],[45.1,54.9],[59.8,40.2]],
    captions:['With one competitor the leading clue takes 88.1% of the weight.','Nine competitors together hold the majority even though each one still scores zero.','Sharpening gives the clue about 59.8%. The original split is only partly restored.'],
    note:'This two-group calculation uses invented scores and rounded percentages. The temperature multiplies every score by the same positive constant, so the winning key stays the same.'
   },
   after:'What if the leading key points to an irrelevant sentence? Sharpening still boosts it. Adjusting the distribution cannot correct a bad ranking.\nYou can check the dilution effect without softmax arithmetic. Give every clue exactly the same score. With two clues each receives half the attention. With ten, each receives one tenth. Scaling equal scores leaves them tied.'
  },
  {
   heading:'Why can yesterday’s cached key point the wrong way?',
   ref:'§3.4 · Dynamic scaling and cached keys',page:6,
   text:'A decoder saves previous keys so that each new word can attend to earlier words cheaply. Under dynamic scaling, the frequency depends on how much text has arrived. The paper uses the larger of 1 and the current length divided by the original window. A sequence that doubles the original window can therefore change how an early key should be rotated.\nTake one fully interpolated coordinate pair with an original speed of 30° per token. Keep a key at position two and a query at position four. Change only the scale from one to two, as if we were evaluating this pair again inside a longer document.',
   figure:{
    kind:'bars',label:'Angles in degrees',names:['Key','Query','Gap'],
    frames:[[60,120,60],[60,60,0],[30,60,30]],
    captions:['At the original speed the key sits at 60° and the query at 120°. Their separation is 60°.','Halve the speed for the query alone. A stale key would now appear perfectly aligned.','Rotate both from their original vectors at 15° per token. The correct gap is 30°.'],
    note:'The paper describes caching the key before the rotary transformation. That allows both vectors to be placed in the current coordinate system.'
   },
   after:'A fixed scaling rule avoids this particular mismatch because old and new positions always use the same frequencies. The example describes changing scales during inference.\nInference means using the trained model to answer a question or continue a passage. The cache is temporary working memory for that particular sequence. Recomputing the rotations changes the current calculation without retraining the model.'
  },
  {
   heading:'Does the extended model still handle short questions?',
   ref:'Table 3 · Llama 2 7B comparison',page:9,
   text:'A model that reads a novel may still need to answer an ordinary multiple-choice question. Keep the model size at seven billion parameters and inspect the same four benchmarks at each checkpoint. The diagram below follows the paper’s score scale. Read down one column at a time. Comparing a score on HellaSwag to a score on MMLU would mix two different tests.',
   figure:{
    kind:'grid',label:'Benchmark scores by extension',names:['ARC-c','HellaSwag','MMLU','TruthfulQA'],rows:['Original','16×','32×'],
    frames:[[[53.1,77.8,43.8,39],[null,null,null,null],[null,null,null,null]],[[53.1,77.8,43.8,39],[52.3,78.8,42.5,38.2],[null,null,null,null]],[[53.1,77.8,43.8,39],[52.3,78.8,42.5,38.2],[52.1,78.4,41.7,37.3]]],
    captions:['Record the original 7B model. Its MMLU score is 43.8.','At 16×, MMLU falls by 1.3 points and HellaSwag rises by one point.','At 32×, MMLU is 2.1 points below the original. HellaSwag is still 0.6 above it.'],
    note:'These are the reported 7B rows. A blank cell is a result waiting to be revealed. Higher scores are better within each test.'
   },
   after:'The extension changed both the position rule and the training history. These rows measure the combined outcome. To separate the effects, compare models with matching fine-tuning data, steps and initialization while changing only the position rule.\nIt also matters how often a change would repeat. A single pair of runs does not tell us how much of a small difference would persist with a different draw of training passages.'
  }
 ]
}
