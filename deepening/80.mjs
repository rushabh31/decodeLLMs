export default {
  reading:{
    title:'ALiBi visual walkthrough and implementation notes',
    url:'https://github.com/ofirpress/attention_with_linear_biases',
    lesson:'Read the illustrated bias matrix row by row. Compare its fixed linear penalty with the evaluation windows below, which change which earlier tokens are even available to receive a score.'
  },
  sections:[
    {
      heading:'Compare the histories visible to the same prediction',page:23,ref:'Appendix B.1 · Figure 10',
      text:"Nonoverlapping evaluation restarts the context at chunk boundaries. Sliding evaluation can preserve earlier history for those same target tokens. Step through an invented four-token context with a boundary just before “then.” The split scheme gives almost no prior context there. The overlapping scheme can include “all heard claps” just before the same target. This comparison separates length from boundary position.\nCompare the two frames that score “then.” They use the same target with different preceding words available. More complete history can improve its prediction without changing any of the language model’s learned parameters.",
      figure:{
        label:'Evaluation case',min:1,max:4,step:1,value:2,h:238,
        alt:'One outline shifts across eight token chips as fixed chunks and sliding windows give different histories.',
        note:'The target chip is marked in gold. This is a drawing of context availability, before query-key attention weights are computed.',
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
      after:'A model can look better on a longer chunk simply because fewer predictions have nearly empty histories. Sliding control lets researchers examine gains from earlier text more directly.'
    },
    {
      heading:'Compare distance penalties across heads',page:5,ref:'§3 · Geometric slopes',
      text:"For eight heads the authors use slopes from 1/2 to 1/256 in powers of two. The three example heads here use 1/2, 1/32, and 1/256. A token eight steps away receives penalties of 4, 0.25, and 0.03125 respectively. The steep head sharply discounts distant raw scores, while the gentlest can give an older match a meaningful chance to win when its learned score is strong.\nValues in the bars are amounts removed from the original score. A larger positive bar therefore gives the older token a greater disadvantage. Compare the steep and gentle heads at the same distance before changing the number of steps.",
      figure:{
        label:'Distance from query',kind:'bars',names:['Slope 1/2','Slope 1/32','Slope 1/256'],
        frames:[[1,.0625,.0078125],[2,.125,.015625],[4,.25,.03125]],
        captions:['At distance two, the steep head removes one point and the gentle heads remove less.','At distance four, each penalty doubles because the bias is linear.','At distance eight, the steep head removes four points while the gentlest removes about 0.031.'],
        note:'Values are the nonnegative magnitudes subtracted from the raw scores. The head slopes are fixed before training.'
      }
    },
    {
      heading:'Hold work constant when comparing position schemes',page:15,ref:'Appendix A · Table 1',
      text:"The authors report training and inference speed and memory under several positional methods. A toy contrast exposes an important comparison. When both models use length 2,048, a different positional mask can change implementation costs slightly. When one trains at length 1,024 and reaches similar evaluation quality, the shorter training sequences also change the amount of work per example. Neither comparison alone supports a claim that ALiBi makes attention asymptotically cheaper.\nThe first setup isolates equal lengths, while the second also changes the amount of token-pair work. When trying to explain a speed result, note both changes before attributing the entire difference to how position is represented.",
      figure:{
        label:'Comparison setup',kind:'bars',names:['Baseline','ALiBi'],
        frames:[[2048,2048],[2048,1024],[1024,1024]],
        captions:['Equal length offers a direct comparison of positional method overhead.','A shorter ALiBi training sequence also changes the amount of sequence work.','Matching both at the shorter length removes the length difference again.'],
        note:'Bars show input lengths for design comparisons, not measured memory or speed. Standard attention still considers a growing pairwise grid.'
      }
    },
    {
      heading:'See why acceptable perplexity is not a perfect recall score',page:24,ref:'Appendix B.2 · Extrapolation Reduces the Early Token Curse',
      text:"Perplexity averages next-token losses. In an invented passage with many routine words and one key reference, a model that predicts the routine words confidently can have a good mean even if it misses the reference. Reducing early-window penalties can likewise improve the overall mean without making retrieval across the full history reliable. This distinction matters when evaluating long-context language modeling or extracting one fact.\nAdd the four losses and divide by four to get 0.9. That mean is compatible with a loss of three on the critical clue. A retrieval task that focuses on that one clue would show a different picture.",
      figure:{
        label:'Toy loss profile',kind:'trace',names:['Word 1','Word 2','Word 3','Reference'],
        frames:[[.2,.3,null,null],[.2,.3,.1,null],[.2,.3,.1,3]],
        captions:['The first two routine predictions have losses of 0.2 and 0.3.','A third routine prediction is also easy, with loss 0.1.','The one needed reference has loss 3 even with three easy tokens nearby.'],
        note:'The losses are invented. The average is 0.9 across all four tokens, masking how differently the model handles the reference.'
      }
    },
    {
      heading:'Compare extrapolation without changing the validation protocol',page:16,ref:'Appendix A · Table 2',
      text:"A fair positional-method reading compares models trained on the same length and evaluated on the same token slices. Table 2 reports results for models trained on length 512 at many validation lengths. Use the invented curves to interpret the pattern: both models can start at similar perplexity, then one might worsen when the window exceeds training length while another continues to improve.\nAt the first window both toy methods are tied. Their curves diverge only as the window extends beyond the training span. A fair comparison keeps evaluation slices and model setup consistent while making that length change.",
      figure:{
        label:'Validation window',kind:'bars',names:['Method A','Method B'],
        frames:[[20,20],[22,19],[27,18]],
        captions:['At the toy training-length validation setting, both methods score 20 perplexity.','The longer window now gives 22 for one method and 19 for the other.','Extending farther accentuates this toy divergence to 27 versus 18.'],
        note:'Values are invented to demonstrate reading a matched protocol. The cited table contains the actual WikiText-103 curves.'
      }
    }
  ]
};
