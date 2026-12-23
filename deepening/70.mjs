export default {
  reading:{
    title:'DeepSeek Coder · data creation and pretraining walkthrough',
    url:'https://github.com/deepseek-ai/DeepSeek-Coder',
    lesson:'Follow the data creation pipeline into the pretraining diagram. The walkthrough here isolates how the chosen deduplication unit can preserve the files a training example depends on.'
  },
  sections:[
    {
      heading:'Deduplicate without breaking a chain of imports',page:5,ref:'§2.3 · Repo-Level Deduplication',
      text:"Suppose two near-identical repositories share a utility file name and call it from their own source. Removing individual duplicate files can leave a reconstructed project without its helper definition. Deduplicating at repository level can remove one near-copy while preserving a connected example.",
      figure:{
        label:'Dataset snapshot',min:1,max:3,step:1,value:2,h:242,
        alt:'Two rows of related project files appear, with a duplicated utility removed in one scenario and an entire project removed in the other.',
        note:"The mini projects are invented. The report describes repository-level near-deduplication.",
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
      after:"That choice trades away repeated projects instead of severing in-project links, preserving an intact dependency chain for training."
    },
    {
      heading:'Trade infilling practice against continuation practice',page:7,ref:'§3.1.2 · Figure 3',
      text:"Apply infill formatting to 0%, 50% and 100% of ten toy examples. The middle gives about five standard continuations and five infills. In the report, 100% infill is strongest on single-line Python infill and weaker on the tested continuation workloads.\n\nThe paper selects the 50% prefix–suffix–middle (PSM) rate on the next page, balancing the infill result against continuation. Both forms retain a next-token objective but put the code in different orders.",
      figure:{
        label:'Training mix',kind:'shares',names:['Continuation','Infill'],
        frames:[[10,0],[5,5],[0,10]],
        "captions": [
          "No transformation leaves ten continuation examples.",
          "A half-rate mix divides the training cases about evenly.",
          "Full transformation makes every eligible example an infill."
        ],
        note:"The counts are invented. The performance comparison comes from Figure 3."
      }
    },
    {
      heading:'Follow a near match through decontamination',page:5,ref:'§2.4 · Quality Screening and Decontamination',
      text:"The source reports filtering exact overlap with benchmark questions, using 10-gram spans and rules for shorter strings. A copied twelve-term sequence can contain a detectable match. Smaller retained overlaps can lose that evidence even when the task’s underlying idea is similar.\n\nThe detector controls a specific form of benchmark contamination. Its failure to find a match is not proof that every evaluation question is independent of training.",
      figure:{
        label:'Longest exact run',kind:'trace',names:['Copied','Small edit','Paraphrase'],
        frames:[[12,null,null],[12,10,null],[12,10,7]],
        "captions": [
          "A straight copy retains twelve consecutive matching terms.",
          "A small edit leaves a ten-term match in the toy examples.",
          "A shorter overlap does not reach the ten-term condition in this illustration."
        ],
        note:"Counts are illustrative overlap lengths, rather than deductions about the reported benchmark’s contamination rate."
      }
    },
    {
      heading:'Connect position scaling to a long code prompt',page:9,ref:'§3.6 · Long Context',
      text:"A toy declaration sits 9,000 tokens before a call and its docstring sits a further 3,000 back. An 8K window excludes them. A wider input can keep the declaration and then the docstring. The paper adjusts the rotary base and continues training on longer contexts.\n\nPhysical access to the clue depends on the input window. Correct application still requires finding the right helper and understanding the unit convention.",
      figure:{
        label:'Prompt span',kind:'tokens',names:['Docstring','API','Call'],
        frames:[[0,0,4],[0,2,4],[2,2,4]],
        "captions": [
          "The first window holds only the call region.",
          "The next includes the helper declaration.",
          "The widest view also includes the docstring."
        ],
        note:"The distances are invented to distinguish context inclusion from actual use."
      }
    },
    {
      heading:'Keep executable infill and exact-text scores in view',page:13,ref:'§4.2 · Table 6',
      text:"Replacing “return x * 2” by “return x + x” can satisfy integer behavior tests for the toy program while failing exact string match. A third proposal can fail both. A matched string and a verified execution each answer a different evaluation question.\n\nThe report grades single-line infill with exact match in Table 6 and reports edit similarity for cross-file completion in Table 7. The toy run adds an execution test to illustrate a separate comparison.",
      figure:{
        label:'Infill candidates',kind:'tiles',names:['Exact match','Test passes'],
        frames:[[0,1],[1,1],[0,0]],
        "captions": [
          "The alternate expression passes tests but misses the literal reference.",
          "The reference expression matches and passes.",
          "A wrong proposal fails both checks."
        ],
        note:"These equivalent integer expressions and their test outcomes are invented."
      }
    }
  ]
};
