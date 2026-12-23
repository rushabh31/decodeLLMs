export default {
  reading:{
    title:'SWE-bench project overview and benchmark diagram',
    url:'https://github.com/SWE-bench/SWE-bench',
    lesson:'Follow the teaser from issue and repository to patch and tests. Compare its full benchmark task with the narrower oracle setup that reveals where to look.'
  },
  sections:[
    {
      heading:'See exactly what a line oracle reveals',page:7,ref:'§5 · Table 6',
      text:"In the collapsed file oracle, a reference edit at lines 35–37 can expose lines 20–52 after adding fifteen lines on either side. That improves localization without showing the contents of the correct patch.",
      figure:{
        label:'Localization hint',min:1,max:3,step:1,value:2,h:229,
        alt:'A highlight narrows from three candidate files to one file and then to the lines around a reference change.',
        note:"The line numbers are invented. The paper supplies the diagnostic context window.",
        draw(v,g){
          const names=['format.py','units.py','report.py'];
          let s=g.text(320,31,['Issue and repository','Reference file','Reference lines ± 15'][v-1],26);
          names.forEach((n,i)=>{
            const y=56+i*54, active=v===1||i===1;
            s+=g.text(151,y+32,n,23,'#202238',600,'end')
              +g.rect(172,y,405,45,active?'#ddd0f8':'#f1eff7',8);
            if(i===1&&v===3)s+=g.rect(249,y,200,45,'#acdfd1',7)+g.rect(340,y,24,45,'#287a6e',1)
              +g.text(282,y+29,'20',21)+g.text(419,y+29,'52',21);
          });
          return s;
        },
        readout(v){
          return ['The model must find the right file and relevant region from the issue and code.','The reference file is units.py. The function or line range is still unknown.','The reference fix touches 35 through 37, so the diagnostic includes 20 through 52.'][v-1];
        }
      },
      after:"A higher score with this privileged input helps diagnose lost context or search difficulty. It cannot be counted as success under the ordinary issue-only retrieval condition."
    },
    {
      heading:'Read retrieval coverage before judging generation',page:5,ref:'§4.1 · Table 3',
      text:"A reference fix edits totals.py and format.py. Retrieving only totals.py passes the any-file check, and including one irrelevant utility does not change that. Retrieving both specified files passes all-file coverage.\n\nCoverage is a property of what examples the retriever gave the model. The resulting patch can still be incorrect.",
      figure:{
        label:'Retrieved file set',kind:'tokens',names:['totals.py','format.py','notes.py'],
        frames:[[2,0,0],[2,0,4],[2,2,4]],
        "captions": [
          "Find one of the two reference files.",
          "Add an unrelated result without improving required-file coverage.",
          "Find both files to complete the all-files check."
        ],
        note:"The file names are invented. Table 3 measures the corresponding actual recall conditions."
      }
    },
    {
      heading:'Compare apply rate with full resolution',page:6,ref:'§5 · Table 5',
      text:"Claude 3 Opus applies 46.56% and resolves 3.79%. Subtract to get 42.77% applied but unresolved. Claude 2 gives 43.07% apply and 1.97% resolve, yielding 41.10% in that category. GPT-4 Turbo gives 26.90 and 1.31, yielding 25.59%.\n\nThe third part of the strip counts submissions that never apply. Every segment uses all full-set tasks as the denominator.",
      figure:{
        label:'Patch outcome view',kind:'shares',names:['Resolved','Applied only','No apply'],
        frames:[[3.79,42.77,53.44],[1.97,41.10,56.93],[1.31,25.59,73.10]],
        "captions": [
          "3.79% resolve and 42.77% apply without resolving for Claude 3 Opus.",
          "Claude 2 resolves 1.97% and applies without resolving on 41.10%.",
          "GPT-4 Turbo resolves 1.31% and applies without resolving on 25.59%."
        ],
        note:"The strip derives the exclusive middle categories from published apply and resolution rates."
      }
    },
    {
      heading:'Build a before-and-after test trace from a pull request',page:20,ref:'Appendix A.4 · Figure 8',
      text:"A date-format test accepts a valid leap day. It fails on the pre-fix checkout and passes after the maintainer’s change. Reuse the same test with a new candidate. Different code can satisfy the same decision about the date and receive the same test result.\n\nThe fix’s source lines and its test outcome are distinct. This design gives credit for an implementation that behaves correctly even if it takes a different route.",
      figure:{
        label:'Code snapshot tested',kind:'tokens',names:['Base','New test','Gold fix','Candidate'],
        frames:[[2,3,0,0],[2,4,2,0],[2,4,2,2]],
        "captions": [
          "The base version fails the leap-day test.",
          "The reference change makes it pass.",
          "Run the same test against the candidate change."
        ],
        note:"The leap-day behavior is invented. The full suite includes pass-to-pass tests as well."
      }
    },
    {
      heading:'Compare retrieval breadth with outcomes at each limit',page:5,ref:'§4.1 · Tables 2 and 3',
      text:"At BM25 prompt limits of 13K, 27K and 50K, all-file recall rises from 26.09% to 39.83% to 45.90%. In the matched Claude 2 comparison, resolution falls from 1.96% to 1.87% to 1.22%. Retrieving more of the reference files did not raise resolution under those settings.\n\nExtra files may include useful material and distractions. The measurements separate an improved intermediate retrieval quantity from the lower task result. Table 2 prints 1.96% at 13K, while Table 5 reports 1.97% for Claude 2 in its comparison.",
      figure:{
        label:'BM25 token budget',kind:'bars',names:['All-file','Resolved'],
        frames:[[26.09,1.96],[39.83,1.87],[45.9,1.22]],
        "captions": [
          "At 13K, all-file recall is 26.09% and resolution 1.96%.",
          "At 27K, recall increases to 39.83% and resolution falls to 1.87%.",
          "At 50K, recall is 45.90% and resolution is 1.22%."
        ],
        note:"The two percentages in each frame have different definitions and use the same prompt-budget setting."
      }
    }
  ]
};
