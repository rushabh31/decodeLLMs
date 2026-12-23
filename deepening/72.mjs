export default {
  reading:{
    title:'Qwen2.5-Coder Series: Powerful, Diverse, Practical',
    url:'https://qwenlm.github.io/blog/qwen2.5-coder-family/',
    lesson:'Compare the code completion chart with the separate code-generation and repair results. Its discussion of execution and exact match explains why completion and repair scores answer different questions.'
  },
  sections:[
    {
      heading:'Give a cross-file clue an address in the prompt',page:7,ref:'§3.2.2 · Figure 4',
      text:"Two recipe modules define portions, one giving serving counts and one returning grams. The repository prompt includes paths and contents before the target gap. The import path lets the model associate the missing call with the right definition rather than treating two similar function names as interchangeable.",
      figure:{
        label:'Prompt stage',min:1,max:4,step:1,value:2,h:236,
        alt:'A repository header opens into a set of labeled files before an arrow links the compatible helper to the missing line.',
        note:"The two recipe modules illustrate Figure 4’s filename-aware formatting.",
        draw(v,g){
          let s=g.tag(320,38,'Repository: recipe app','#e5d9fb','#4935a0',349,47,24);
          [['mass.py','returns grams'],['servings.py','returns count']].forEach(([file,relation],i)=>{
            const x=184+272*i,known=v>=i+2;
            if(known)s+=g.arrow(320,63,x,88,'#795dc3',3)+g.tag(x,111,file,'#e4d6fa','#4935a0',220,44,22)
              +g.text(x,157,relation,22);
          });
          if(v===4)s+=g.arrow(184,167,239,190,'#258a78',4)+g.tag(320,213,'Target gap uses mass.py','#c5eddf','#146758',341,48,23);
          return s;
        },
        readout(v){
          return ['The repository marker names the project whose files will follow.','A file marker labels mass.py. A helper there returns grams.','A different marked file defines portions by serving count.','The target’s surrounding code asks for mass. Use the helper with a source filename and matching units.'][v-1];
        }
      },
      after:"The marker preserves where each declaration lives. The reconstruction still needs to import the appropriate path and use its output convention."
    },
    {
      heading:'Distinguish training length from a later context setting',page:7,ref:'§3.2.2 · Repo-Level Pretraining',
      text:"The report uses 8,192 positions for file-level training and 32,768 for repository-level training. A YaRN setting supports up to 131,072 positions later. A toy hint 50,000 positions away cannot fit in the first two windows.\n\nThe context setting is an available input length, not a count of examples originally used at that length. Actual performance depends on whether the model finds a relevant distant clue.",
      figure:{
        label:'Context configuration',kind:'trace',names:['File train','Repo train','YaRN'],
        frames:[[8192,null,null],[8192,32768,null],[8192,32768,131072]],
        "captions": [
          "File-level training uses 8,192 tokens.",
          "Repo training uses 32,768 tokens.",
          "The later YaRN configuration supports 131,072 positions."
        ],
        note:"The three lengths refer to different stages in the report."
      }
    },
    {
      heading:'Reject a syntactically valid but behaviorally wrong answer',page:8,ref:'§4.1 · Multilingual verification sandbox',
      text:"A function should retain repeated menu entries. A candidate passes syntax and a list of distinct items, then silently removes duplicates. An executed duplicate test checks the intended behavior without relying on how plausible the code looks.\n\nPost-training data selection can use this concrete failure to discard the candidate, provided the expected output is sound.",
      figure:{
        label:'Verification stage',kind:'tokens',names:['Syntax','Distinct','Duplicate','Keep'],
        frames:[[2,0,0,0],[2,2,0,0],[2,2,3,3]],
        "captions": [
          "The proposed code passes syntax validation.",
          "A distinct-item test does not distinguish the behavior.",
          "A duplicate test exposes the wrong deduplication."
        ],
        note:"The menu function and tests are invented."
      }
    },
    {
      heading:'Watch a stronger suite expose a near-miss',page:10,ref:'§6.1 · HumanEval+ and MBPP+ setup',
      text:"A sorting candidate handles three positive lists but sorts by absolute value. An expanded test with negative entries breaks it. EvalPlus-style larger suites offer more chances to expose a similar wrong assumption.\n\nA stronger suite can lower measured pass rates while improving the accuracy of the test criterion. Both candidate code and expected behavior stayed the same in the toy case.",
      figure:{
        label:'Tests visible',kind:'tiles',names:['Passed','Failed'],
        frames:[[1,0],[3,0],[3,1]],
        "captions": [
          "Start with one passing input.",
          "Three positive inputs all pass.",
          "Add a negative input that exposes the resulting failure."
        ],
        note:"The positive and negative tests are invented."
      }
    },
    {
      heading:'Test exact match and functionality side by side',page:11,ref:'§6 · Code Completion',
      text:"A named-parameter call and a positional call can perform the same operation on the test inputs. Only the reference spelling matches exactly. Another completion can disagree in both form and behavior.\n\nCheck whether a benchmark compares literal output or executes programs. SAFIM in the report uses pass@1 for algorithmic and control-flow infill and exact match for API calls. Read the settings before comparing their measured rates.",
      figure:{
        label:'Candidate checked',kind:'tiles',names:['Literal','Functional'],
        frames:[[0,1],[1,1],[0,0]],
        "captions": [
          "A variant can pass execution while missing exact match.",
          "The reference spelling passes both checks.",
          "A wrong call fails both."
        ],
        note:"These equivalent-call and wrong-call outcomes are illustrative."
      }
    }
  ]
};
