export default {
  reading:{
    title:'Qwen2.5-Coder Series: Powerful, Diverse, Practical',
    url:'https://qwenlm.github.io/blog/qwen2.5-coder-family/',
    lesson:'Compare the code completion chart with the separate code-generation and repair results. Its discussion of execution and exact match explains why completion and repair scores answer different questions.'
  },
  sections:[
    {
      heading:'Give a cross-file clue an address in the prompt',page:7,ref:'§3.2.2 · Figure 4',
      text:"Repo-level infilling labels the repository and individual filenames before listing the target file and its gap. In an invented recipe app, two files define portions with different units. The missing line imports one function that returns grams. Follow the formatted prompt to see why the path and the source content together give a better clue than two unlabelled definitions.\nWatch how the labeled files keep the two definitions apart. Before using one of them, read the expected unit at the target call site. The grams helper only resolves the gap when the surrounding code actually needs a mass.",
      figure:{
        label:'Prompt stage',min:1,max:4,step:1,value:2,h:236,
        alt:'A repository header opens into a set of labeled files before an arrow links the compatible helper to the missing line.',
        note:'The figure paraphrases the special-token structure. The real model reads a flat sequence of tokens.',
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
      after:'File separators retain scope when many definitions share similar names. Format can make the evidence available without ensuring the model uses it correctly.'
    },
    {
      heading:'Distinguish training length from a later context setting',page:7,ref:'§3.2.2 · Repo-Level Pretraining',
      text:"The technical report describes 8,192-token file training, 32,768-token repository training, and a YaRN configuration that supports up to 131,072 positions. These numbers refer to different stages and do not imply that every model saw 128K-token training examples. In a toy project where a required helper is 50,000 positions back, only the last window can include it, and retrieval accuracy still has to be evaluated.\nSeparate “saw inputs of this size during training” from “can accept inputs of this size at use time.” A configuration that extends the latter lets a distant helper enter the prompt. It still needs a task-specific check of successful retrieval.",
      figure:{
        label:'Context configuration',kind:'trace',names:['File train','Repo train','YaRN'],
        frames:[[8192,null,null],[8192,32768,null],[8192,32768,131072]],
        captions:['File-level training uses an 8,192-token context.','Repository pretraining extends the available span to 32,768 tokens.','The YaRN configuration supports up to 131,072 tokens, including the toy distant helper.'],
        note:'The numbers describe window settings. They are not measurements of how accurately information is used at every distance.'
      }
    },
    {
      heading:'Reject a syntactically valid but behaviorally wrong answer',page:8,ref:'§4.1 · Multilingual verification sandbox',
      text:"The post-training pipeline can generate tests, execute a candidate in an appropriate language environment, and compare its output to expected behavior. Suppose an invented function should keep repeated menu items but an answer silently deduplicates them. A syntax check and an ordinary distinct-item test both pass. Executing a duplicate case reveals the error so this candidate need not be selected as a good instruction example.\nCheck why the second case passes. Its distinct items never trigger the behavior the wrong program changes. A duplicate case exercises the gap between parsing the program successfully and satisfying the user’s request for preserving repetitions.",
      figure:{
        label:'Verification stage',kind:'tokens',names:['Syntax','Distinct','Duplicate','Keep'],
        frames:[[2,0,0,0],[2,2,0,0],[2,2,3,3]],
        captions:['The code parses and is runnable in the language environment.','A distinct-input test happens to agree with the expected output.','The repeated-input test fails and the example requires repair or exclusion.'],
        note:'Execution provides better behavioral evidence than parsing alone, while the quality of test generation still matters.'
      }
    },
    {
      heading:'Watch a stronger suite expose a near-miss',page:10,ref:'§6.1 · HumanEval+ and MBPP+ setup',
      text:"The report discusses EvalPlus variants that expand the original test suites. In an invented sort task a program works for the three original examples, all positive integers. A fourth test includes negative entries and reveals that the proposed solution sorted by absolute value. Increasing coverage can reduce measured pass rates because it improves the ability to distinguish a plausible completion from the intended one.\nWhen the fourth test uses negative numbers, the metric changes because the check now probes a condition absent from the first three examples. The source code and original passes are the same. The evaluation is stronger because it measures another behavior.",
      figure:{
        label:'Tests visible',kind:'tiles',names:['Passed','Failed'],
        frames:[[1,0],[3,0],[3,1]],
        captions:['One happy-path case accepts the absolute-value sort.','All three basic cases are positive and still pass.','An extra case with negative values reveals the mistaken sort key.'],
        note:'The invented counts illustrate a stricter evaluation. The report compares original and expanded suites for real benchmark problems.'
      }
    },
    {
      heading:'Test exact match and functionality side by side',page:11,ref:'§6 · Code Completion',
      text:"The report describes several infill and repository benchmarks that score a completion by exact match, and uses execution accuracy on SAFIM. Imagine a correct call written with a named parameter in one candidate and its positional equivalent in another. They agree when executed for the checked inputs, but the string-based score credits only one. Knowing the metric is necessary before comparing values from two columns.\nFor each candidate, ask which question a metric answers. The static comparison checks its text against a known answer. The execution comparison checks behavior on chosen cases. Both can help diagnose completion quality when interpreted together.",
      figure:{
        label:'Candidate checked',kind:'tiles',names:['Literal','Functional'],
        frames:[[0,1],[1,1],[0,0]],
        captions:['The equivalent positional call differs from the reference string and executes correctly.','The exact reference candidate satisfies both toy checks.','An incorrect argument order fails execution and also differs from the saved reference.'],
        note:'The diagram compares possible judging methods. Individual benchmarks may include their own normalization and execution rules.'
      }
    }
  ]
};
