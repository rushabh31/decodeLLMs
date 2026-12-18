export default {
  reading:{
    title:'Competitive programming with AlphaCode',
    url:'https://deepmind.google/blog/competitive-programming-with-alphacode/',
    lesson:'Trace the architecture diagram from large-scale sampling through filtering and clustering. Compare that search with the separate work of building trustworthy contest tests.'
  },
  sections:[
    {
      heading:'Generate a harder test and check its true answer',page:8,ref:'§3.2.1 · Table 2',
      text:"AlphaCode’s authors make the CodeContests test suite harder to pass accidentally by changing existing inputs. They retain a mutated input when 30 accepted programs agree on its output. In an invented range-counting problem, a simple mutation puts an item exactly at the upper limit. The correct output changes even though a baseline draft incorrectly returns the same count.\nIn the second view, the number moves right onto the decision boundary. This is a tiny change in the input and a decisive change in the expected count. A reliable generated test needs a way to verify its new expected result.",
      figure:{
        label:'Test-building stage',min:1,max:4,step:1,value:2,h:237,
        alt:'Number ticks expose the shifted boundary item, then reference agreement and the candidate result are shown separately.',
        note:'The three run boxes stand in for the paper’s 30 test-generating reference solutions.',
        draw(v,g){
          let s=g.text(320,32,'Count values at or below 6',25)+g.line(73,91,567,91,'#9a91b3',4);
          for(let i=1;i<=7;i++){
            const x=73+82*(i-1),selected=i===2||i===4||i===(v===1?7:6);
            s+=g.circle(x,91,selected?12:5,selected?'#7557cb':'#cdc3e3')+g.text(x,128,i,22);
          }
          const count=v===1?2:3;
          if(v===1)s+=g.tag(320,182,'Existing case: '+count,'#ede3f9','#4935a0',282,52,23);
          if(v===2)s+=g.tag(320,182,'Mutate 7 → 6','#ede3f9','#4935a0',282,52,23);
          if(v===3)for(let i=0;i<3;i++)s+=g.tag(146+174*i,182,'Ref: 3','#c6eddf','#146758',140,52,23);
          if(v===4)s+=g.tag(197,182,'References: 3','#c6eddf','#146758',196,52,23)+g.tag(449,182,'Draft: 2','#f4cadb','#94355c',185,52,23);
          return s;
        },
        readout(v){
          return ['The old case 2, 4, 7 has two values at or below six.','Shift the last value from seven to six, putting it exactly on the boundary.','The reference programs agree on three, so this toy mutation has an expected output.','A draft that counts strictly below six outputs two and fails the strengthened test.'][v-1];
        }
      },
      after:'Reference agreement supplies a practical check on a generated output. Testing still samples behavior and can overlook shared mistakes or inefficient algorithms.'
    },
    {
      heading:'Measure how curation changes test false positives',page:8,ref:'§3.2.1 · Table 2',
      text:"The paper’s manual review estimates a 62% false-positive rate for raw CodeContests, versus 4% for the curated version in the specified sampling procedure. Broader test coverage also reduces the combined category for incorrect or too-slow solutions from 88% to 46%. The latter gap shows that test curation did not remove every performance issue. The authors inspected one passing program for each sampled problem in their analysis.\nThe first two snapshots count solutions that were accepted even though they were wrong. The last snapshot also counts answers too slow under the authors’ review. Its larger values come from including another kind of failure, not from measuring a new model.",
      figure:{
        label:'Verification results',kind:'bars',names:['Raw','Curated'],
        frames:[[62,0],[62,4],[88,46]],
        captions:['Without the additional tests and filtering, false positives are estimated at 62%.','After curation, estimated false positives fall to 4% in the paper’s review.','When adding too-slow solutions, the measured rates are 88% and 46%.'],
        note:'Values are percentages. The last step changes the outcome definition for both bars.'
      }
    },
    {
      heading:'Separate generation coverage from selection quality',page:15,ref:'§5.2 · Evaluation setup',
      text:"Candidate search has two hurdles. It must generate a successful program, and it must choose that program for submission. Suppose ten toy tasks yield eight sets containing at least one hidden-test solution. The filter preserves a correct candidate in seven cases, and selection actually submits one in five. Testing all generated samples estimates an upper bound that a limited submission system cannot automatically achieve.\nThe count can only stay the same or shrink as each stage passes along its candidates. If a problem disappears at filtering, later selection cannot recover it from that pool. When it disappears at submission, the generator may already have done its job.",
      figure:{
        label:'Pipeline stage',kind:'tiles',names:['Generated','Survived','Submitted'],
        frames:[[8,0,0],[8,7,0],[8,7,5]],
        captions:['A working solution occurs somewhere among samples for eight of ten tasks.','Filtering retains at least one working solution in seven of those cases.','The limited submission procedure chooses a working solution on five tasks.'],
        note:'The counts are invented and use nested stages. AlphaCode reports both broad sample coverage and restricted selection metrics.'
      }
    },
    {
      heading:'Prevent strong-looking output from hiding high cost',page:12,ref:'§4.4 · Large scale sampling',
      text:"Sampling more candidate programs can improve the chance of seeing a useful algorithm. It also increases compute before execution, filtering, and grouping. An invented task has 100 samples in a small batch, 1,000 in the next, and 10,000 in a large batch. Its allowed submission count stays at ten. The changing sample pool can improve the available choices, but it does not expand the judge’s submission budget.\nDistinguish what the system can generate from what it has time to execute and submit. A large pool helps only when selection improves. In a practical comparison you would measure how many extra successes came from the added computation.",
      figure:{
        label:'Sample budget',kind:'trace',names:['Small','Medium','Large'],
        frames:[[100,null,null],[100,1000,null],[100,1000,10000]],
        captions:['A hundred candidates give the first selection pool for ten slots.','A thousand draws offer more chances to generate a different algorithm.','Ten thousand draws expand the pool again without changing the ten submissions available.'],
        note:'The count is an invented scale example, with sample generation measured separately from allowed submissions.'
      }
    },
    {
      heading:'Why raise the sampling temperature?',page:12,ref:'§4.4 · Large scale sampling',
      text:"Temperature changes how sharply the next-token probability distribution favors its current leaders. In a toy choice between options with original probabilities 80% and 20%, doubling the temperature is equivalent to taking square roots of the probabilities and renormalizing. The result becomes roughly 67% versus 33%. With more draws the less common branch can appear more often, at the cost of more samples that follow weak alternatives.\nSquaring the toy probabilities at half temperature and renormalizing makes the leading choice even more likely. Doubling temperature softens that gap instead. Neither operation decides whether a particular candidate program handles the required edge case.",
      figure:{
        label:'Temperature setting',kind:'shares',names:['Likely','Less likely'],
        frames:[[94.12,5.88],[80,20],[66.67,33.33]],
        captions:['At temperature one half, the distribution strongly favors the leading option.','At unit temperature the original toy probabilities are 80% and 20%.','At double temperature the less likely option reaches about one third.'],
        note:'These probabilities come from rescaling two invented logits. Real program sampling makes many such choices in sequence.'
      }
    }
  ]
};
