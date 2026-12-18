export default {
  reading:{
    title:'Workflows and agents — LangGraph',
    url:'https://docs.langchain.com/oss/python/langgraph/workflows-agents#agents',
    lesson:'In the illustrated Agent loop, follow a tool result back to the model. SWE-agent changes what that result contains, including a focused view of a file and enough information to retry a rejected edit.'
  },
  sections:[
    {
      heading:'Recover an edit without losing the last good file',page:19,ref:'Appendix A.1 · Figure 11',
      text:"SWE-agent applies a proposed edit temporarily, runs a selected set of Python linter checks, and reverts the edit if it causes one of those errors. Walk through an invented attempt to fix a packing-list threshold. The agent first introduces incorrect indentation. The tool shows the error, the attempted version, and the original lines, giving the model three useful clues to repair the command.\nLook for the change between “proposed” and “on disk.” A rejected edit can appear in the reported diagnostic while the file on disk has already returned to its prior version. The next command must target that restored file.",
      figure:{
        label:'Editor event',min:1,max:4,step:1,value:2,h:242,
        alt:'Three file states and their connecting path show where the invalid edit is reverted and where the corrected edit is kept.',
        note:'The linter catches selected syntax and name errors. A valid edit still needs behavioral tests.',
        draw(v,g){
          const names=['Original','Proposed','On disk'];
          const states=[['if n > 2','Pending','if n > 2'],['if n > 2','Bad indent','Temporary'],['if n > 2','Rejected','if n > 2'],['if n > 2','if n ≥ 2','if n ≥ 2']][v-1];
          let s=g.text(320,29,'Packing list threshold',26);
          names.forEach((n,i)=>{
            const x=115+205*i, col=i===1&&(v===2||v===3)?'#f9c8d1':i===2&&v===4?'#bee8da':'#e8dffa';
            s+=g.text(x,87,n,22)+g.tag(x,137,states[i],col,'#3a3655',169,53,22);
          });
          if(v===1)s+=g.arrow(115,167,115,201,'#7050c4',4);
          if(v===2)s+=g.arrow(210,137,226,137,'#a44364',4);
          if(v===3)s+=g.arrow(520,172,134,204,'#a44364',4);
          if(v===4)s+=g.arrow(323,174,522,174,'#197b69',4);
          return s;
        },
        readout(v){
          return ['The current file has a syntactically valid threshold with suspected wrong behavior.','The model applies a candidate. The checker finds bad indentation before the change can persist.','The tool restores the original threshold and returns a diagnostic with the two views.','The corrected edit has valid indentation and the file now contains the revised threshold.'][v-1];
        }
      },
      after:'Keeping the last valid file prevents a repair loop from starting each retry on an accidentally broken version. The agent can now run a targeted behavior check.'
    },
    {
      heading:'Compare views with the same task and budget',page:6,ref:'§5 · Table 3',
      text:"Table 3 compares three file-viewer window sizes on SWE-bench Lite with the rest of the specified agent configuration held fixed. A 30-line window scores 14.3% resolved, the 100-line setting 18.0%, and the full-file view 12.7%. A toy 200-line file can put a definition 60 lines from its caller, so a narrow slice can separate them while a full listing adds many irrelevant lines.\nThe three measurements vary the viewer size while holding the specified surrounding configuration fixed. The middle window did best here. This supports a task-specific tradeoff between local context and distraction without proving that every file should be viewed at that size.",
      figure:{
        label:'File viewer setting',kind:'bars',names:['30 lines','100 lines','Full file'],
        frames:[[14.3,0,0],[14.3,18,0],[14.3,18,12.7]],
        captions:['The 30-line view resolves 14.3% of the measured tasks.','The 100-line view reaches 18.0% in this ablation.','The full-file view reaches 12.7%, illustrating a cost of large observations.'],
        note:'The bars reveal results progressively. The window size tradeoff depends on the model and repository workload.'
      }
    },
    {
      heading:'Exchange a long search stream for a short shortlist',page:7,ref:'§5.1 · Figure 5',
      text:"An iterative search tool opens one matching location at a time. A summarized tool shows filenames and match counts so the model can choose which file to open. Suppose an invented search phrase appears 12 times in docs, twice in tests, and once in its implementation. A chronological viewer requires inspection of hits individually. The shortlist lets the model deliberately open the implementation or a test first based on the task.\nThe shortlist gives the model something actionable. The single source match may be more useful than twelve documentation hits when it needs to change behavior. Documentation can become the right place to look again when it needs to interpret the promised behavior first.",
      figure:{
        label:'Search observation',kind:'tiles',names:['Docs','Tests','Source'],
        frames:[[1,0,0],[12,2,1],[0,2,1]],
        captions:['A sequential viewer shows one of the documentation results first.','A grouped result reports all 15 hits across the three files.','Selecting tests or source keeps attention on three candidate locations.'],
        note:'Toy counts illustrate the observation design. Summarized search achieved 18.0% versus 12.0% for iterative search in the Lite ablation.'
      }
    },
    {
      heading:'Interpret multiple attempts under one issue budget',page:6,ref:'§4 · Figure 4',
      text:"Pass at k asks how often at least one of several runs resolves an issue. In a toy set of four issues, runs one and two can each resolve two issues while overlapping on one success. Considering both runs gives three distinct solved issues, or 75%. If the second run only repeated the same successes, the result would stay at 50%. The paper plots performance across six runs on the Lite set.\nKeep a record of the distinct issues solved as you add each run. A second success on A does not increase the issue count. A first success on C does, which is why the outcomes can depend on how different the runs are.",
      figure:{
        label:'Attempts combined',kind:'tiles',names:['A','B','C','D'],
        frames:[[1,1,0,0],[1,1,1,0],[1,1,1,1]],
        captions:['The first run solves A and B, giving 50% in the toy set.','The second run adds C, giving 75% after checking both outputs.','A third run adds D to reach 100% in the toy set.'],
        note:'This is measured with the underlying evaluator. A deployed agent also needs a way to choose which candidate patch to trust.'
      }
    },
    {
      heading:'Distinguish a hidden fix from an empty submission',page:8,ref:'§5 · Figures 7–8',
      text:"Two traces can both end unsolved for very different reasons. One reaches the relevant formatting function and changes it, but fails a behavior test. Another never locates the file and uses its remaining budget inspecting unrelated results. Compare the toy step counts for those traces with a successful run. The figure illustrates why a resolution percentage alone provides little guidance about whether to improve search, editing, testing, or stopping.\nWatch where the effort goes. The traces can end with the same unresolved result, yet the output of the third stage matters for deciding where to investigate. In a real log you can read the last useful observation alongside the action totals.",
      figure:{
        label:'Example trace',kind:'shares',names:['Search','Edit','Test','Submit'],
        frames:[[7,0,0,0],[3,2,2,1],[2,2,3,1]],
        captions:['The first trace spends seven actions searching and creates no patch.','The second trace edits and tests a candidate but its behavior misses the issue.','The final trace tests more thoroughly and submits a passing change.'],
        note:'The counts are invented. The paper separately analyzes action frequencies and different ways failed submissions arise.'
      }
    }
  ]
};
