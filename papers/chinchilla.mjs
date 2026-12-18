export default {
  id:'chinchilla',title:'Training Compute-Optimal Large Language Models',authors:'Jordan Hoffmann, Sebastian Borgeaud, Arthur Mensch et al.',year:2022,
  source:'https://arxiv.org/abs/2203.15556v1',
  intro:'Gopher had 280 billion parameters. Chinchilla had 70 billion. Given the same reported training budget, how did the smaller model end up answering more exam questions correctly?',
  sections:[
    {
      heading:'Count how many times the model gets to read',
      text:"A language model learns by predicting the next **token**, a piece of text. Each prediction uses learned numbers called **parameters**. Using a bigger set of parameters for every prediction leaves less room in the budget for more predictions.\nThink of a training run as a rectangle. Its width counts the parameters. Its height counts the tokens processed. In a dense Transformer the area roughly tracks the arithmetic needed. Shrink the width to a quarter. How much taller can the rectangle get?\n\nFor every token, training predicts a next token, measures the error and adjusts the model. The shortcut counts about six operations per parameter per token for these runs. A 70B-parameter model reading 1.4T tokens and a 280B-parameter model reading 350B tokens have the same product. This calculation approximately matches cost in the diagram.",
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
        note:'An exercise anchored on 70B × 1.4T. The 280B endpoint gives 350B tokens by construction. The actual Gopher run used about 300B tokens. Exact cost accounting is more detailed.'
      },
      aside:{title:'Where does the budget estimate come from?',formula:'Compute C ≈ 6 × parameters N × tokens D',body:'Each weight typically contributes a multiplication and an addition per token in a forward pass. Calculating gradients costs roughly twice that forward work. The paper’s full calculation includes attention over positions, embeddings and the final vocabulary projection.',ref:'Appendix F'}
    },
    {
      heading:'Score the last prediction fairly',
      text:"Imagine the next word after “Please close the …” is “door”. A model that assigned 50% probability to “door” earns a smaller penalty than one that assigned 10%. The penalty is minus the natural logarithm of the probability. Average these penalties across predictions to obtain **loss**. Smaller is better.\nNow ask when to measure that loss. A training schedule reduces the size of the last weight updates to help the model settle. At the halfway point of a long schedule, the model may still be making large adjustments. Compare that checkpoint with the end of a shorter schedule.\n\nAt the claimed probabilities the penalties are about 0.69 and 2.30, respectively. An unfinished schedule could change those probabilities before it ends. Comparing one run after a gentle finish and another at a checkpoint with a higher learning rate therefore changes more than their size or token allowances.",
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
        note:'A cosine schedule after warmup. The vertical axis shows relative learning rate. The paper measured the resulting losses separately.'
      },
      after:'At the same stopping point the two schedules leave 10% and 55% of their peak rates. Hoffmann and colleagues trained runs of different planned lengths. This let short runs finish with small updates too.'
    },
    {
      heading:'Try five ways to spend one budget',
      text:"Go back to our rectangle. A very small model can read plenty but may lack the capacity to represent the patterns. A very large model has room to learn them but may see too few examples.\nTry five toy runs at the same cost. The vertical coordinate shows the penalty after training. If you can find higher losses on both sides of a low point, you have evidence for a useful size range.\n\nCalculate two equal-cost allocations with the rounded formula. One billion parameters with 20 billion tokens costs about 1.2 × 10²⁰ operations. Two billion parameters with ten billion tokens costs the same. Only measuring prediction loss tells you whether the extra capacity was worth the ten billion examples it displaced.",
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
        note:'Five invented outcomes illustrate an equal-compute or IsoFLOP comparison. Every pair costs about 1.2 × 10²⁰ floating-point operations.'
      },
      after:'The team ran over 400 models across many budgets. Three analyses of those runs pointed to a similar way to grow the two sides of the rectangle.'
    },
    {
      heading:'How does the best rectangle grow?',
      text:"Start at one billion parameters and 20 billion tokens. The first analysis predicts that multiplying compute by four lets you double both sides. Multiply by nine and you can triple them. The square root appears because both sides consume the budget together.\nCompare this with the earlier Kaplan estimate, which puts a larger share of extra work into the model. Keep both rules anchored to the same invented starting point.\n\nIn the toy baseline there are 20 token presentations for every parameter. Three billion parameters and 60 billion presentations still give 20 per parameter. A rule that grows model size faster lets that ratio fall. Even if the two rules match today, they can disagree sharply farther from the starting budget.",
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
        note:'Table 2 exponents on a shared example. White squares mark the starting allocation. Width encodes parameter count and height encodes tokens, each relative to its own starting value.'
      },
      after:'This rule describes how the optimum moves with extra compute. The starting ratio matters too. Equal growth alone cannot tell you the initial number of tokens per parameter.'
    },
    {
      heading:'Put the prediction to a large-scale test',
      text:"The three estimates placed the best model for Gopher’s budget somewhere around 40–70 billion parameters. The team chose the high end and trained Chinchilla on 1.4 trillion tokens. It has one quarter as many parameters as Gopher.\nWould an advantage in next-token training carry over to exam questions? Compare five-example prompts across 57 subjects on the Massive Multitask Language Understanding benchmark, or MMLU. Then switch to a subject where the pattern reverses.\n\nThe five demonstration questions provide examples in text. They do not retrain the model. If taking one exam subject as evidence, name it and compare both models under the same setup. The subject where Gopher does better is a reminder that a better aggregate does not imply a win on all 57.",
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
        note:'Table 6 reports the aggregate. Table A6 supplies the two individual subjects. The full width of a bar is 100%.'
      },
      after:'Chinchilla led on 51 subjects, tied on two and trailed on four. The run shows the value of revisiting how a budget is spent. The optimizer, data mixture and tokenizer changed too, so we cannot assign every point of improvement to size and token count alone.'
    }
  ],
  takeaway:'Across the tested training budgets, growing model size and token count together gave better use of extra computation than directing most of it toward parameters.',
  check:{question:'A one-billion-parameter model has a good allocation at 20 billion tokens. You now have nine times the compute but only twice the usable text. Can you follow equal growth in one pass?',answer:"Tripling both sides would need three billion parameters and 60 billion tokens. You have only 40 billion distinct tokens. Repeating text changes the experiment. The scaling runs did not establish that another pass is worth the same as fresh data.\n\nUnder the simplified cost rule, pairing 40 billion tokens with 4.5 billion parameters would spend the ninefold budget without repeats. That is a feasible allocation under the example’s cap. The paper’s unconstrained recipe does not establish that this is the best constrained allocation."}
}
