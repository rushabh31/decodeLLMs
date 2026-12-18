export default {
  reading:{
    title:'LLaVA project · visual instruction data and architecture',
    url:'https://llava-vl.github.io/',
    lesson:'Compare the architecture illustration with the conversation, detailed description, and reasoning example panels. A single connector handles the image features while the written request tells the decoder which kind of response to produce.'
  },
  sections:[
    {
      heading:'See why detecting both objects can still give a wrong answer',page:8,ref:'§5.1 · Table 6',
      text:"In a reported refrigerator example, LLaVA sees yogurt and strawberries but incorrectly answers that strawberry-flavored yogurt is present. The two nouns are compatible with the photo, yet the requested property belongs to one object. Use this original toy refrigerator drawing to separate seeing strawberries, seeing a yogurt cup, and reading the flavor on that cup.\nMoving the highlight from the berries to the yogurt does not carry the berry label over to the cup. The actual attribute must come from a clue tied to that object, such as writing on its label or a clearly associated visual mark.",
      figure:{
        label:'Evidence checked',min:1,max:4,step:1,value:2,h:248,
        alt:'Highlights move from the fruit to the cup and then to its label, where a strawberry claim can be checked.',
        note:'The orange flavor label here is invented. The paper’s annotated refrigerator contains a set of different yogurts and separate fruit.',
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
      after:'Visual concepts have to be linked to the correct objects and relationships. A model can produce a plausible response while misassigning a property across patches.'
    },
    {
      heading:'Follow the dimensions of a single projected patch',page:4,ref:'§4.1 · Figure 1',
      text:"The visual encoder and language decoder can produce vectors of different widths. The projection maps each visual feature vector independently into the decoder’s embedding width. In a toy patch representation [2, 1], use projection rows [1, 0], [0, 1], and [1, 1]. Their dot products produce [2, 1, 3]. The projection changes the representation of a patch, while the sequence can preserve one position for each feature.\nEach row in this toy projection combines the two input numbers into one output coordinate. Using three rows therefore produces the three-coordinate vector required by the decoder example. This operation does not itself answer any question about the photo.",
      figure:{
        label:'Output coordinates',kind:'bars',names:['First','Second','Third'],
        frames:[[2,0,0],[2,1,0],[2,1,3]],
        captions:['The first projection row takes only the first coordinate, giving two.','The second row takes only the second coordinate, giving one.','The third adds both input coordinates, giving three in the new representation.'],
        note:'Weights and vector lengths here are invented. The real projection is learned from image-language training.'
      }
    },
    {
      heading:'Read the data mixture behind a single image',page:3,ref:'§3 · Table 1',
      text:"The visual instruction dataset includes approximately 58,000 conversation examples, 23,000 detailed descriptions, and 77,000 complex reasoning examples. Suppose the bike photo’s text says it stands beside a window. Conversation can request its position, description can ask for a scene account, and reasoning can ask why a rack would be preferable. These prompts provide related but different signals about how the same visual evidence should shape the answer.\nThe quantities describe the mix of training examples, and one picture can give rise to several kinds of prompts. A request to locate the bicycle and one to consider why someone parked it there exercise different uses of scene information.",
      figure:{
        label:'Instruction data added',kind:'shares',names:['Chat','Details','Reasoning'],
        frames:[[58,0,0],[58,23,0],[58,23,77]],
        captions:['Conversation makes up 58 thousand examples in the rounded dataset counts.','Adding detailed descriptions contributes another 23 thousand examples.','Complex reasoning adds about 77 thousand, making this the largest category reported.'],
        note:'The categories come from the paper. The bike prompts are invented and do not represent specific dataset items.'
      }
    },
    {
      heading:'Choose which answers a judge needs to reconsider',page:8,ref:'§5.2 · ScienceQA ensembles; Table 7 on sheet 9',
      text:"The paper’s judge procedure asks GPT-4 again when GPT-4 and LLaVA initially give different answers. The complement procedure instead uses LLaVA when the text-only model supplies no answer. In a chart question the missing plot may cause text-only abstention. In a question solvable from the prompt text, a disagreement can be a signal to compare the two explanations. Neither procedure treats every request the same way.\nThe judge procedure and complement procedure address different cases. A disagreement produces two candidate answers to reconsider. A text-only abstention leaves a gap for the visual model’s answer. The decision rule is part of the reported system.",
      figure:{
        label:'Ensemble situation',kind:'tokens',names:['Question','LLaVA','GPT-4','Judge'],
        frames:[[4,2,2,0],[4,2,3,0],[4,2,1,4]],
        captions:['When the candidates agree, no disagreement needs to be resolved.','On a text-only abstention, the complement scheme can use LLaVA’s result.','When the initial answers conflict, resubmit the question and both candidate outcomes to the judge.'],
        note:'The judge in this experiment is text-only. It relies on the question and candidates rather than directly inspecting the original picture.'
      }
    },
    {
      heading:'Measure the alignment stage by removing it',page:9,ref:'§5.2 · Table 8',
      text:"The ScienceQA ablation removes the feature-alignment pretraining stage and reports 85.81%, compared with 90.92% for the best setting. A separate variant using the last CLIP layer rather than its preceding layer scores 89.96%. The first gap is 5.11 percentage points, much larger than 0.96 in the second comparison. These measured deltas support stage usefulness and feature choice separately within the reported setup.\nCompare each variant with the best setting rather than adding the two drops together. The experiment changes the alignment stage in one case and the selected feature layer in the other. The two effects can interact in a different setup.",
      figure:{
        label:'Ablation result',kind:'bars',names:['Best','No alignment','Last layer'],
        frames:[[90.92,0,0],[90.92,85.81,0],[90.92,85.81,89.96]],
        captions:['The reference model scores 90.92% on the reported ScienceQA comparison.','Training directly on ScienceQA without pre-alignment drops this to 85.81%.','Using the last CLIP layer gives a separate reported result of 89.96%.'],
        note:'The bars show percentage accuracy from Table 8. These variants do not establish how the same changes would affect another dataset.'
      }
    }
  ]
};
