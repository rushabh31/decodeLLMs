export default {
  reading:{
    title:'Molmo · Ai2 demonstrations and evaluation charts',
    url:'https://allenai.org/blog/molmo',
    lesson:'Watch the pointing example, then compare the benchmark bars with the human-preference chart. A visually checkable point gives a different type of evidence from a benchmark score or a preference vote.'
  },
  sections:[
    {
      heading:'Audit the order and locations behind a count',page:8,ref:'§6 · Table 4',
      text:"Molmo can point to each instance before returning the count. The model learns points in top-to-bottom and left-to-right order from the training data. Step through this invented shelf with two cartons on its upper row and one below. Sorting lets the reader tell whether the model skipped an upper carton or visited the same position twice.\nAs the points arrive, scan the scene in the same order as the markers. An early mark establishes the first eligible item in the top row. A later visit to the same spot should raise a duplicate concern despite its different number.",
      figure:{
        label:'Pointing step',min:1,max:4,step:1,value:2,h:250,
        alt:'Numbered points appear on an upper-left, upper-right, and then lower carton before a count is displayed.',
        note:'The paper predicts coordinates in text. This illustration renders those coordinates as markers on a toy image.',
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
      after:'Order structures the output. The evidence that each position points to a matching item still comes from checking the rendered marks against the image.'
    },
    {
      heading:'Count overlapping crops and visual tokens separately',page:9,ref:'Appendix A.1 · Figure 5',
      text:"Molmo takes a global view and several local square crops, then extracts patch features from every view. Suppose an invented setup uses a two-by-two local grid with 36 output patches per crop, plus a global crop with 36. The four high-resolution regions alone supply 144 patch features; adding the global view gives 180 before special markers and any overlap handling. More crop regions can preserve smaller details while increasing input cost.\nKeep the number of crops separate from the number of features per crop. The global view contributes its own small set of features, and each local view contributes many more. Increasing the number of local views takes a larger share of the visual context.",
      figure:{
        label:'Visual tokens tallied',kind:'bars',names:['Global','Local'],
        frames:[[36,0],[36,72],[36,144]],
        captions:['One global crop gives 36 toy patch features from the whole image.','Two detailed views add 72 features spanning separate regions.','Four detailed crops contribute 144 features, bringing the pre-marker total to 180.'],
        note:'Counts are a teaching simplification based on the figure’s small local example. Real Molmo settings use larger crop grids and additional formatting.'
      }
    },
    {
      heading:'Use the counting ablation to distinguish order from verbosity',page:8,ref:'§6 · Table 4(a–c)',
      text:"The paper compares direct counting, pointing before counting, and counting before pointing. On the PixMo-Count validation set the reported scores are 80.2, 86.3, and 77.6 respectively. A plausible interpretation is that grounds for a count can influence it when produced first. A separate test with randomly placed points helps investigate whether extra output tokens alone explain the gains.\nThe order of outputs matters for this procedure. A point list can supply intermediate evidence when the count follows it. An already emitted count may be wrong even if the late attempt to provide supporting points is more accurate.",
      figure:{
        label:'Counting protocol',kind:'bars',names:['Count','Point first','Count first'],
        frames:[[80.2,0,0],[80.2,86.3,0],[80.2,86.3,77.6]],
        captions:['Direct counting gives 80.2 on PixMo-Count validation in the ablation.','Producing actual points before the count gives 86.3.','Returning a count ahead of its points scores 77.6 in the same evaluation.'],
        note:'The barchart compares concrete training and inference procedures in one ablation. Differences may not transfer unchanged to other models.'
      }
    },
    {
      heading:'See what a prompt-specific output tag protects',page:5,ref:'§4 · Training style tags',
      text:"Molmo uses task-specific tags for many supervised datasets because those datasets reward very particular answer styles. A chart test might ask for digits alone, while a conversational user wants to know which column supports the answer. In this invented example, a terse output of “12” is suitable for a short-answer metric. A tagged training example can associate that format with a benchmark convention rather than enforcing it on every response.\nRead the instruction next to the same image. The terse figure can be appropriate if the task expects that one number. A user asking which shelf it came from needs the answer to mention the visible row or related clue.",
      figure:{
        label:'Task framing',kind:'tokens',names:['Same image','Bare 12','Show why','Answer'],
        frames:[[2,1,0,0],[2,2,1,0],[2,0,2,4]],
        captions:['Read the same chart to find a quantity in a particular row.','A task style requiring a number alone favors a terse answer.','A conversational prompt can instead ask for the same value with its supporting row.'],
        note:'Some PixMo tasks intentionally use no style tag. The invented token labels are descriptive examples rather than the exact vocabulary.'
      }
    },
    {
      heading:'Ask what changes when document examples are included',page:8,ref:'§6 · Table 3(c)',
      text:"The report scores supervised fine-tuning mixtures on an eleven-task average. Academic-only training scores 72.5 in Table 3(c). Adding PixMo-Docs produces 74.0, while the paper’s broader PixMo mixture with academic data reaches 76.9. A document example can contribute practice locating small words and symbols. The third comparison adds multiple kinds of examples, making it unsuitable for assigning its entire increment to one component.\nFrom the first to second bar the mixture gains document examples. The third bar adds a broader set, so its improvement has several possible causes. The ablation helps separate changes in supervision from differences between unrelated models.",
      figure:{
        label:'Tuning mixture',kind:'bars',names:['Academic','Add Docs','Broader mix'],
        frames:[[72.5,0,0],[72.5,74,0],[72.5,74,76.9]],
        captions:['The academic-only supervised setting gives an average score of 72.5.','Adding PixMo-Docs yields a reported 74.0.','The larger reported academic and PixMo combination gives 76.9.'],
        note:'The scores describe the report’s ablation model and task suite, rather than every Molmo model variant.'
      }
    }
  ]
};
