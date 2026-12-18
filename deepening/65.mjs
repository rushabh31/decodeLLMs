export default {
  reading:{
    title:'SWE-bench project overview and benchmark diagram',
    url:'https://github.com/SWE-bench/SWE-bench',
    lesson:'Follow the teaser from issue and repository to patch and tests. Compare its full benchmark task with the narrower oracle setup that reveals where to look.'
  },
  sections:[
    {
      heading:'See exactly what a line oracle reveals',page:7,ref:'§5 · Table 6',
      text:"SWE-bench gives the issue and the repository state before the fix. A diagnostic in the paper additionally exposes the true change locations with a fifteen-line buffer on either side. In this invented example, the reference change touches lines 35–37. The oracle view therefore spans lines 20–52. The model still needs to decide how each visible line should behave.\nLook at what disappears as the window narrows. The last condition hides unrelated regions and identifies a location with help from the evaluator. That privileged view makes diagnosis easier even though the logic of the correct fix still has to be worked out.",
      figure:{
        label:'Localization hint',min:1,max:3,step:1,value:2,h:229,
        alt:'A highlight narrows from three candidate files to one file and then to the lines around a reference change.',
        note:'The real issue-solving task has no reference-fix location hint. The oracle is a research diagnostic.',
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
      after:'A gain under the line oracle suggests that localization contributed to the failure. The diagnostic changes the input and gives no direct increase in unassisted benchmark score.'
    },
    {
      heading:'Read retrieval coverage before judging generation',page:5,ref:'§4.1 · Table 3',
      text:"The paper measures whether files recovered by BM25 include the reference fix files. Imagine an issue changes two files, totals.py and format.py. If a retrieval budget supplies only totals.py, that hit counts as any file but fails the stricter all-files check. Retrieving both gives all-files coverage, whether the prompt also contains useful neighbors or distracting material.\nCompare the first two states. Both retrieve the same fraction of required files, even though the second contains one more file. Adding a result can increase prompt length without improving recall of the files the reference patch actually edits.",
      figure:{
        label:'Retrieved file set',kind:'tokens',names:['totals.py','format.py','notes.py'],
        frames:[[2,0,0],[2,0,4],[2,2,4]],
        captions:['One target appears. This qualifies as any-file recall only.','The next retrieved file adds context, while target coverage remains one of two.','Both target files now appear. Extra material can still occupy the prompt.'],
        note:'Coverage is a property of the context supplied to the model, separate from the correctness of its patch.'
      }
    },
    {
      heading:'Compare apply rate with full resolution',page:6,ref:'§5 · Table 5',
      text:"The benchmark attempts to apply a patch before running its tests. The published full-set BM25 comparisons give apply rates of 46.56% for Claude 3 Opus, 43.07% for Claude 2, and 26.90% for GPT-4 Turbo. Their resolution rates are much smaller. The difference for each row is the share of all tasks where the patch applies but does not resolve the issue under the evaluated tests.\nThe colored strip is a partition of all tasks, so the middle category is computed by subtraction. For Claude 3 Opus it is 46.56 minus 3.79, or 42.77 percentage points. It is smaller than the full apply rate.",
      figure:{
        label:'Patch outcome view',kind:'shares',names:['Resolved','Applied only','No apply'],
        frames:[[3.79,42.77,53.44],[1.97,41.10,56.93],[1.31,25.59,73.10]],
        captions:['Claude 3 Opus resolves 3.79% of all tasks and applies on 46.56% in total.','Claude 2 resolves 1.97% and applies on 43.07% overall.','GPT-4 Turbo resolves 1.31% and applies on 26.90% overall.'],
        note:'Each strip partitions 100% of examples in the original full-set BM25 evaluation.'
      }
    },
    {
      heading:'Build a before-and-after test trace from a pull request',page:20,ref:'Appendix A.4 · Figure 8',
      text:"The benchmark derives tests from a maintainer’s merged change, then evaluates future candidates against the required outcomes. In an invented task the date formatter initially rejects valid leap days. The evaluator uses the test change to expose that issue on the base version, then checks the known fix and a submitted patch under compatible conditions. This design ties a human issue to executable evidence rather than relying on patch-text similarity.\nFollow the same regression test across the three snapshots. The test stays fixed while the code changes. That allows an implementation whose lines differ from the gold patch to demonstrate the required behavior through execution.",
      figure:{
        label:'Code snapshot tested',kind:'tokens',names:['Base','New test','Gold fix','Candidate'],
        frames:[[2,3,0,0],[2,4,2,0],[2,4,2,2]],
        captions:['With the original product code, the new regression test exposes the leap-day bug.','The maintainer’s reference fix passes the reproduced regression test.','An independently written candidate can resolve the same test without matching reference text.'],
        note:'The full evaluator also checks old behaviors expected to pass. This trace isolates one fail-to-pass test.'
      }
    },
    {
      heading:'Compare retrieval breadth with outcomes at each limit',page:5,ref:'§4.1 · Tables 2 and 3',
      text:"At BM25 context budgets of 13K, 27K, and 50K tokens, the report finds all-file recall of 26.09%, 39.83%, and 45.90%. For Claude 2 under those settings the resolution rates instead fall from 1.96% to 1.87% to 1.22%. More context opens more files but can make the relevant edit harder to isolate. These are success rates across a benchmark population under specific setups.\nHere the larger setting improves one intermediate measure while the end result declines. Reading both lines makes it possible to distinguish “found more references” from “successfully applied the change those references support.”",
      figure:{
        label:'BM25 token budget',kind:'bars',names:['All-file','Resolved'],
        frames:[[26.09,1.96],[39.83,1.87],[45.9,1.22]],
        captions:['At 13K, all-file recall is 26.09% and Claude 2 resolves 1.96%.','At 27K, all-file recall rises to 39.83% while resolution is 1.87%.','At 50K, all-file recall rises again to 45.90% while resolution is 1.22%.'],
        note:'The bars have different outcome definitions and a common percentage unit. Compare each row across the same three context budgets.'
      }
    }
  ]
};
