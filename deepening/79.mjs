export default {
  reading:{
    title:'Molmo · Ai2 demonstrations and evaluation charts',
    url:'https://allenai.org/blog/molmo',
    lesson:'Watch the pointing example, then compare the benchmark bars with the human-preference chart. A visually checkable point gives a different type of evidence from a benchmark score or a preference vote.'
  },
  sections:[
    {
      heading:'Audit the order and locations behind a count',page:8,ref:'§6 · Table 4',
      text:"This shelf contains three cartons: upper left, upper right, and one lower down. Follow the generated points in reading order. The first two belong to different objects on the upper shelf, and the third identifies the remaining item. Only then does the example state the count.",
      figure:{
        label:'Pointing step',min:1,max:4,step:1,value:2,h:250,
        alt:'Numbered points appear on an upper-left, upper-right, and then lower carton before a count is displayed.',
        note:"The toy image renders coordinate text as a numbered marker.",
        draw(v,g){
          const items=[[174,86],[431,86],[286,160]];
          let s=g.rect(80,34,480,160,'#f2ecfb',10)+g.line(97,120,542,120,'#9c8fb5',3);
          items.forEach(([x,y],i)=>{
            const marked=i<v;
            s+=g.rect(x-32,y-26,64,51,'#f0a2ae',6,'#ba5b77',2)+g.line(x-25,y-11,x+25,y-11,'#f9ebed',4);
            if(marked)s+=g.circle(x,y,16,'#167f6b')+g.text(x,y+8,i+1,23,'#ffffff');
          });
          if(v===4)s+=g.tag(320,222,'Total: 3','#c0ecdf','#146758',170,42,23);
          else s+=g.text(320,225,v+' marked '+(v===1?'carton':'cartons'),22);
          return s;
        },
        readout(v){
          return ['Point one marks the upper-left carton.','Point two marks the upper-right carton, ending the first row.','Point three marks the carton in the next row. The three points refer to distinct items.','The stated count is three. It agrees with three distinct marked cartons.'][v-1];
        }
      },
      after:"A point order helps a viewer audit a response. Validate each mark against the image, which can reveal a duplicate, a missing item, or a click on an ineligible object."
    },
    {
      heading:'Count overlapping crops and visual tokens separately',page:9,ref:'Appendix A.1 · Figure 5',
      text:"Give the global view 36 visual features for the toy count. Two local views contribute another 72. With four local views, the local total is 144 and the combined total is 180. These counts treat every shown view as contributing 36 retained features.\n\nThe practical cost depends on how many crop features remain after omitting overlap margins and applying the connector. A larger visual sequence can preserve finer evidence.",
      figure:{
        label:'Visual tokens tallied',kind:'bars',names:['Global','Local'],
        frames:[[36,0],[36,72],[36,144]],
        "captions": [
          "One global view contributes 36 features.",
          "Two close views contribute 72 more.",
          "Four close views contribute 144 for a total of 180."
        ],
        note:"The figure uses toy feature counts before any markers. Figure 5 shows the crop construction."
      }
    },
    {
      heading:'Use the counting ablation to distinguish order from verbosity',page:8,ref:'§6 · Table 4(a–c)',
      text:"The PixMo-Count validation score is 80.2 with direct counting. Asking for usable points first gives 86.3. Putting the count before the points yields 77.6. These results compare ordering and supervision choices rather than simply adding extra words to a reply.\n\nA counting interface can test both final correctness and whether the underlying points help verify it.",
      figure:{
        label:'Counting protocol',kind:'bars',names:['Count','Point first','Count first'],
        frames:[[80.2,0,0],[80.2,86.3,0],[80.2,86.3,77.6]],
        "captions": [
          "Direct count reaches 80.2.",
          "Point first reaches 86.3.",
          "Count first reaches 77.6."
        ],
        note:"Table 4 reports the three scores from the counting ablations."
      }
    },
    {
      heading:'See what a prompt-specific output tag protects',page:5,ref:'§4 · Training style tags',
      text:"A chart gives the number 12 in the requested row. Some supervised tasks expect ‘12’; another prompt can ask to explain which row supplies twelve. A prompt-specific style tag lets the model see which sort of response is wanted without changing the chart.\n\nThe desired amount can be identical while the target wording changes. Inspect the style tag used for training and evaluation before interpreting a response’s length.",
      figure:{
        label:'Task framing',kind:'tokens',names:['Same image','Bare 12','Show why','Answer'],
        frames:[[2,1,0,0],[2,2,1,0],[2,0,2,4]],
        "captions": [
          "Both questions read the same chart.",
          "The short-answer style favors a number alone.",
          "The conversational style can include the source row."
        ],
        note:"The 12 and the chart are invented."
      }
    },
    {
      heading:'Ask what changes when document examples are included',page:8,ref:'§6 · Table 3(c)',
      text:"Table 3(c) gives 72.5 with only academic examples, 74.0 after adding PixMo-Docs, and 76.9 for the wider mixture. Document examples can train the model to read a row or small label in a way that broad image captions rarely test.\n\nThe additive data changes describe a measured mixture comparison. A different document workload can benefit from a different set of examples.",
      figure:{
        label:'Tuning mixture',kind:'bars',names:['Academic','Add Docs','Broader mix'],
        frames:[[72.5,0,0],[72.5,74,0],[72.5,74,76.9]],
        "captions": [
          "Academic data alone gives 72.5.",
          "Adding PixMo-Docs gives 74.0.",
          "The broader mixture gives 76.9."
        ],
        note:"The bars use the paper’s average benchmark score scale."
      }
    }
  ]
};
