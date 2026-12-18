export default {
  reading:{
    title:'DeepSeek Coder · data creation and pretraining walkthrough',
    url:'https://github.com/deepseek-ai/DeepSeek-Coder',
    lesson:'Follow the data creation pipeline into the pretraining diagram. The walkthrough here isolates how the chosen deduplication unit can preserve the files a training example depends on.'
  },
  sections:[
    {
      heading:'Deduplicate without breaking a chain of imports',page:5,ref:'§2.3 · Repo-Level Deduplication',
      text:"DeepSeek-Coder groups code at repository level before near-deduplication to retain whole project structure. In this invented dataset, two copies of a small project both import a utility file. A file-level rule might keep the utility under the first project and leave the second project’s context incomplete. A repository-level rule can eliminate the near-copy while leaving one self-contained example.\nIn the middle view, the missing utility matters because the application still imports it. Keeping the remaining file from that project does not repair the relationship. The complete project retained in the last view offers both ends of the import.",
      figure:{
        label:'Dataset snapshot',min:1,max:3,step:1,value:2,h:242,
        alt:'Two rows of related project files appear, with a duplicated utility removed in one scenario and an entire project removed in the other.',
        note:'These are simplified deduplication outcomes. The real pipeline uses near-duplicate detection over concatenated repository examples.',
        draw(v,g){
          let s=g.text(320,32,['Collected projects','File-level example','Repo-level example'][v-1],26);
          ['Project A','Project B'].forEach((row,i)=>{
            const y=82+i*86, retained=v!==3||i===0, utility=retained&&(v!==2||i===0);
            s+=g.text(105,y+9,row,22)+g.tag(278,y,retained?'app.py':'Removed',retained?'#e5d8fa':'#f3eef6','#4c3876',147,53,22)
              +g.tag(497,y,utility?'utils.py':'Absent',utility?'#c4eddf':'#f6d5e0',utility?'#146758':'#944269',151,53,22);
            if(retained)s+=g.arrow(362,y,411,y,utility?'#278d7a':'#ab4b73',4);
          });
          return s;
        },
        readout(v){
          return ['Both contained projects include the app and utility it imports.','Dropping the duplicate utility by itself leaves the second project’s example incomplete.','Dropping one project near-copy leaves the retained app and utility together.'][v-1];
        }
      },
      after:'Deduplication changes the context available during training. Keeping an intact example preserves the evidence describing a module’s intended use.'
    },
    {
      heading:'Trade infilling practice against continuation practice',page:7,ref:'§3.1.2 · Figure 3',
      text:"The authors compare training recipes that apply prefix-suffix-middle infilling to 0%, 50%, or 100% of code examples. In a toy batch of ten eligible examples, a 50% rate gives about five rearranged examples and five ordinary continuations on average. Their ablation found the 100% case strongest on the tested Python infill benchmark and weakest on their evaluated continuation tasks. They chose the middle rate for broader use.\nThe ten examples are a way to picture a rate. A random draw at 50% need not produce exactly five transformed examples in every small batch. Over many examples, some use the gap format and the rest preserve natural code order.",
      figure:{
        label:'Training mix',kind:'shares',names:['Continuation','Infill'],
        frames:[[10,0],[5,5],[0,10]],
        captions:['All ten toy examples retain their natural order at a zero infilling rate.','Half of the examples are rearranged, on average, in the chosen mixed recipe.','Every example is rearranged at a 100% rate, emphasizing infilling over ordinary continuation.'],
        note:'Counts show the intended mixture, not benchmark scores. Figure 3 plots result curves for the ablation.'
      }
    },
    {
      heading:'Follow a near match through decontamination',page:5,ref:'§2.4 · Quality Screening and Decontamination',
      text:"Training data copied from an evaluation problem can inflate benchmark performance. The report filters matches to specific benchmark text using identical ten-part strings and exact matches for shorter strings in a specified range. In the toy example below a program mirrors twelve consecutive terms from a task statement. It remains easy to flag until rewriting interrupts every ten-term run, even if the underlying program idea is unchanged.\nWatch the longest uninterrupted match rather than the total number of common terms. A small edit near one end can leave a long matched stretch intact. Paraphrasing can preserve the same task even when no long string is shared.",
      figure:{
        label:'Longest exact run',kind:'trace',names:['Copied','Small edit','Paraphrase'],
        frames:[[12,null,null],[12,10,null],[12,10,7]],
        captions:['Twelve identical consecutive terms include an exact ten-term window.','A small edit still leaves one run of exactly ten identical terms.','A rewrite cuts the longest run to seven, below this toy long-string check.'],
        note:'A literal match can expose some overlap. Other signals are needed to catch altered copies or shared code ideas.'
      }
    },
    {
      heading:'Connect position scaling to a long code prompt',page:9,ref:'§3.6 · Long Context',
      text:"The authors continue training with a longer context and adjust the rotary position encoding base. Position interactions then reach over more tokens in a project. Suppose an API declaration is 9,000 tokens before the call site, with its docstring another 3,000 earlier. An 8,000-token budget drops both clues; a wider budget can include them. The model still has to locate the right API and use its parameter convention.\nOnce the declaration enters the input, the model can in principle read its expected parameter. The longer span has not established that it will do so. A separate task can measure whether it finds and uses the specific older evidence.",
      figure:{
        label:'Prompt span',kind:'tokens',names:['Docstring','API','Call'],
        frames:[[0,0,4],[0,2,4],[2,2,4]],
        captions:['An eight-thousand-token prompt retains the call and loses the older clues.','A ten-thousand-token prompt keeps the API declaration nine thousand tokens back.','A sufficiently wide prompt also preserves the earlier documentation.'],
        note:'Toy positions illustrate availability. The paper’s continued training changes relative positional behavior as well as training length.'
      }
    },
    {
      heading:'Keep executable infill and exact-text scores in view',page:13,ref:'§4.2 · Table 6',
      text:"DeepSeek-Coder evaluates generation, infilling, and cross-file completion with different tasks. An invented blank may have the reference line “return x * 2”. A proposed “return x + x” can be functionally correct for the tested integers while receiving zero under literal exact match. Another answer can copy the reference exactly. When interpreting a result, identify whether the protocol compares text, executes tests, or measures both.\nChoose a test input where subtraction demonstrably differs from doubling. Then compare addition and multiplication for the same input. This exposes which comparisons reflect a true behavior difference and which comparisons only reveal a different spelling.",
      figure:{
        label:'Infill candidates',kind:'tiles',names:['Exact match','Test passes'],
        frames:[[0,1],[0,0],[1,1]],
        captions:['An equivalent arithmetic expression passes the test yet misses the literal reference.','A subtraction expression misses both checks for these toy examples.','Copying the reference passes the checks and earns the exact match.'],
        note:'Passing a small test set supports functional agreement over sampled inputs. Exact matching is a different and stricter text check.'
      }
    }
  ]
};
