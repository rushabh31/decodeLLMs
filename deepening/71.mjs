export default {
  reading:{
    title:'Competitive programming with AlphaCode',
    url:'https://deepmind.google/blog/competitive-programming-with-alphacode/',
    lesson:'Trace the architecture diagram from large-scale sampling through filtering and clustering. Compare that search with the separate work of building trustworthy contest tests.'
  },
  sections:[
    {
      heading:'Generate a harder test and check its true answer',page:8,ref:'§3.2.1 · Table 2',
      text:"Change a toy range-counting input to put a value exactly at its upper boundary. A candidate that excludes equality can now disagree with the reference. In CodeContests curation the authors retain mutated inputs when 30 known accepted programs agree on the expected output.",
      figure:{
        label:'Test-building stage',min:1,max:4,step:1,value:2,h:237,
        alt:'Number ticks expose the shifted boundary item, then reference agreement and the candidate result are shown separately.',
        note:"The boundary case is invented. The agreement criterion comes from the study’s data curation.",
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
      after:"Running many accepted reference solutions gives evidence that the mutated case has an unambiguous intended answer. That calibration differs from asking an unverified candidate to label its own new test."
    },
    {
      heading:'Measure how curation changes test false positives',page:8,ref:'§3.2.1 · Table 2',
      text:"Manual review of the test curation finds 62% false positives under raw CodeContests and 4% with curated tests. Counting incorrect or too-slow programs together gives 88% and 46%. The latter comparison shows that correctness and performance pitfalls are not fully removed by stronger tests.\n\nInspecting one passing program per sampled problem estimates the reported rates for that procedure. It does not enumerate every false positive in the dataset.",
      figure:{
        label:'Verification results',kind:'bars',names:['Raw','Curated'],
        frames:[[62,0],[62,4],[88,46]],
        "captions": [
          "The raw false-positive estimate is 62%.",
          "The curated incorrect-program estimate is 4%.",
          "Including too-slow solutions yields 88% and 46% under the two conditions."
        ],
        note:"The measured rates use the paper’s manual sampled review."
      }
    },
    {
      heading:'Separate generation coverage from selection quality',page:15,ref:'§5.2 · Evaluation setup',
      text:"Out of ten toy issues, eight generated pools contain a passing code sample. The public filter leaves seven after the only correct algorithm in one pool hits an incidental timeout in the toy prefilter. The submitted choices cover five. Full-pool oracle success is 80%, whereas the actual selected success is 50%.\n\nAn improvement at the generator does not eliminate the filtering gap or selection gap. Evaluating each count identifies where correct solutions were lost.",
      figure:{
        label:'Pipeline stage',kind:'tiles',names:['Generated','Survived','Submitted'],
        frames:[[8,0,0],[8,7,0],[8,7,5]],
        "captions": [
          "Eight pools contain an algorithm that solves the toy problem.",
          "Seven retain one after filtering; a toy prefilter timeout loses the eighth.",
          "Five include one in the submitted set."
        ],
        note:"The three counts form an invented funnel of candidate coverage."
      }
    },
    {
      heading:'Prevent strong-looking output from hiding high cost',page:12,ref:'§4.4 · Large scale sampling',
      text:"Compare toy pools of 100, 1,000 and 10,000 programs while holding the ten slots fixed. More candidates can expose a valid approach but all of them consume generation resources, and many will also be executed on visible tests.\n\nSearch at scale works when a useful candidate survives into final selection often enough to justify the cost. Large pools do not increase the allowed output set.",
      figure:{
        label:'Sample budget',kind:'trace',names:['Small','Medium','Large'],
        frames:[[100,null,null],[100,1000,null],[100,1000,10000]],
        "captions": [
          "The small pool samples 100 programs.",
          "The middle setting samples 1,000.",
          "The largest toy setting samples 10,000 with the same ten slots."
        ],
        note:"The candidate counts are illustrative, with the submission cap constant."
      }
    },
    {
      heading:'Why raise the sampling temperature?',page:12,ref:'§4.4 · Large scale sampling',
      text:"A base next-token distribution favors two options at 80% and 20%. Halving temperature squares the probabilities before normalizing and gives about 94.12% and 5.88%. Doubling it gives the normalized square roots, 66.67% and 33.33%.\n\nA warmer distribution promotes less common paths. Generating at scale can use those rare branches, while the tester and selector still have to reject their failures.",
      figure:{
        label:'Temperature setting',kind:'shares',names:['Likely','Less likely'],
        frames:[[94.12,5.88],[80,20],[66.67,33.33]],
        "captions": [
          "Low temperature concentrates on the leading option.",
          "The base setting splits 80% and 20%.",
          "The warmer setting raises the less common option to 33.33%."
        ],
        note:"The two-option probabilities illustrate different sampler temperatures."
      }
    }
  ]
};
