export default {
  reading:{
    title:'Introducing Gemini: Google’s most capable AI model yet',
    url:'https://blog.google/innovation-and-ai/technology/ai/google-gemini-ai/',
    lesson:'Compare the multimodal benchmark image with the article’s illustrated examples of mixed inputs. Then check how the report changes the MMMU result when it changes from one answer to aggregation.'
  },
  sections:[
    {
      heading:'Follow a majority decision over sampled answers',page:14,ref:'§5.2.1 · Table 8',
      text:"Gemini Ultra’s MMMU result is reported with pass@1 and with aggregation over 32 samples. These are two ways to use the same model. In an invented question about an axis, the observed votes arrive in order B, A, A, C, A. Reveal the samples to see why one response and an aggregated response can point to different options.\nLook at the case where B arrives before anything else. A single draw would report B. Counting five answers can favor A because it appears again, and the benchmark’s aggregate approach still requires extra model work.",
      figure:{
        label:'Answers sampled',min:1,max:5,step:1,value:3,h:252,
        alt:'New sampled answer chips appear across the top and the tally bars underneath grow for options A, B, and C.',
        note:'This five-sample toy example illustrates aggregation. The report’s Maj@32 row uses 32 samples.',
        draw(v,g){
          const draws=['B','A','A','C','A'];
          let s=g.text(320,33,'Which axis is logarithmic?',25);
          for(let i=0;i<5;i++)s+=g.tag(114+103*i,76,i<v?draws[i]:'…',i<v?'#d9caf9':'#f1edf8','#4935a0',82,42,23);
          ['A','B','C'].forEach((x,i)=>{
            const y=111+43*i,n=draws.slice(0,v).filter(a=>a===x).length;
            s+=g.text(115,y+26,x,24)+g.rect(146,y,345,36,'#f1ebf8',6)
              +g.rect(146,y,110*n,36,i===0?'#73c6b4':'#ad92df',6)+g.text(530,y+26,n,23);
          });
          return s;
        },
        readout(v){
          return ['One answer gives B one vote.','A and B are tied at one vote each.','A leads two votes to one.','A leads with two votes, while B and C each have one.','A has three votes and an outright majority of the five samples.'][v-1];
        }
      },
      after:'Aggregation uses additional inference and can reduce some sample variation. Shared mistakes can still lead several independent draws toward the same wrong answer.'
    },
    {
      heading:'Read the MMMU result across subjects',page:14,ref:'§5.2.1 · Table 8',
      text:"Table 8 gives Gemini Ultra’s one-sample MMMU percentages separately by discipline. The report lists 70.0% in Art and Design, 48.0% in Science, and 47.1% in Technology and Engineering. A benchmark can mix chart reading, contextual facts, and calculation; the combined score will depend on how the test allocates questions. These three values stay within one reported inference protocol and make the subject differences visible.\nCompare the three subject bars under the same one-sample rule. A gap in accuracy can reflect different mixes of visual reading and disciplinary knowledge. The overall percentage does not tell you every domain has similar coverage.",
      figure:{
        label:'Disciplines shown',kind:'bars',names:['Art & Design','Science','Engineering'],
        frames:[[70,0,0],[70,48,0],[70,48,47.1]],
        captions:['Art and Design gives 70.0% for Gemini Ultra at pass@1.','The Science subset gives 48.0% for the same system.','Technology and Engineering gives 47.1% under the same one-sample setting.'],
        note:'The final bar abbreviates the report’s Technology and Engineering label. These percentages summarize different question sets.'
      }
    },
    {
      heading:'Follow a video question through time',page:16,ref:'§5.2.2 · Table 10',
      text:"Video understanding can require ordering observations. For an invented clip of a pendulum, a frame shows it at the left, then a frame at the center, then a frame at the left again. One visible frame cannot establish the direction of motion. Compare adjacent representations as well as the repeated endpoints. The report evaluates video tasks including question answering on multiple frames and treats video as a distinct modality.\nA first frame and a later frame can reveal a change in position without showing the complete trajectory. The third frame makes the return visible. Be cautious about claiming an exact path or intervening event unless the clip supplies that evidence.",
      figure:{
        label:'Video frames present',kind:'tokens',names:['Left','Center','Left again','Answer'],
        frames:[[2,0,0,0],[2,2,0,1],[2,2,2,4]],
        captions:['The first image locates the pendulum at the left edge of its path.','The second suggests motion toward the center after the first observation.','A third frame back at the left shows a return between observed moments.'],
        note:'The frame sequence is invented. Actual video benchmarks use different protocols and can test other capabilities.'
      }
    },
    {
      heading:'Use common visual cues to align audio events',page:19,ref:'§5.2.5 · Table 13',
      text:"The report demonstrates an exchange where audio and images provide complementary information. For a toy science setup, an image shows three unlabelled beakers, while a narrator says the one next to the red stand was warmed. A reader must link a location from the image to a short spoken condition. A transcript might preserve the words, but by itself it does not identify which beaker has the red stand beside it.\nThe words “next to the red stand” provide a rule for picking a beaker. The picture identifies which one satisfies it. Either input alone leaves part of the conclusion unresolved even if both are individually easy to read.",
      figure:{
        label:'Evidence combined',kind:'tokens',names:['Image','Speech','Location','Answer'],
        frames:[[2,0,1,0],[2,2,1,0],[2,2,2,4]],
        captions:['The image gives three candidate beakers and a visible red stand.','The spoken clue says the warmed beaker is next to the stand.','Associate that clue with the beaker immediately beside the visible stand.'],
        note:'This is an invented example of joint evidence. Table 13 provides a qualitative multi-turn audio-visual exchange.'
      }
    },
    {
      heading:'Separate claiming an answer from getting it right',page:12,ref:'§5.1.6 · Table 6',
      text:"The factuality section considers inaccuracy, attribution, and model hedging. For an invented batch of ten factual questions, a cautious model may attempt seven and answer six correctly. A bolder model may attempt all ten and answer seven correctly. The bolder model provides one more correct answer, while its error rate among answered questions is higher. When a report changes coverage, its accuracy denominator matters.\nCount correct answers out of every attempt and then out of all ten questions. The cautious setting can look better on the answered subset and still leave more of the batch unresolved. Reporting both rates helps interpret a change in hedging.",
      figure:{
        label:'Answering policy',kind:'shares',names:['Correct','Incorrect','Hedged'],
        frames:[[6,1,3],[7,3,0],[5,0,5]],
        captions:['The cautious toy policy answers six correctly, one incorrectly, and hedges three.','The bolder policy answers all ten with three mistakes.','A stricter policy gives five correct answers and hedges on the other five.'],
        note:'The toy outcomes demonstrate a denominator choice. The report’s factuality measures use particular evaluation criteria and samples.'
      }
    }
  ]
};
