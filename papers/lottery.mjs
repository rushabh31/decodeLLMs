export default {
 id:'lottery',year:2019,title:'The Lottery Ticket Hypothesis: Finding Sparse, Trainable Neural Networks',
 authors:'Jonathan Frankle and Michael Carbin',source:'https://arxiv.org/abs/1803.03635v5',
 intro:'A network learns to read handwritten digits. If we keep only a few of its connections and turn the clock back, can that smaller network learn to read again?',
 sections:[
  {heading:'Record the wiring and the starting numbers',
   text:'Imagine a tiny network of five adjustable connections inside a digit reader. Before training, each connection has a random number called its **initial weight**. Training changes those weights on labeled examples. The authors ask whether some of the connections that start inside a full network can be trained from those very same starting values on their own.\n\nTreat each adjustable number as the multiplier on a connection. A positive number adds to the next unit’s input when the connection is active, and a negative number subtracts. The training process adjusts both kinds of weight to reduce errors on digits. If you keep the initial values in a notebook, you can return an exact surviving connection to the same place it started after seeing what training did to it.\n\nThat is why the opening drawing distinguishes a full network, a smaller group of survivors and a later prediction. The small network is a candidate to train again. It has to earn the result through a fresh learning run.',
   figure:{h:199,alt:'Five connections go from dense training to a smaller retraining experiment.',label:'Part of the experiment',min:1,max:3,step:1,value:1,draw(v,g){
    const {text,line,circle,flow}=g
    const scene=(x,keep)=>Array.from({length:5},(_,i)=>{
     const y=42+i*27,on=keep.includes(i)
     return line(x,y,x+88,95,on?'#6746ce':'#e7e2f4',on?3:1.5)+circle(x,y,6,on?'#6746ce':'#f2f0f7')
    }).join('')+circle(x+88,95,16,'#c8f2e6','#00796e',2)
    return scene(56,[0,1,2,3,4])+(v>=2?flow(174,95,260,95)+scene(284,[0,2,4]):scene(284,[]))
      +(v===3?flow(405,95,477,95)+circle(542,95,39,'#c8f2e6')+text(542,107,'7',33,'#00796e'):circle(542,95,39,'#f2f0f7'))
     +text(100,182,'Full network',22)+text(330,182,'Retrain survivors',22)+text(543,182,'Read a digit',22)
   },readout:v=>['Train the full network and keep a record of the values it started with.','Keep selected connections and retrain them from those recorded starts.','Evaluate the smaller retrained network as a digit reader.'][v-1],note:'Toy digit reader. The real study used full networks and compared their training with the sparse subnetworks.'}},
  {heading:'Prune using what the network learned',
   text:'After training, rank connections by the absolute sizes of their trained weights. **Pruning** removes connections low on that ranking. In the toy case, −0.10 and +0.05 are the smallest in magnitude even though their signs differ. A **mask** records which positions survive. During the next run, the pruned positions remain unavailable.\n\nFollow one candidate from left to right. A number near zero makes a small contribution per unit of input even if its sign is positive or negative. Magnitude is its distance from zero. Sorting by that distance can remove a tiny positive connection and keep a strong negative one. The slider crosses out those positions while leaving the order of the visible grid intact.\n\nThe mask is like a stencil laid over the wiring. A removed entry cannot start influencing the answer after the next update because the model keeps it blocked. Zero can also be a temporary value on a connection that is still allowed to learn, so it matters whether a position is masked or merely happened to be zero.',
   figure:{h:228,alt:'As more weights are pruned, cells with the smallest absolute trained value are crossed out first.',label:'Connections removed',min:0,max:4,step:1,value:2,
    draw(v,g){const {text,rect,path}=g, w=['1.20','−0.10','−0.90','0.05','−0.40'],r=[4,1,3,0,2]
     return text(320,35,'Trained weights',24)+w.map((n,i)=>{const x=46+112*i,on=r[i]>=v;return rect(x,69,100,73,on?'#e6ddff':'#ffdeeb',9)+text(x+50,113,n,24,on?'#6746ce':'#b52e62')
      +(on?'':path('M'+(x+14)+' 83L'+(x+87)+' 128','#b52e62',3))}).join('')+text(320,192,(5-v)+' connections survive',23,'#00796e')},
    readout(v){return 'After removing '+v+' by trained magnitude, '+(5-v)+' connections survive.'},note:'Invented numbers. The paper’s main small-network experiments rank eligible weights within their layers.'}},
  {heading:'Reset what survives, then start over',
   text:'The trained numbers selected the mask. In the central experiment they are then discarded. Return the surviving connections to their values before training, and train again on the same task. A **winning ticket** is the mask and starting values together, if this smaller network can learn as well in a comparable training budget. Compare it with an identical mask whose starting values have been drawn anew.\n\nCompare all three settings of the slider with the same positions blocked. The trained setting keeps what the earlier examples taught the numbers. The original setting goes back to the notebook values at those surviving positions. The fresh setting draws other numbers before training. The last two pass through the same small network, so a difference between them shows that knowing which wires to save may not be enough.\n\nUsing the original numbers preserves the result of the first random draw for those positions. It does not preserve the changes made during the full network’s training. The question is whether the sparse network can learn again from a particular original start.',
   figure:{h:240,alt:'Keep the surviving positions fixed and switch between trained weights, their initial values and newly sampled values.',label:'Values loaded in the retained positions',min:1,max:3,step:1,value:2,
    draw(v,g){const {text,rect,path}=g, vals=[['1.20','−0.90','−0.40'],['0.20','0.10','−0.10'],['−0.15','0.05','0.32']][v-1]
     return [0,1,2,3,4].map((_,i)=>{const n=[0,2,4].indexOf(i),x=46+112*i;return rect(x,47,100,68,n<0?'#f2f0f7':v===2?'#c8f2e6':'#e6ddff',8)
      +text(x+50,89,n<0?'×':vals[n],23,n<0?'#777389':v===2?'#00796e':'#6746ce')
      +(n<0?'':rect(x+21,151,Math.abs(Number(vals[n].replace('−','-')))*48+2,13,v===2?'#00796e':'#6746ce',4))}).join('')
      +text(320,214,['Learned values','Original starting values','Fresh random starting values'][v-1],23)},
    readout(v){return ['The numbers after the first training run select the mask.','Reset uses the original numbers belonging to the surviving connections.','New samples keep the same wiring and change the initialization.'][v-1]},
    note:'Toy values with the same three positions kept in every view. Each experiment starts independently.'}},
  {heading:'Repeat the search to find a sparser candidate',
   text:'One-shot pruning trains once before choosing the mask. Iterative pruning trains, removes a fraction of the surviving weights and resets, then repeats. Each new round sees the smaller network. A simple 20% cut repeated twice retains 0.8 × 0.8 = 64% of the original eligible weights. In the paper, the output layer of the small networks has a different rate, so that simple fraction is an illustration.\n\nTake a bank of 100 eligible weights. One pass discards 20 and leaves 80. A second pass discards 20 percent of 80, which is 16, leaving 64. After training the first sparse candidate, a surviving weight may have become more or less important to that smaller network. The next cut observes those updated magnitudes before performing another reset.\n\nThe new run is therefore a new search through a smaller set of possibilities. Early cuts can remove weak connections and give the rest a chance to adapt. Removing too much in one step may leave a candidate with no useful way to recover.',
   figure:{h:215,alt:'A grid retains fewer squares as a toy twenty-percent iterative pruning procedure advances.',label:'Number of toy pruning rounds',min:0,max:5,step:1,value:2,
    draw(v,g){const {text,rect}=g,n=Math.round(40*.8**v)
     return Array.from({length:40},(_,i)=>rect(81+i%10*49,37+Math.floor(i/10)*32,35,26,i<n?'#6746ce':'#eae5f6',4)).join('')
      +text(320,199,(100*.8**v).toFixed(1)+'% remaining in the ideal calculation',22)},
    readout(v){return 'After '+v+' rounds, the same 20% removal rate leaves '+(100*.8**v).toFixed(1)+'% of the original weights.'},
    note:'Illustrative density calculation. The 40 dots approximate it, and exponential decay differs from removing 20% of the original count every round.'},
   aside:{title:'How do they compare training budgets?',ref:'Section 1 and Appendix C',formula:'Compare j′ ≤ j and a′ ≥ a',body:'Here j is the full model’s iteration of minimum validation loss, and a is its test accuracy at that iteration. The primed quantities describe the sparse candidate. This is an iteration-based test, so it does not promise a wall-clock speedup.'}},
  {heading:'Check the same wiring with a different start',
   text:'In the MNIST LeNet experiment, a ticket with about 21% of weights reached minimum validation loss 38% earlier than the original full network. With fresh random weights on the same retained wiring, minimum validation loss took about 2.51 times as many iterations as it did with the ticket’s original start, and test accuracy at that point was about half a percentage point lower. Too much pruning eventually slows or hurts the ticket too.\n\nMinimum validation loss is the smallest prediction penalty on examples reserved to check learning, separate from the examples used for updates. The study uses the time at which that minimum happens as a comparison point. The experiment display keeps the mask unchanged and contrasts how many update steps the different starts took to reach their own minima.\n\nThose steps count the later training run. Finding the surviving positions already required training and pruning a larger candidate. A small iteration count after that search says something about how easily the result can learn again, while the total time to identify the candidate is another cost.',
   figure:{h:217,alt:'The two bars show relative iterations to minimum validation loss on the same sparse LeNet mask. A focus marker moves between the starts.',
    label:'Initialization to inspect',min:1,max:2,step:1,value:2,
    draw(v,g){
     const {text,rect,line,circle}=g
     return [['Reset to original',1],['Fresh random start',2.51]].map(([name,n],i)=>text(22,74+i*59,name,22,'#202238',650,'start')
       +rect(251,49+i*59,n*105,35,i?'#dceaff':'#6746ce',4)
       +text(263+n*105,74+i*59,n+'×',22,i?'#285db5':'#6746ce',650,'start')
       +(i+1===v?circle(233,66+i*59,7,'#00796e'):'')).join('')
       +line(250,35,250,155)
       +text(320,184,'Relative iterations to minimum validation loss',21)
    },
    readout:v=>v===1?'Resetting retained weights to their original values is the 1× reference.':'Loading fresh random weights took about 2.51 times as many iterations on the same mask.',
    note:'Reported comparison near 21% remaining on LeNet/MNIST, Section 2 and Figure 4. The iterations here start after the mask was found.'}}
 ],
 takeaway:'Pruning exposed sparse networks that could learn from their original starts, and the wiring and starting weights both mattered.',
 check:{question:'If another team keeps the same mask but starts from the final trained weights, does a high score answer the same question?',answer:'It tests whether the trained model still works after removing connections or fine-tuning. The lottery ticket experiment instead asks whether the surviving network can learn again from its original starting values.\n\nIn the final-trained setting, the retained numbers have already absorbed feedback from the earlier examples. A good score could follow from preserving that knowledge. To test a winning ticket, restore the earlier numbers, train the masked network from there and compare both the resulting accuracy and the number of updates with the dense reference.'}
}
