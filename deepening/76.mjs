export default {
  reading:{
    title:'Introducing Gemini: Google’s most capable AI model yet',
    url:'https://blog.google/innovation-and-ai/technology/ai/google-gemini-ai/',
    lesson:'Compare the multimodal benchmark image with the article’s illustrated examples of mixed inputs. Then check how the report changes the MMMU result when it changes from one answer to aggregation.'
  },
  sections:[
    {
      heading:'Follow a majority decision over sampled answers',page:14,ref:'§5.2.1 · Table 8',
      text:"The response draws are B, A, A, C, A. A single run gives B. Draw two ties A and B, and after draw three A leads. By draw five it has three of five votes. Table 8 reports the Gemini Ultra MMMU result both with one response and with aggregation across 32.",
      figure:{
        label:'Answers sampled',min:1,max:5,step:1,value:3,h:252,
        alt:'New sampled answer chips appear across the top and the tally bars underneath grow for options A, B, and C.',
        note:"The five draws are invented. The report calls its protocol Maj@32.",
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
      after:"Voting uses more inference and can absorb some variation between draws. If several answers make the same visual mistake, the vote can favor it too."
    },
    {
      heading:'Read the MMMU result across subjects',page:14,ref:'§5.2.1 · Table 8',
      text:"Gemini Ultra’s pass@1 accuracy in Table 8 is 70.0% in Art and Design, 48.0% in Science, and 47.1% in Technology and Engineering. Keeping the model and sampling protocol fixed lets you see how results vary with the discipline.\n\nEach category tests different questions. A low score alone does not reveal whether visual interpretation, disciplinary facts, or calculation is the source of most errors.",
      figure:{
        label:'Disciplines shown',kind:'bars',names:['Art & Design','Science','Engineering'],
        frames:[[70,0,0],[70,48,0],[70,48,47.1]],
        "captions": [
          "Art and Design scores 70.0%.",
          "Science scores 48.0%.",
          "Technology and Engineering scores 47.1%."
        ],
        note:"These are measured one-response percentages. Engineering is an abbreviated axis label."
      }
    },
    {
      heading:'Follow a video question through time',page:16,ref:'§5.2.2 · Table 10',
      text:"Look at the pendulum at the left, then at the center, and then at the left again. From the first still you can locate it. Two views establish a change in location. The third establishes a return at a later observation without showing the exact trajectory between the sampled frames.\n\nPreserve the ordering of the frames when evaluating video reasoning. A shuffle can destroy the direction cue while leaving every individual object recognizable.",
      figure:{
        label:'Video frames present',kind:'tokens',names:['Left','Center','Left again','Answer'],
        frames:[[2,0,0,0],[2,2,0,1],[2,2,2,4]],
        "captions": [
          "The first frame locates the pendulum on the left.",
          "A second frame puts it at the center.",
          "A third frame shows it back on the left."
        ],
        note:"These video positions are invented. Table 10 reports benchmarks for video understanding."
      }
    },
    {
      heading:'Use common visual cues to align audio events',page:19,ref:'§5.2.5 · Table 13',
      text:"The image shows three beakers and a red stand. The narrator says the warmed one sits by the stand. Read the phrase as a selector and use the visual location to identify the beaker. Only the combination makes a conclusion possible in this example.\n\nA transcript preserves the selector, and the image grounds it. If either is ambiguous, the response should say what remains unresolved.",
      figure:{
        label:'Evidence combined',kind:'tokens',names:['Image','Speech','Location','Answer'],
        frames:[[2,0,1,0],[2,2,1,0],[2,2,2,4]],
        "captions": [
          "Locate the red stand in the image.",
          "Use the spoken description to decide which spatial relation matters.",
          "Name the beaker immediately next to the stand."
        ],
        note:"The beakers are invented. The report’s audio-visual exchange is qualitative."
      }
    },
    {
      heading:'Separate claiming an answer from getting it right',page:12,ref:'§5.1.6 · Table 6',
      text:"Out of ten questions, one toy policy gives six correct answers in seven attempts and another gives seven in ten. Its attempted accuracy falls from 6/7 to 7/10 even as the number answered correctly grows. A third policy attempts five and gets all five right.\n\nReport accuracy among attempted answers alongside coverage. Both numbers are needed to compare a policy that always responds with one that sometimes hedges.",
      figure:{
        label:'Answering policy',kind:'shares',names:['Correct','Incorrect','Hedged'],
        frames:[[6,1,3],[7,3,0],[5,0,5]],
        "captions": [
          "6 correct, 1 incorrect, 3 hedged.",
          "7 correct, 3 incorrect, none hedged.",
          "5 correct, none incorrect, 5 hedged."
        ],
        note:"The counts illustrate denominators and are not the report’s factuality scores."
      }
    }
  ]
};
