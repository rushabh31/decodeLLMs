export default {
  reading:{
    title:'ALiBi visual walkthrough and implementation notes',
    url:'https://github.com/ofirpress/attention_with_linear_biases',
    lesson:'Read the illustrated bias matrix row by row. Compare its fixed linear penalty with the evaluation windows below, which change which earlier tokens are even available to receive a score.'
  },
  sections:[
    {
      heading:'Compare the histories visible to the same prediction',page:23,ref:'Appendix B.1 · Figure 10',
      text:"The fixed blocks contain ‘we all heard claps’ and ‘then curtain fell slowly.’ Scoring ‘then’ at the second block’s start leaves no preceding tokens. Slide a four-token scoring window and it can see ‘all heard claps’ before the same target.",
      figure:{
        label:'Evaluation case',min:1,max:4,step:1,value:2,h:238,
        alt:'One outline shifts across eight token chips as fixed chunks and sliding windows give different histories.',
        note:"The sentence is invented. The gold chip is the target, not a key visible for predicting itself.",
        draw(v,g){
          const words=['we','all','heard','claps','then','curtain','fell','slowly'];
          const frames=[[0,3,3],[4,7,4],[1,4,4],[3,6,6]];
          const [a,b,t]=frames[v-1];
          let s=g.text(320,31,['First four-token block','Second four-token block','Slide to retain history','Slide for a later target'][v-1],24);
          words.forEach((word,i)=>{
            const x=54+i*76,inside=i>=a&&i<=b;
            s+=g.tag(x,101,word,i===t?'#ffd488':inside&&i<t?'#e1d2fb':'#f1eef6',inside?'#40316a':'#666477',69,47,18);
          });
          s+=g.rect(15+a*76,70,78+(b-a)*76,62,'none',7,'#6f50c7',3);
          const history=t-a;
          return s+g.tag(320,187,history+' earlier '+(history===1?'token':'tokens')+' available','#cef0e5','#146758',382,52,24);
        },
        readout(v){
          return ['A fixed window scores claps using we, all, and heard as three earlier tokens.','A fixed boundary before then gives it zero earlier tokens.','A sliding window scores the same then with three earlier tokens now available.','A later sliding window scores fell with claps, then, and curtain available as history.'][v-1];
        }
      },
      after:"A changed chunk boundary changes what the model receives. Comparing the same token under both windows isolates that variable before studying attention weights."
    },
    {
      heading:'Compare distance penalties across heads',page:5,ref:'§3 · Geometric slopes',
      text:"At distance two, the 1/2, 1/32, and 1/256 heads remove 1, 0.0625, and 0.0078125. Doubling distance doubles every penalty. At distance eight the steep head removes four points, while the shallowest removes 0.03125.\n\nDifferent positions create different offsets within each head, and the head’s raw content comparisons also matter. A gentle bias only preserves a distant key’s chance to compete.",
      figure:{
        label:'Distance from query',kind:'bars',names:['Slope 1/2','Slope 1/32','Slope 1/256'],
        frames:[[1,.0625,.0078125],[2,.125,.015625],[4,.25,.03125]],
        "captions": [
          "At two steps the steepest penalty is 1.",
          "At four steps every penalty doubles.",
          "At eight steps the steepest loses 4 and the gentlest loses about 0.031."
        ],
        note:"These are toy penalties using slopes from the paper."
      }
    },
    {
      heading:'Hold work constant when comparing position schemes',page:15,ref:'Appendix A · Table 1',
      text:"Compare two training recipes with 2,048 tokens in both. Now use 1,024 for ALiBi and leave the baseline at 2,048. The latter comparison tests the complete shorter-training recipe. Change both to 1,024 to compare the positional approach without the training-length difference.\n\nFor an efficiency claim describe whether the training goal was matched quality, equal updates, or equal tokens. Those can put different amounts of sequence work in each run.",
      figure:{
        label:'Comparison setup',kind:'bars',names:['Baseline','ALiBi'],
        frames:[[2048,2048],[2048,1024],[1024,1024]],
        "captions": [
          "Start with equal 2,048-token training sequences.",
          "Shorten only ALiBi to 1,024.",
          "Compare both with 1,024-token training sequences."
        ],
        note:"The bars give sequence lengths. Appendix A reports system throughput and memory separately."
      }
    },
    {
      heading:'See why acceptable perplexity is not a perfect recall score',page:24,ref:'Appendix B.2 · Extrapolation Reduces the Early Token Curse',
      text:"Three routine toy losses are 0.2, 0.3, and 0.1. The loss at a specific reference is 3. The average of all four is 0.9, which says more about all four predictions together than how likely the reference was on its own.\n\nA quality claim about retrieving an exact clue needs measurements on tasks where that clue determines correctness.",
      figure:{
        label:'Toy loss profile',kind:'trace',names:['Word 1','Word 2','Word 3','Reference'],
        frames:[[.2,.3,null,null],[.2,.3,.1,null],[.2,.3,.1,3]],
        "captions": [
          "Show two routine losses, 0.2 and 0.3.",
          "Add another easy prediction of loss 0.1.",
          "The critical reference has loss 3."
        ],
        note:"The four losses are invented and use natural log units."
      }
    },
    {
      heading:'Compare extrapolation without changing the validation protocol',page:16,ref:'Appendix A · Table 2',
      text:"At the original length two toy methods both have perplexity 20. A longer validation window gives 22 and 19. Extend farther and the scores diverge to 27 and 18. Since lower is better, changing only length exposes the difference.\n\nUse the same document set, window handling and scoring targets before attributing a difference to extrapolation.",
      figure:{
        label:'Validation window',kind:'bars',names:['Method A','Method B'],
        frames:[[20,20],[22,19],[27,18]],
        "captions": [
          "Start with a 20–20 tie.",
          "A longer window produces 22 versus 19.",
          "The farthest length gives 27 versus 18."
        ],
        note:"These numbers are illustrative. Appendix A reports actual perplexities across validated lengths."
      }
    }
  ]
};
