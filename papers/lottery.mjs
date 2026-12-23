export default {
 id:'lottery',year:2019,title:'The Lottery Ticket Hypothesis: Finding Sparse, Trainable Neural Networks',
 authors:'Jonathan Frankle and Michael Carbin',source:'https://arxiv.org/abs/1803.03635v5',
 intro:"Train a digit reader, remove two weak connections and try again with just the survivors. Frankle and Carbin compare ways to set the remaining numbers at the start of that second run.",
 sections:[
  {heading:"Which values have to be recorded before training?",
   text:"Imagine a digit reader with five links between its small calculations. Each link has an adjustable number, or **weight**, that controls how much one calculation changes another. Before practice, save the exact five random starting values. Train the whole system, then save the five final values too. We can use the final values to choose which links stay and still recover their original values for a separate training run.",
   figure:{h:199,alt:'Five connections go from dense training to a smaller retraining experiment.',label:'Part of the experiment',min:1,max:3,step:1,value:1,draw(v,g){
    const {text,line,circle,flow}=g
    const scene=(x,keep)=>Array.from({length:5},(_,i)=>{
     const y=42+i*27,on=keep.includes(i)
     return line(x,y,x+88,95,on?'#6746ce':'#e7e2f4',on?3:1.5)+circle(x,y,6,on?'#6746ce':'#f2f0f7')
    }).join('')+circle(x+88,95,16,'#c8f2e6','#00796e',2)
    return scene(56,[0,1,2,3,4])+(v>=2?flow(174,95,260,95)+scene(284,[0,2,4]):scene(284,[]))
      +(v===3?flow(405,95,477,95)+circle(542,95,39,'#c8f2e6')+text(542,107,'7',33,'#00796e'):circle(542,95,39,'#f2f0f7'))
     +text(100,182,'Full network',22)+text(330,182,'Retrain survivors',22)+text(543,182,'Read a digit',22)
   },readout:v=>['Train the full network and keep a record of the values it started with.','Keep selected connections and retrain them from those recorded starts.','Evaluate the smaller retrained network as a digit reader.'][v-1],note:"Invented digit reader and wiring. The authors first picked which connections to keep, then compared what happened when they trained the smaller reader again."}},
  {heading:"How does the trained network suggest a mask?",
   text:"Find the connections whose trained values are closest to zero. In the drawing they are −0.10 and +0.05. Remove them and make a **mask**, a record of which positions may still change. The sign says whether the link adds or subtracts and the distance from zero is what decides removal here. A live link with value 0 can still change in practice. A masked link stays blocked.",
   figure:{h:228,alt:'As more weights are pruned, cells with the smallest absolute trained value are crossed out first.',label:'Connections removed',min:0,max:4,step:1,value:2,
    draw(v,g){const {text,rect,path}=g, w=['1.20','−0.10','−0.90','0.05','−0.40'],r=[4,1,3,0,2]
     return text(320,35,'Trained weights',24)+w.map((n,i)=>{const x=46+112*i,on=r[i]>=v;return rect(x,69,100,73,on?'#e6ddff':'#ffdeeb',9)+text(x+50,113,n,24,on?'#6746ce':'#b52e62')
      +(on?'':path('M'+(x+14)+' 83L'+(x+87)+' 128','#b52e62',3))}).join('')+text(320,192,(5-v)+((5-v)===1?' connection survives':' connections survive'),23,'#00796e')},
    readout(v){return 'After cutting the '+v+' weakest links, '+(5-v)+((5-v)===1?' connection survives.':' connections survive.')},note:"Invented trained weights. The small-network experiments rank eligible weights per layer."}},
  {heading:"Which numbers go on the surviving wires?",
   text:"Put the three original starting numbers back on the surviving links. Train this smaller network on its own. Can it match the full network’s accuracy in as few practice steps? If so, the surviving links together with those starting numbers form a **winning ticket** in the paper’s test.\nTry again with the very same links and fresh random numbers. Now only the starting values have changed. If the reader learns more slowly, that gives us a reason to care about the numbers we saved.",
   figure:{h:240,alt:'Keep the surviving positions fixed and switch between trained weights, their initial values and newly sampled values.',label:'Values loaded in the retained positions',min:1,max:3,step:1,value:2,
    draw(v,g){const {text,rect,path}=g, vals=[['1.20','−0.90','−0.40'],['0.20','0.10','−0.10'],['−0.15','0.05','0.32']][v-1]
     return [0,1,2,3,4].map((_,i)=>{const n=[0,2,4].indexOf(i),x=46+112*i;return rect(x,47,100,68,n<0?'#f2f0f7':v===2?'#c8f2e6':'#e6ddff',8)
      +text(x+50,89,n<0?'×':vals[n],23,n<0?'#777389':v===2?'#00796e':'#6746ce')
      +(n<0?'':rect(x+21,151,Math.abs(Number(vals[n].replace('−','-')))*48+2,13,v===2?'#00796e':'#6746ce',4))}).join('')
      +text(320,214,['Learned values','Original starting values','Fresh random starting values'][v-1],23)},
    readout(v){return ['Use the numbers after the first practice run to choose which links to keep.','Reset uses the original numbers belonging to the surviving connections.','The same links get fresh random numbers to start from.'][v-1]},
    note:"Invented trained, rewind and fresh values. The same three connections remain eligible in all three views."}},
  {heading:"What does a second pruning round see?",
   text:"Train the retained network from its recorded start. Recheck surviving magnitudes, drop another fraction and rewind again. At a 20% rate, 100 initial eligible weights leave 80 after round one. Removing 20% of those 80 takes sixteen more and leaves 64. The next ranking comes from training a smaller network, so it need not match the original ranking.\nCompare with dropping 36% in one step. The end count could match, but the iterative search gets new evidence from the intermediate network.",
   figure:{h:215,alt:'A grid retains fewer squares as a toy twenty-percent iterative pruning procedure advances.',label:'Number of toy pruning rounds',min:0,max:5,step:1,value:2,
    draw(v,g){const {text,rect}=g,n=Math.round(40*.8**v)
     return Array.from({length:40},(_,i)=>rect(81+i%10*49,37+Math.floor(i/10)*32,35,26,i<n?'#6746ce':'#eae5f6',4)).join('')
      +text(320,199,(100*.8**v).toFixed(1)+'% remaining in the ideal calculation',22)},
    readout(v){return 'After '+v+(v===1?' round':' rounds')+', the same 20% removal rate leaves '+(100*.8**v).toFixed(1)+'% of the original weights.'},
    note:"Invented density example. The paper can use a different pruning rate for the output layer."},
   aside:{title:'How do they compare training budgets?',ref:'Section 1 and Appendix C',formula:'Compare j′ ≤ j and a′ ≥ a',body:"Count the training steps until the reader makes its best predictions on a set of check images. The smaller network needs at most as many steps (j′ ≤ j) and at least as high a score on a separate test (a′ ≥ a). It measures trainability after selecting a mask, and the cost of finding the mask is a separate quantity."}},
  {heading:"What did the fresh-start control show?",
   text:"After each round of practice, score the reader on handwritten digits set aside for checking. The penalty for poor predictions is called **validation loss**. Count how many training steps, or iterations, it takes to reach the lowest penalty.\nThe authors tested a digit reader called LeNet on a collection called MNIST. Keeping about 21% of the eligible weights and resetting them to their original numbers reached the lowest penalty about 38% sooner than using the full network. In the chart, that smaller network’s time is the 1× reference. Giving those same links fresh random numbers took about 2.51 times as many steps and lowered test accuracy by about half a percentage point.\nThe mask was chosen before these counted updates. The cost of training and pruning to discover it is additional. At sufficiently high sparsity the ticket’s own training can get worse too.",
   figure:{h:217,alt:'Two bars compare how many training steps the same small LeNet needs to reach its lowest validation loss with original or fresh starting values. A focus marker moves between the starts.',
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
    note:"Reported LeNet/MNIST comparison near 21% from §2 and Figure 4. The clock starts on the sparse training run."}}
 ],
 takeaway:"Some networks with many links removed learned well again when the surviving links started at their original numbers. Keeping the same links did not always give the same result from a different start.",
 check:{question:"A team obtains high accuracy after masking out weights but keeping the others at their final trained values. What question did it answer? Which starting values would test the lottery ticket hypothesis?",answer:"It showed the learned model still works after that removal, perhaps with fine-tuning. To test learning again, restore the original randomly initialized values at the surviving positions, keep the pruned positions blocked, then train and compare the sparse run with the dense run under the paper’s score and iteration criteria."}
}
