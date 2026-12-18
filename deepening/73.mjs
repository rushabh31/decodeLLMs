export default {
  reading:{
    title:'AlphaCodium flow diagrams and example problem',
    url:'https://github.com/Codium-ai/AlphaCodium',
    lesson:'Trace the proposed-flow diagram from reflection to public tests to generated tests. Compare it with the iteration picture and watch for the moment earlier passes become conditions on a later repair.'
  },
  sections:[
    {
      heading:'Catch a bad generated test before accepting a regression',page:6,ref:'§3.3 · Test anchors',
      text:"A generated test can have a mistaken expected answer. The paper safeguards repairs by requiring a candidate to keep passing accumulated anchor tests. In an invented task that counts distinct letters, the model fabricates a duplicate case with an incorrect count. A change that satisfies it by counting all letters also breaks a previously passed public duplicate test.\nIn the third state, the new generated row turns green while a public row turns red. The new pass is poor evidence of progress because the proposed repair lost a known requirement. The failure provides a reason to investigate the generated expectation.",
      figure:{
        label:'Revision step',min:1,max:4,step:1,value:2,h:235,
        alt:'Public test anchors and a generated test switch state as a bad proposed repair is rejected.',
        note:'Anchors reject some incorrect repairs. A faulty test that agrees with a mistaken candidate can still slip through.',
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
      after:'An anchor constrains which fixes can be accepted, even if the working assumption is that a new failed test exposed a real bug.'
    },
    {
      heading:'Validate invariants before generating an implementation',page:4,ref:'§3.2 · Figure 2',
      text:"Reflection extracts requirements and edge conditions from a long contest statement. For an invented task asking for the largest difference in a sorted list, the phrase “between adjacent entries” changes the algorithm. In the input 2, 7, 10, the full span is eight, but the maximum adjacent gap is five. Stating the adjacency rule first turns an ambiguous proposal into a checkable one.\nTry writing the words “adjacent entries” beside the first-to-last span. This emphasizes why the attractive larger value eight is excluded. Making that requirement explicit early lets the program choose which pairs are valid to compare.",
      figure:{
        label:'Interpretation checked',kind:'bars',names:['Full span','Gap A','Gap B'],
        frames:[[8,0,0],[8,5,0],[8,5,3]],
        captions:['The largest minus smallest entry gives a span of eight.','Check the first adjacent pair. Seven minus two gives five.','The second gap is three, so the maximum adjacent gap is five.'],
        note:'The invented calculation follows the same reflection pattern as the paper’s problem and self-reflection example.'
      }
    },
    {
      heading:'Use response fields to preserve competing approaches',page:6,ref:'§3.3 · Figure 3',
      text:"The paper asks for structured outputs during stages such as proposing solutions. In a toy sequence problem, one approach compares all neighboring entries and another sorts the data first. A response field for assumptions exposes that sorting changes which entries are neighbors. A separate cost field distinguishes a linear scan from sorting. Keeping both proposals available gives the next call a concrete basis for choosing or recovering after a test failure.\nRead the assumptions field before choosing the approach. Sorting can destroy the ordering the answer is supposed to describe. A later repair can revisit the second plan if the first fails, because both approaches and their constraints were retained.",
      figure:{
        label:'Structured choice',kind:'tokens',names:['Rules','Scan','Sort','Cost','Select'],
        frames:[[2,1,1,0,0],[2,2,3,4,0],[2,2,3,2,4]],
        captions:['Retrieve the adjacency rule and keep both candidate approaches in view.','The sort changes the original neighbor relationships and its cost is also higher.','Choose the linear scan with its reasoning and expected complexity available for validation.'],
        note:'Explicit fields make intermediate outputs easier to interpret in later stages of the same flow.'
      }
    },
    {
      heading:'Use smaller tests first to accumulate useful anchors',page:6,ref:'§3.3 · Ordering generated tests',
      text:"The authors prefer to process generated tests in an easy-to-hard order. Consider an invented array operation that should leave a one-element input alone, preserve duplicate values, and work on a very long array. Passing small cases first makes them anchors. If a performance repair for the long input drops duplicates, the small test delivers a precise explanation of what went wrong.\nThe simple duplicate test acts like a checkpoint. Optimizing for the large list becomes safer when the small example continues to pass. A repair that discards duplicates may improve speed and still violate the actual problem.",
      figure:{
        label:'Test sequence',kind:'tokens',names:['One item','Duplicate','Long list','Retry'],
        frames:[[2,0,0,0],[2,2,1,0],[2,2,3,4]],
        captions:['Check the basic single-item behavior before large or complicated cases.','The duplicate case passes, becomes an anchor, and stays active for the next revision.','A long-case change breaks duplicate handling, so the repair must be retried.'],
        note:'Sorting by difficulty is a heuristic. Easy cases can be wrong or fail to distinguish two plausible programs.'
      }
    },
    {
      heading:'Read validation and held-out results as different populations',page:7,ref:'§5.2 · Table 2',
      text:"AlphaCodium reports 44% on the validation split and 29% on the test split with GPT-4 at pass@5. The two groups can differ in problem mix and tuning exposure. A toy evaluation could place many familiar tasks in validation and more rare tasks in test. A larger validation score can be a useful development signal without being a reliable estimate for unseen problems of a different mix.\nThe validation result says how the recipe performed on a set used in development comparisons. The held-out result reports its behavior on a separate group. Interpret both next to the model and inference budget rather than averaging them indiscriminately.",
      figure:{
        label:'Results revealed',kind:'bars',names:['Validation','Test'],
        frames:[[44,0],[44,29],[0,29]],
        captions:['GPT-4 with AlphaCodium reaches 44% on the validation split in Table 2.','The same named method records 29% on the test split.','Focus on the held-out result when discussing the outcome on that split.'],
        note:'Both bars use pass@5 for the same report. Their difference does not identify one cause for the drop.'
      }
    }
  ]
};
