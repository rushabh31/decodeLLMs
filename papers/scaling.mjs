export default {
  id:'scaling',title:'Scaling Laws for Neural Language Models',authors:'Jared Kaplan, Sam McCandlish et al.',year:2020,
  source:'https://arxiv.org/abs/2001.08361v1',
  intro:'You have enough computing time to train a model with 100 million parameters on a billion tokens. Would doubling its size make it a better reader if you had to stop halfway through the text?',
  sections:[
    {
      heading:'First decide what “better” means',
      text:"Hide the end of “She poured the tea into a …” and reveal the actual next token, “cup”. One model gave it a 25% chance. Another gave it 50%. How much credit should each receive?\nA **token** is a unit of text, sometimes only part of a word. The paper scores each prediction by its surprise, −ln p, where p is the probability assigned to the token that actually appeared. The natural logarithm gives units called nats. Being confidently wrong is expensive.\n\nAt 25%, the surprise is −ln(0.25) = ln 4, or about 1.39. At 50%, it is ln 2, or about 0.69. A natural logarithm asks what power of e gives a number. These two penalties differ by ln 2 because we doubled the probability of the word that actually appeared.",
      figure:{
        h:232,label:'Probability given to “cup” (%)',min:5,max:100,step:5,value:25,
        alt:'A cup fills with the probability assigned to the correct token. The surprise bar shrinks as that probability increases.',
        draw(v,g){
          const {text,rect,path,line}=g
          return text(320,30,'She poured the tea into a …',25)
            +path('M172 89C244 66 244 157 172 154','#235cb4',6)
            +rect(49,70,125,110,'#dceaff',6)
            +rect(49,180-1.1*v,125,v*1.1,'#235cb4',4)
            +line(31,185,192,185,'#235cb4',5)+text(111,218,'cup',24)
            +text(433,88,'Surprise in nats',24)
            +rect(261,112,344,35,'#eee8ff',5)+rect(261,112,-Math.log(v/100)*114,35,'#6141c8',5)
            +text(433,190,(-Math.log(v/100)).toFixed(3),26,'#4935a0')
        },
        readout:v=>'A probability of '+v+'% costs '+(-Math.log(v/100)).toFixed(3)+' nats for this token. Doubling a probability cuts the cost by about 0.693 nats.',
        note:'A toy prediction. The bar starts at zero and spans about three nats. The filled cup shows the probability of the observed word.'
      },
      after:'Average that surprise over tokens in held-out text. This is the **test loss**. Lower is better. It rewards better probability assignments even when two models make the same first choice.'
    },
    {
      heading:'Buy a larger model or read farther?',
      text:"A parameter is a number the model learns. More parameters mean more arithmetic for every token processed. For these dense Transformers the authors estimate about six floating-point operations per non-embedding parameter per training token.\nOur starting budget is 6 × 100 million × 1 billion = 600 quadrillion operations. Spend the same amount with a different shape. The rectangle should keep its area.\n\nGive the model 200 million parameters. There is now room to process about 500 million tokens, so 6 × 200 million × 500 million gives the same estimate. The count is for token presentations. Reading a 250-million-token collection twice uses the same budget in this approximation as reading 500 million distinct tokens once.",
      figure:{
        h:291,label:'Parameters in millions',min:50,max:200,step:10,value:100,
        alt:'As the rectangle gets wider for a larger model, its height falls to keep total training work constant.',
        draw(v,g){
          const {text,rect,line}=g
          let w=v*2.15,h=10000/v
          return text(320,29,'Constant training work',24)
            +rect(171,239-h,w,h,'#e6ddff',4,'#6141c8',3)
            +line(171,39,171,239)+line(171,239,612,239)
            +text(85,239-h/2-4,(100/v).toFixed(2)+'B',23,'#235cb4')
            +text(85,239-h/2+22,'tokens',22)
            +text(363,277,v+'M parameters',24,'#4935a0')
        },
        readout:v=>'At '+v+' million parameters, the same budget buys '+(100/v).toFixed(2)+' billion token presentations.',
        note:'A fixed-area calculation using the approximation in §2.1. Repeated tokens consume training work even if they bring no new text.'
      },
      aside:{title:'Why a factor of six?',formula:'C ≈ 6 × N × B × S',body:'For the main weight matrices, one forward pass uses roughly one multiply and one addition per weight per token. Computing gradients costs roughly twice that forward work. B is tokens per batch and S is the number of updates. This estimate omits embeddings and a cost that grows with context length.',ref:'Table 1 · §2.1'}
    },
    {
      heading:'Give the larger model enough time first',
      text:"To see what size alone buys, temporarily lift the budget. Imagine that both models have abundant text and can train until further updates barely help. Kaplan and colleagues found a surprisingly simple relationship. Doubling the weight count multiplied the fitted loss by about 0.95.\nThis is a **power law**. The same proportional increase in size predicts the same proportional change in loss. Try doubling again. Do you save the same number of nats?\n\nIf the fitted loss starts at 3.00, one doubling brings it to about 2.85. Another brings it to about 2.71. The first improvement is 0.15 nats and the second is roughly 0.14. A 5% improvement is a fraction of the old loss, so its absolute size gets smaller as the old loss falls.",
      figure:{
        h:245,label:'Doublings from 100 million parameters',min:0,max:3,step:1,value:1,
        alt:'Four dots trace decreasing fitted loss at 100, 200, 400 and 800 million parameters. The selected dot shows the next size.',
        draw(v,g){
          const {text,circle,line}=g
          let s=text(320,28,'Fitted loss in nats per token',24)
          for(const n of [2.4,2.6,2.8]){
            const y=181-(n-2.4)*280
            s+=line(87,y,598,y,'#d7d8e8',2)+text(52,y+7,n,21)
          }
          for(let i=0;i<4;i++){
            const x=130+i*143,y=181-(Math.pow(8.8e5/2**i,.076)-2.4)*280
            if(i===v)s+=line(x,y,x,196,'#00796e',3)
            s+=circle(x,y,i===v?11:8,i===v?'#00796e':'#fff',i===v?'#00796e':'#6141c8',3)+text(x,228,100*2**i+'M',22)
          }
          return s
        },
        readout:v=>'The parameter-only fit predicts '+((8.8e5/2**v)**.076).toFixed(3)+' nats.',
        note:'Equation 1.1 evaluated at four illustrative sizes. The vertical scale starts near 2.4 to show small changes. The dots are fit predictions.'
      },
      after:'The absolute saving shrinks. This prediction assumes enough time and data. Our larger model only gets half as many token presentations at the original budget.'
    },
    {
      heading:'A small library can hide the gain',
      text:"Suppose we can collect only a small sample of text. Reading it repeatedly can improve predictions on that sample while leaving new text difficult. The authors stop each run when its held-out loss stops improving. Then they compare it with a model of the same size given much more data.\nFor a 100-million-parameter model, expand the library. Watch the gap between the best fitted loss on limited data and the estimate with virtually unlimited data.\n\nAt first, another chapter can teach patterns that recur in many places. Another pass through the same chapter supplies the same examples. Monitoring held-out text shows whether those extra updates still help elsewhere. When the gap nearly disappears, the model is approaching what the fit predicts for this size with plenty of distinct data.",
      figure:{
        h:199,label:'Distinct training tokens in billions',min:1,max:20,step:1,value:2,
        alt:'A fixed baseline marks the fitted loss with unlimited data. A marker on a common scale approaches it as the data supply grows.',
        draw(v,g){
          const {text,circle,line}=g
          const l=(6.4e5**(.076/.103)+18000/v)**.103,b=6.4e5**.076,x=n=>64+(n-2.7)*1250
          let s=text(320,30,'Held-out loss in nats per token',23)+line(64,101,576,101)
          for(let i=0;i<5;i++)s+=text(64+i*125,139,(2.7+.1*i).toFixed(1),22)
          return s+line(x(b),76,x(b),115,'#00796e',4)+circle(x(l),101,10,'#6141c8')+text(320,181,'Vertical tick = unlimited-data fit',21,'#00796e')
        },
        readout:v=>'The joint fit predicts '+((6.4e5**(.076/.103)+18000/v)**.103).toFixed(3)+' nats, compared with '+(6.4e5**.076).toFixed(3)+' in the large-data limit.',
        note:'Section 4 and Table 2. This calculation uses the joint fit, whose constants differ slightly from the preceding one-variable fit.'
      }
    },
    {
      heading:'Return to the original budget',
      text:"Larger models took fewer examples to reach the same loss in these experiments. They also spent more arithmetic on each example. The authors looked for the model that reached the lowest loss at a given cost, then repeated the comparison at larger budgets.\nTheir 2020 estimate assigned most extra work to parameters. Suppose our starting allocation already lay on their best curve. If we could afford ten times the work, what size and reading budget would that imply?\n\nTen times the budget gives about 10^0.73 ≈ 5.4 times the parameters and 10^0.27 ≈ 1.9 times the tokens. Together those factors use the whole larger budget. Compare that plan with keeping the model fixed and spending all ten times on tokens. The fit favors the first under its experimental conditions.",
      figure:{
        h:233,label:'Multiple of the starting compute budget',min:1,max:10,step:1,value:10,
        alt:'Two bars begin at one times the starting allocation. The model-size multiplier grows faster than the number of tokens processed.',
        draw(v,g){
          const {text,rect,line}=g
          let s=text(320,32,'Multiples of the original allocation',24)
          for(let i=0;i<2;i++){
            const m=v**(i?.27:.73),y=87+i*77
            s+=text(91,y+8,i?'Tokens':'Parameters',22)+rect(180,y-17,330,34,'#efedf5',4)
              +rect(180,y-17,m*55,34,i?'#235cb4':'#6141c8',4)+text(573,y+8,m.toFixed(2)+'×',22)
          }
          return s+line(235,55,235,191,'#202238',2)+text(235,222,'1×',21)
        },
        readout:v=>'Starting at 100M parameters and 1B tokens gives about '+Math.round(100*v**.73)+'M parameters and '+(v**.27).toFixed(2)+'B tokens under this relative rule.',
        note:'Table 6 exponents applied to an invented baseline. Multiplying the two factors recovers the budget multiplier. This does not establish that our starting run was optimal.'
      },
      after:'At the original budget, doubling the model cuts the token allowance in half. The size-only fit cannot tell us which run wins. We need their learning curves under comparable training schedules. A later study, Chinchilla, found a different allocation when it varied those schedules and training lengths.'
    }
  ],
  takeaway:'A scaling law estimates how loss changes under specific constraints, so check which resource actually limits the next run.',
  check:{question:'A team doubles both parameter count and tokens per update, keeping the number of updates fixed. Does that use twice the compute? Can it claim the parameter-only loss improvement?',answer:"The estimate 6NBS grows fourfold. Nothing here shows that either run reached convergence or had enough distinct text. The predicted 5% loss reduction for doubling N relies on those conditions.\n\nFor example, 100 million parameters, 1,000 tokens per update and 10,000 updates process 10 million tokens. Doubling both numbers makes the 20 million processed tokens each cost twice as much. A fourfold bill alone tells us no measured test loss."}
}
