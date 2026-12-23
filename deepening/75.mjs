export default {
  reading:{
    title:'LLaVA project · visual instruction data and architecture',
    url:'https://llava-vl.github.io/',
    lesson:'Compare the architecture illustration with the conversation, detailed description, and reasoning example panels. A single connector handles the image features while the written request tells the decoder which kind of response to produce.'
  },
  sections:[
    {
      heading:'See why detecting both objects can still give a wrong answer',page:8,ref:'§5.1 · Table 6',
      text:"Strawberries sit beside a cup of yogurt. A model that detects both objects can still assign the nearby fruit as the flavor. Read the cup’s own label, which says orange, and check that the evidence refers to yogurt rather than the fruit beside it.",
      figure:{
        label:'Evidence checked',min:1,max:4,step:1,value:2,h:248,
        alt:'Highlights move from the fruit to the cup and then to its label, where a strawberry claim can be checked.',
        note:"The objects and labels are invented. Table 6 discusses limitations in the paper’s examples.",
        draw(v,g){
          let s=g.rect(66,43,508,144,'#edf3fc',13,'#99a9c8',3)+g.line(88,157,550,157,'#a3b1ca',5)
            +g.rect(137,102,119,47,'#eecdca',7)+g.path('M363 81 L470 81 L457 150 L377 150 Z','#8566c9',3,'#e8dafb')
            +g.rect(355,76,124,12,'#a383db',4);
          for(let i=0;i<4;i++)s+=g.circle(158+i*25,114+(i%2)*11,10,'#cf587b');
          if(v===1)s+=g.rect(126,92,143,66,'none',10,'#ac4267',4);
          if(v===2)s+=g.rect(344,68,145,96,'none',10,'#7250c8',4);
          if(v>=3)s+=g.rect(382,103,70,25,'#ffcd81',4)+g.text(417,122,'Orange',18,'#7b4514');
          if(v===4)s+=g.path('M268 121 H345','#a3486e',3)+g.circle(303,121,10,'#fff3f4','#a3486e',3);
          const line=['Fruit found','Cup found','Check the cup label','Fruit beside the cup is separate'][v-1];
          return s+g.text(320,225,line,24);
        },
        readout(v){
          return ['Strawberries are present in the fruit container. Their presence identifies a fruit.','One cup is present on the same shelf. Its flavor is still unverified.','The toy cup label says orange. Read the property from the object it describes.','Nearby strawberries do not make the cup strawberry-flavored. The question binds a flavor to the yogurt.'][v-1];
        }
      },
      after:"When evaluating a response, check claims about relations, containment, and written labels separately from object recognition. One correct noun can coexist with an incorrect relation."
    },
    {
      heading:'Follow the dimensions of a single projected patch',page:4,ref:'§4.1 · Figure 1',
      text:"Multiply the toy patch [2, 1] by three projection rows. A row with weights [1, 0] takes the first coordinate. The next uses [0, 1]. The third uses [1, 1], so it yields 2 + 1 = 3.\n\nThe output [2, 1, 3] occupies one decoder position. Its coordinates are components of an embedding rather than three different tokens.",
      figure:{
        label:'Output coordinates',kind:'bars',names:['First','Second','Third'],
        frames:[[2,0,0],[2,1,0],[2,1,3]],
        "captions": [
          "Read the first coordinate, 2.",
          "Read the second coordinate, 1.",
          "Add them to produce the third coordinate, 3."
        ],
        note:"The width and weights are invented. In LLaVA the projection is fitted in training."
      }
    },
    {
      heading:'Read the data mixture behind a single image',page:4,ref:'§3 · Dataset composition',
      text:"The 158K visual instructions include about 58K conversations, 23K detailed descriptions, and 77K complex reasoning examples. One café image could support a location question, a fuller description, or a cautious inference about an activity. The prompts show three target behaviors for the same kind of input.\n\nThe 77K category contributes nearly half of the rounded instructional total. Counts describe how the dataset is composed, not which categories the model answers most accurately.",
      figure:{
        label:'Instruction data added',kind:'shares',names:['Chat','Details','Reasoning'],
        frames:[[58,0,0],[58,23,0],[58,23,77]],
        "captions": [
          "Start with the roughly 58K conversation examples.",
          "Add roughly 23K detailed descriptions.",
          "Add roughly 77K complex reasoning examples."
        ],
        note:"The end of §3 describes the instruction data. The café prompts are illustrations."
      }
    },
    {
      heading:'Choose which answers a judge needs to reconsider',page:8,ref:'§5.2 · ScienceQA ensembles; Table 7 on sheet 9',
      text:"When LLaVA and text GPT-4 agree on a ScienceQA answer, the decision can keep it. When GPT-4 declines, a complement scheme can take LLaVA’s choice. A judging procedure also lets GPT-4 revisit disagreement after seeing the candidate answers.\n\nA text-only judge can compare coherence and combine clues expressed by the candidates. It cannot inspect a diagram that both candidates misread.",
      figure:{
        label:'Ensemble situation',kind:'tokens',names:['Question','LLaVA','GPT-4','Judge'],
        frames:[[4,2,2,0],[4,2,3,0],[4,2,1,4]],
        "captions": [
          "Agreement offers a shared choice.",
          "A GPT-4 abstention leaves LLaVA’s answer available.",
          "A disagreement gives the judge both candidates to reconsider."
        ],
        note:"The three proposed situations illustrate decisions discussed for the ScienceQA ensembles."
      }
    },
    {
      heading:'Measure the alignment stage by removing it',page:9,ref:'§5.2 · Table 8',
      text:"The reference ScienceQA configuration reaches 90.92%. Removing visual alignment before ScienceQA training gives 85.81%, a drop of 5.11 points. A separate ablation reads features from the last rather than the penultimate CLIP layer and gives 89.96%, 0.96 points below the reference.\n\nEach difference is relative to the 90.92% run. The bars do not represent three successive steps in a single training run.",
      figure:{
        label:'Ablation result',kind:'bars',names:['Best','No alignment','Last layer'],
        frames:[[90.92,0,0],[90.92,85.81,0],[90.92,85.81,89.96]],
        "captions": [
          "Start at the ScienceQA reference, 90.92%.",
          "Omit pre-alignment and accuracy becomes 85.81%.",
          "Change the CLIP layer in a separate run and accuracy becomes 89.96%."
        ],
        note:"Table 8 reports held-out ScienceQA accuracy in percent for the shown settings."
      }
    }
  ]
};
