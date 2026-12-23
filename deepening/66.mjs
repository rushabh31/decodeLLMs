export default {
  reading:{
    title:'Workflows and agents — LangGraph',
    url:'https://docs.langchain.com/oss/python/langgraph/workflows-agents#agents',
    lesson:'In the illustrated Agent loop, follow a tool result back to the model. SWE-agent changes what that result contains, including a focused view of a file and enough information to retry a rejected edit.'
  },
  sections:[
    {
      heading:'Recover an edit without losing the last good file',page:19,ref:'Appendix A.1 · Figure 11',
      text:"Temporarily apply an edit that introduces bad indentation. The editor reports the selected lint error, the attempted region and the original lines, and restores the prior file. The model can now write another edit against the restored version.",
      figure:{
        label:'Editor event',min:1,max:4,step:1,value:2,h:242,
        alt:'Three file states and their connecting path show where the invalid edit is reverted and where the corrected edit is kept.',
        note:"The invalid indentation example is invented. The paper describes the revert-on-error edit operation.",
        draw(v,g){
          const names=['Original','Proposed','On disk'];
          const states=[['if n > 2:','Pending','if n > 2:'],['if n > 2:','Bad indent','Temporary'],['if n > 2:','Rejected','if n > 2:'],['if n > 2:','if n >= 2:','if n >= 2:']][v-1];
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
      after:"A rejected edit’s displayed contents can differ from the file on disk. The diagnostic and the persisted repository are both useful if identified correctly."
    },
    {
      heading:'Compare views with the same task and budget',page:6,ref:'§5 · Table 3',
      text:"The 30-line view reaches 14.3% Lite resolution, 100 lines 18.0%, and full file 12.7%. If a definition sits 60 lines away, a narrow window can miss it. A broad window can also leave many unrelated lines between the clue and the next model input.\n\nThe paper changes the viewer under the specified agent configuration. The best balance among these three is evidence for this setup.",
      figure:{
        label:'File viewer setting',kind:'bars',names:['30 lines','100 lines','Full file'],
        frames:[[14.3,0,0],[14.3,18,0],[14.3,18,12.7]],
        "captions": [
          "The 30-line view reaches 14.3%.",
          "The 100-line view reaches 18.0%.",
          "The full-file view reaches 12.7%."
        ],
        note:"Table 3 reports resolution percentages under each fixed viewer option."
      }
    },
    {
      heading:'Exchange a long search stream for a short shortlist',page:7,ref:'§5.1 · Figure 5',
      text:"A toy search finds twelve documentation hits, two tests and one source match. A summary can direct the agent to the source match first for an implementation edit. If the issue wording is ambiguous, a test or the documentation may instead be the most useful evidence.\n\nSequential inspection can still find the source but spends another tool call on each result along the way. The shortlist changes navigation rather than the set of matching files.",
      figure:{
        label:'Search observation',kind:'tiles',names:['Docs','Tests','Source'],
        frames:[[1,0,0],[12,2,1],[0,2,1]],
        "captions": [
          "A sequential view first exposes one match.",
          "The summary makes the 12, 2 and 1 counts visible together.",
          "Focus inspection on the tests and source to evaluate behavior."
        ],
        note:"The file types and hits are invented."
      }
    },
    {
      heading:'Interpret multiple attempts under one issue budget',page:6,ref:'§5 · Figure 4',
      text:"In four toy issues, the first run resolves A and B. The second also resolves one of those and adds C, so there are three distinct successes. A third run adds D. Repeated successes do not increase coverage, which is why multiple attempts help only when their results differ.\n\nPass at k counts whether any attempt succeeded for each problem. An application still needs to know which candidate passed a suitable check.",
      figure:{
        label:'Attempts combined',kind:'tiles',names:['A','B','C','D'],
        frames:[[1,1,0,0],[1,1,1,0],[1,1,1,1]],
        "captions": [
          "The first run resolves two of four issues.",
          "The second adds C for three distinct successes.",
          "A further run adds D and completes the toy set."
        ],
        note:"The study runs six attempts on Lite. The four-issue illustration shows set coverage."
      }
    },
    {
      heading:'Distinguish a hidden fix from an empty submission',page:8,ref:'§5 · Figures 7–8',
      text:"A trace can spend seven search steps without an edit. Another uses three searches, two edits and two tests before submitting a failed fix. A third reaches successful submission after a different sequence. The unresolved category alone cannot tell which failure needs repair.\n\nCompare what the final tests and observations say, along with the counts per action. A short search can still lead to incorrect code.",
      figure:{
        label:'Example trace',kind:'shares',names:['Search','Edit','Test','Submit'],
        frames:[[7,0,0,0],[3,2,2,1],[2,2,3,1]],
        "captions": [
          "The first agent searches without finding an edit.",
          "The second patches and tests but can still fail behavior.",
          "The final trace reaches a successful patch after doing useful checks."
        ],
        note:"The stages count invented actions rather than reproducing the paper’s aggregate trace analysis."
      }
    }
  ]
};
