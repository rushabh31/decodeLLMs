export default {
  id:'scaling',title:'Scaling Laws for Neural Language Models',authors:'Jared Kaplan, Sam McCandlish et al.',year:2020,
  source:'https://arxiv.org/abs/2001.08361v1',
  intro:"A larger model can remember more patterns, and more text can give it more chances to discover them. The paper measures these changes separately before asking how to spend a fixed amount of work.",
  sections:[
    {
      heading:"What does a better prediction cost in loss?",
      text:"The next piece of text in “She poured the tea into a …” is “cup.” At 25% the model finds that answer more surprising than at 50%. To make a penalty that falls with the chance, use the negative natural logarithm. This asks how far below certainty the chance lies on a logarithmic scale based on the number e, about 2.72. The penalties are about 1.39 and 0.69, measured in units called **nats**. Doubling the chance of “cup” cuts the cost by ln 2 even when another word is still the top guess.",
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
        note:"Invented prediction for one observed token. The loss scale starts at zero."
      },
      after:"Average this surprise over held-out token positions to get test loss. Lower values correspond to better probability assignments on the measured text."
    },
    {
      heading:"How many tokens fit beside 200M weights?",
      text:"Every token, or piece of text read by the model, takes more calculation when the model has more adjustable numbers, called weights. The paper’s rough estimate gives six operations per number per piece read, leaving out the initial lookup tables. At 100 million numbers and one billion pieces, that gives 6 × 10⁸ × 10⁹ = 6 × 10¹⁷ operations. Double the number of model settings to 200 million and the same budget covers about half a billion pieces. Reading a 250-million-piece collection twice reaches that count but does not double the amount of different material.",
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
        note:"Make the program bigger and check how much less it can read for the same work. Rereading one piece counts as another visit."
      },
      aside:{title:'Why a factor of six?',formula:'C ≈ 6 × N × B × S',body:"A forward pass uses roughly a multiply and an add per weight per token. Gradients cost about twice the forward pass. N counts non-embedding weights, B is tokens in a batch and S is updates. The estimate 6NBS omits embeddings and context-dependent attention work.",ref:'Table 1 · §2.1'}
    },
    {
      heading:"What does a model-size slope assume?",
      text:"First compare model sizes when the amount of text and time to practice are plentiful. That makes the number of adjustable settings the main limit in the fitted experiment. Equation 1.1 predicts that doubling non-embedding parameters multiplies loss by about 0.95. From 100 million parameters, the fit gives 2.830 nats per token. Doubling to 200 million gives 2.685, then 400 million gives 2.547. The **power law** gives similar proportional rate changes as size grows, while the absolute saving in nats gets smaller.",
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
        note:"Invented starting sizes evaluated with Equation 1.1’s fitted exponent. The vertical axis is zoomed near the relevant loss values."
      },
      after:"A larger model at constant compute does not necessarily meet the stated conditions. It can see fewer tokens or stop before convergence."
    },
    {
      heading:"What changes when the data library runs out?",
      text:"Return to a 100-million-parameter model and vary how many distinct tokens are available. A second pass over the same text may improve training predictions without giving the model more evidence about other documents. The authors look at the best held-out loss before overfitting and fit how the gap to abundant data depends on model and dataset size.\nTry expanding the library at fixed size. The fitted penalty shrinks. This is a different experiment from allocating a fixed number of operations to different nominal model sizes.",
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
        note:"Computed values from the joint fit in §4 and Table 2. Its constants differ slightly from the single-variable fit."
      }
    },
    {
      heading:"How did Kaplan’s fit divide extra compute?",
      text:"Find the run with the lowest measured loss under a compute budget. The authors use their learning-curve fits to estimate which model sizes and schedules reach that frontier. For ten times the original compute, Table 6’s exponents imply about 10^0.73 ≈ 5.4 times the weights and 10^0.27 ≈ 1.9 times the tokens. Multiplying the factors gives ten. The recipe assumes the baseline already lies on the estimated frontier.\nLarger models can reach an intermediate loss in fewer examples, while each example is more expensive. The later Chinchilla study varies training lengths and schedules differently and finds a more balanced split.",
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
        note:"Reported Table 6 exponents applied to an invented starting allocation."
      },
      after:"The parameter-only curve cannot determine the winner of two training runs with the same bill. Compare their actual held-out loss at the respective schedule endpoints."
    }
  ],
  takeaway:"The curves estimate how the next-word score changes with the program’s size, amount of reading and work. Use one only where the setup is close to that of the study that measured it.",
  check:{question:"You double parameters and tokens per update while keeping updates fixed. What happens to approximate cost? Can you claim the loss predicted by the size-only curve?",answer:"The 6NBS estimate gives four times the work because N and B each double. A size-only loss comparison assumes enough distinct text and training to approach the size-limited curve. The changed allocation alone provides no measured loss."}
}
