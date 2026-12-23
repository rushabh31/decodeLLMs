export default {
  reading:{
    title:'AlphaCodium flow diagrams and example problem',
    url:'https://github.com/Codium-ai/AlphaCodium',
    lesson:'Trace the proposed-flow diagram from reflection to public tests to generated tests. Compare it with the iteration picture and watch for the moment earlier passes become conditions on a later repair.'
  },
  sections:[
    {
      heading:'Catch a bad generated test before accepting a regression',page:6,ref:'§4 · Test anchors',
      text:"The task counts distinct letters. A fabricated expected answer to a duplicate case tells the candidate to count all letters instead. An earlier public case with repeats still checks unique count, so this repair breaks an anchor.",
      figure:{
        label:'Revision step',min:1,max:4,step:1,value:2,h:235,
        alt:'Public test anchors and a generated test switch state as a bad proposed repair is rejected.',
        note:"The example isolates a generated-test error with an invented public anchor.",
        draw(v,g){
          const states=[[1,1,0],[1,1,3],[1,3,1],[1,1,3]][v-1];
          const labels=['Public ABC','Public AAB','Gen. AABC'];
          const colors=['#f1edf8','#b8e8d8','#f3dbea','#f6c7d9'];
          let s=g.text(320,32,['Public checks','Add generated test','Propose repair','Reject repair'][v-1],26);
          labels.forEach((n,i)=>{
            const x=118+202*i, st=states[i];
            s+=g.tag(x,81,n,'#e8ddfa','#4935a0',170,49,22)
              +g.rect(x-52,111,104,54,colors[st],8)+g.text(x,147,st===1?'Pass':st===3?'Fail':'Waiting',23);
          });
          if(v===4)s+=g.path('M42 190 H394','#238875',5)+g.text(207,221,'Keep public anchors',23,'#146758');
          return s;
        },
        readout(v){
          return ['The accepted code passes ABC → 3 and AAB → 2. Both become anchors.','A generated test incorrectly asks for AABC → 4. The correct code returns three.','Counting every character satisfies the fabricated case and breaks the public duplicate anchor.','Reject the proposed repair and keep the previous code. The conflicting generated case is still unresolved.'][v-1];
        }
      },
      after:"Treat the disagreement as evidence to diagnose. If you independently count the distinct values, you can reject the fabricated test rather than rewriting a valid algorithm to match it."
    },
    {
      heading:'Validate invariants before generating an implementation',page:4,ref:'§3.2 · Figure 2',
      text:"The statement asks for the largest adjacent gap in a sorted list. At [2, 7, 10], full span gives 8. The adjacent gaps are 5 and 3, so the right output is 5. Stating the invariant before drafting prevents an algorithm that computes the wrong comparison.\n\nThe difference between adjacent and arbitrary entries is a specification clause. Preserve it in a structured stage that can be used to make test expectations.",
      figure:{
        label:'Interpretation checked',kind:'bars',names:['Full span','Gap A','Gap B'],
        frames:[[8,0,0],[8,5,0],[8,5,3]],
        "captions": [
          "Ignoring adjacency gives the incorrect span of 8.",
          "The first adjacent difference is 5.",
          "The second difference is 3, so the maximum is 5."
        ],
        note:"The tiny list and its scores are illustrative."
      }
    },
    {
      heading:'Use response fields to preserve competing approaches',page:6,ref:'§4 · Figure 3',
      text:"Store proposals for a direct scan and for sorting before the scan. Separate fields record assumptions and cost. If the goal depends on original adjacency, sorting changes the pairs. Its complexity cost is a secondary issue after correctness.\n\nKeeping structured proposals lets a later iteration return to an alternate plan without rereading an unstructured discussion.",
      figure:{
        label:'Structured choice',kind:'tokens',names:['Rules','Scan','Sort','Cost','Select'],
        frames:[[2,1,1,0,0],[2,2,3,4,0],[2,2,3,2,4]],
        "captions": [
          "Record the adjacency constraint beside both proposals.",
          "Expose how sorting changes the allowed comparison and introduces cost.",
          "Select the scan that preserves the order."
        ],
        note:"The two approaches are invented to illustrate the response fields."
      }
    },
    {
      heading:'Use smaller tests first to accumulate useful anchors',page:6,ref:'§4 · Ordering generated tests',
      text:"Start checking a one-item case, then duplicates, then a long list. Passing small cases establishes visible anchors. The long list can still fail while both earlier anchors are passing. Use the long-list failure as evidence for another attempt and rerun the duplicate anchor after a change.\n\nTest ordering influences which checks become anchors early. The small cases remain useful during later performance-oriented repairs.",
      figure:{
        label:'Test sequence',kind:'tokens',names:['One item','Duplicate','Long list','Retry'],
        frames:[[2,0,0,0],[2,2,1,0],[2,2,3,4]],
        "captions": [
          "Pass the one-item case first.",
          "Establish repeated values as another successful check.",
          "The long-list case fails while both smaller checks stay green. Retry with all three tests in view."
        ],
        note:"The three inputs are invented and ordered from simple to more demanding."
      }
    },
    {
      heading:'Read validation and held-out results as different populations',page:7,ref:'§5.2 · Table 2',
      text:"The final GPT-4 flow reaches 44% on validation and 29% on test. The splits can differ in difficulty and what the design team saw during development. The test result is intended to measure the full recipe on held-out cases.\n\nRead the direct baseline beside the relevant split. A gap between the two populations describes more than improvement under the technique.",
      figure:{
        label:'Results revealed',kind:'bars',names:['Validation','Test'],
        frames:[[44,0],[44,29],[0,29]],
        "captions": [
          "Validation reaches 44%.",
          "The separate test split reaches 29%.",
          "Focus on that test score when discussing the held-out result."
        ],
        note:"The scores are measured pass-at-five results for the reported splits."
      }
    }
  ]
};
