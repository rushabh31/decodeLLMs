export default {
  id:'chinchilla',title:'Training Compute-Optimal Large Language Models',authors:'Jordan Hoffmann, Sebastian Borgeaud, Arthur Mensch et al.',year:2022,
  source:'https://arxiv.org/abs/2203.15556v1',
  intro:"A larger model gets fewer chances to read under the same budget. Hoffmann and colleagues compare the options, then train Chinchilla to test what they learned from smaller runs.",
  sections:[
    {
      heading:"What can fit inside the same compute rectangle?",
      text:"Count the approximate work of training as six operations for each pairing of an adjustable model number and a piece of text processed. Write that as 6ND, with N numbers to learn and D text pieces read. Increase the model size fourfold and only a quarter as many pieces fit. The toy 70-billion-number model reading 1.4 trillion pieces and the 280-billion-number model reading 350 billion have the same product. The actual Gopher run uses about 300 billion pieces after more detailed accounting.",
      figure:{
        h:283,label:'Parameters in billions',min:70,max:280,step:35,value:140,
        alt:'The same rectangular area can be wide and short or narrow and tall. A thinner model can process more tokens.',
        draw(v,g){
          const {rect,text,line}=g
          const w=1.5*v,h=14000/v
          let s=line(162,24,162,230)+line(162,230,601,230)+rect(162,230-h,w,h,'#e6ddff',3,'#6141c8',3)
          for(let i=1;i<v/35;i++)s+=line(162+52.5*i,230-h,162+52.5*i,230,'#fff',2)
          return s+text(81,230-h/2-5,(98/v).toFixed(2)+'T',25,'#235cb4')
            +text(81,230-h/2+21,'tokens',22)+text(369,268,v+'B parameters',24,'#4935a0')
        },
        readout:v=>v+' billion parameters × '+(98/v).toFixed(2)+' trillion token presentations is about 5.88 × 10²³ operations under the simple cost estimate.',
        note:"These made-up plans compare a bigger program with more reading. They start from Chinchilla’s 70 billion adjustable numbers and 1.4 trillion pieces of text."
      },
      aside:{title:'Where does the budget estimate come from?',formula:'Compute C ≈ 6 × parameters N × tokens D',body:"Each forward weight operation generally includes a multiply and an add. Backpropagation costs roughly twice the forward computation. The paper also accounts for embeddings and attention separately.",ref:'Appendix F'}
    },
    {
      heading:"When should we measure the loss?",
      text:"Imagine the next piece of text is “door.” A program giving it chance 0.50 has made it less surprising than one giving it chance 0.10. The penalty uses minus the natural logarithm of the chance. It is about 0.69 for 0.50 and 2.30 for 0.10. The average penalty across text is the **loss**.\nCompare this loss after training runs with similar schedules. A program halfway through a long schedule may still make fairly large changes, while one finishing its planned run makes small changes. The toy shows one at 55% of its peak step size and the other at 10%.",
      figure:{
        h:241,label:'Share of the shorter run completed (%)',min:0,max:100,step:5,value:100,
        alt:'Two learning-rate curves start at the same level. At the end of the shorter run only its rate has reached the intended low value.',
        draw(v,g){
          const {text,line,path,circle}=g,x=t=>85+t*5,y=(t,d)=>191-130*(.55+.45*Math.cos(Math.PI*t/d))
          let s=text(175,28,'Matched schedule',22,'#6141c8')+text(475,28,'Twice as long',22,'#235cb4')
          for(const n of [0,.5,1])s+=text(46,198-n*130,n,20)+line(85,191-n*130,585,191-n*130,'#dcdce7',2)
          s+=line(x(v),46,x(v),191,'#686982')
          for(let i of [0,1]){
            const c=i?'#235cb4':'#6141c8',d=100*(1+i)
            s+=path(Array.from({length:101},(_,t)=>(t?'L':'M')+x(t)+' '+y(t,d)).join(''),c,4)+circle(x(v),y(v,d),8,c,'#fff')
          }
          return s+text(320,226,'Progress to the same stopping point',22)
        },
        readout:v=>'Remaining fraction of the peak update rate, '+(.55+.45*Math.cos(Math.PI*v/100)).toFixed(2)+' with the matched plan and '+(.55+.45*Math.cos(Math.PI*v/200)).toFixed(2)+' with the longer plan.',
        note:"Illustrative cosine learning rates after warmup. The source estimates losses from completed schedules across budgets."
      },
      after:"The team set the end of each practice run ahead of time. The shorter run could then take smaller and smaller steps before it finished."
    },
    {
      heading:"Which allocation does best at a fixed cost?",
      text:"Compare one billion weights and 20 billion token presentations with two billion weights and ten billion tokens. Either costs about 6 × 20 × 10¹⁸ = 1.2 × 10²⁰ operations. Under the toy losses, the first scores 2.65 and the second 2.75. The smallest configuration loses capacity, while a very large model does not get to see enough text.\nMove across the five candidate sizes. Finding higher losses either side of a good point constrains which allocations you would explore next.",
      figure:{
        h:252,label:'Run in order of increasing model size',min:1,max:5,step:1,value:3,
        alt:'Five hypothetical models form a shallow valley in final loss. The middle one has the lowest value.',
        draw(v,g){
          const {text,circle,line}=g
          let s=text(320,27,'Final loss in nats per token',24)
          for(const n of [2.6,2.8,3,3.2]){
            const y=195-(n-2.6)*220
            s+=line(92,y,597,y,'#d9dae6',2)+text(57,y+6,n.toFixed(1),20)
          }
          for(const [i,n] of [3.1,2.8,2.65,2.75,3].entries()){
            const x=119+i*113,y=195-(n-2.6)*220
            s+=circle(x,y,v===i+1?11:7,v===i+1?'#6141c8':'#fff','#6141c8',3)+text(x,230,[.25,.5,1,2,4][i]+'B',22)
          }
          return s
        },
        readout:v=>[.25,.5,1,2,4][v-1]+'B parameters, '+[80,40,20,10,5][v-1]+'B tokens and a toy loss of '+[3.1,2.8,2.65,2.75,3][v-1]+'.',
        note:"Five invented runs on the same compute budget. The paper’s three estimates draw on more than 400 real training runs."
      },
      after:"The best allocation is learned from losses, while the compute formula only tells us that the trial budgets are comparable."
    },
    {
      heading:"How does a good allocation grow?",
      text:"Start with 1B weights and 20B token presentations. At four times the compute, double each quantity, giving 2B and 40B. At nine times, triple each, giving 3B and 60B. Since compute tracks the product, √9 × √9 = 9. The toy ratio stays at 20 token presentations per parameter along this rule.\nThe older Kaplan fit scales model size faster than tokens. The two rules can start at the same point and diverge as you increase budget.",
      figure:{
        h:265,label:'Multiple of the starting compute budget',min:1,max:16,step:1,value:4,
        alt:'Two equal-area rectangles grow with the budget. One scales both sides equally while the earlier estimate grows wider faster.',
        draw(v,g){
          const {rect,text,line}=g
          let s=''
          for(const [i,a] of [.5,.73].entries()){
            const x=19+318*i,w=36*v**a,h=36*v**(1-a),c=i?'#235cb4':'#6141c8'
            s+=text(x+142,28,i?'2020 estimate':'2022 approach 1',22,c)
              +rect(x,203-h,w,h,i?'#dceaff':'#e6ddff',3,c,3)
              +rect(x,167,36,36,'#fff',2,'#555571',2)
              +line(x,205,x+283,205)
              +text(x+143,243,(v**a).toFixed(2)+'B × '+(20*v**(1-a)).toFixed(1)+'B',22,c)
          }
          return s
        },
        readout:v=>'Equal growth gives '+Math.sqrt(v).toFixed(2)+'B parameters and '+(20*Math.sqrt(v)).toFixed(1)+'B tokens. The older fit gives '+(v**.73).toFixed(2)+'B and '+(20*v**.27).toFixed(1)+'B respectively.',
        note:"Table 2 scaling exponents drawn on one invented starting allocation. Width and height are relative to their separate starting counts."
      },
      after:"A pair of scaling exponents tells how an optimum grows. The constant of proportionality still needs evidence from an existing training scale."
    },
    {
      heading:"Did the small, heavily trained model transfer?",
      text:"Three ways of fitting the study’s results suggest that the best model size for the given training work is 40–70 billion adjustable numbers at Gopher’s budget. The authors train Chinchilla with 70 billion adjustable numbers on 1.4 trillion tokens. With five examples in each test prompt on MMLU, Table 6 reports 67.6% for Chinchilla and 60.0% for Gopher, a 7.6-point difference. The demos do not update either model.\nTable A6 shows that Chinchilla wins 51 subjects, ties two and loses four. On college mathematics it gets 32% versus Gopher’s 37%. On anatomy it gets 70.4% versus 56.3%. The training also changes the tokenizer, optimizer and data mixture, which complicates attributing the full benchmark gap to one choice.",
      figure:{
        h:212,label:'Exam comparison',min:1,max:3,step:1,value:1,
        alt:'A pair of accuracy bars switches from the reported overall mean to college mathematics and anatomy.',
        draw(v,g){
          const {text,rect}=g,a=[[67.6,60],[32,37],[70.4,56.3]][v-1]
          let s=text(320,29,['Reported MMLU mean','College mathematics','Anatomy'][v-1],24)
          for(let i of [0,1]){
            const y=82+70*i
            s+=text(84,y+7,i?'Gopher':'Chinchilla',22)+rect(161,y-16,337,32,'#efedf5',4)+rect(161,y-16,a[i]*3.37,32,i?'#235cb4':'#6141c8',4)+text(562,y+8,a[i].toFixed(1)+'%',22)
          }
          return s+text(320,202,'Five-shot accuracy',21)
        },
        readout:v=>['Chinchilla leads by 7.6 percentage points on the reported average.','Gopher leads by 5 points on college mathematics.','Chinchilla leads by 14.1 points on anatomy.'][v-1],
        note:"Reported five-shot MMLU from Table 6 and subject scores in Table A6. The figure uses a 0–100 scale."
      },
      after:"The result supports reconsidering how to split a fixed budget. A larger average does not guarantee an advantage for each subject."
    }
  ],
  takeaway:"For the tested training runs, giving a larger budget to both model size and more text improved prediction more than putting most of it into size alone.",
  check:{question:"The toy optimum starts with 1B weights and 20B tokens. You now have nine times the compute but at most 40B distinct usable tokens. Can the equal-growth rule fit one pass? Give one feasible allocation under the simple compute formula.",answer:"Tripling both calls for 3B weights and 60B tokens, beyond the one-pass cap. Spending all nine times the budget with 40B tokens requires 4.5B weights, since 4.5 × 40 = 9 × 20. That is a feasible product under the cap. The paper’s unconstrained scaling fit does not establish that this allocation is optimal or that repeating text makes up the difference."}
}
