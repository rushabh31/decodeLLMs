export default {
  id:'flamingo',
  title:'Flamingo: a Visual Language Model for Few-Shot Learning',
  authors:'Jean-Baptiste Alayrac et al.',
  source:'https://arxiv.org/abs/2204.14198v1',
  year:2022,
  intro:'Show a model a leaf photo with “rounded,” then a pointed leaf with “pointed.” Can it follow the same answer format for a new leaf without changing its weights?',
  sections:[
    {
      heading:'Give examples inside the question',
      text:"Show two answered cards, then a new photo with only the question. A **shot** is one worked example. A two-shot prompt tells the model what to inspect and shows the desired answer format. Flamingo reads photos and words in the order they appear, then generates the missing response. The prompt changes between tasks while the trained weights stay fixed.\nAn example connects the type of task with the kind of answer you want. In the leaf cards, a photo and question followed by “rounded” teach the format as well as what to examine. If both demonstrations answer with a single shape word, a similarly short response is natural on the final card.\n\nThe last photo has no answer attached. The model uses the earlier pattern to continue the sequence. This is **in-context learning**, where the examples are part of the current prompt rather than an additional round of weight updates.",
      figure:{
        h:245,label:'Worked cards to reveal',min:0,max:2,step:1,value:2,
        alt:'Two possible demonstration leaf cards sit before a new, unanswered leaf question.',
        note:'Constructed example of the visual question-answering format in Figure 8. It does not report a model prediction.',
        draw(v,g){
          const {text,rect,path}=g;
          let out=text(320,32,'What shape is the leaf?',25);
          [115,320,525].forEach((x,i)=>{
            const show=i<v||i===2,c=i===2?'#6141c8':'#00796e';
            out+=rect(x-78,61,156,132,show?'#ecf7f1':'#f2eff7',9,c,show?2:0);
            if(show){
              out+=path(i===0?'M76 138 Q73 93 124 97 Q170 107 119 145 Q94 155 76 138Z':'M'+(x-39)+' 143 Q'+(x-30)+' 100 '+(x+38)+' 83 Q'+(x+31)+' 143 '+(x-39)+' 143Z',c,2,'#c8f2e6')+
                path('M'+(x-34)+' 145 Q'+x+' 127 '+(x+24)+' 103',c,2);
            }
            out+=text(x,178,show?[ 'Rounded','Pointed','Answer: …'][i]:'Hidden example',21,c);
          });
          return out+text(525,224,'New photo',22,'#6141c8');
        },
        readout(v){return v+' answered cards precede the unanswered leaf question.';}
      }
    },
    {
      heading:'Compress the leaf photo into 64 visual tokens',
      text:"A frozen image encoder turns a photo into a grid of feature vectors. A video produces one grid per sampled frame. Flamingo uses a **Perceiver Resampler** to turn all of an image’s or video’s features into a fixed set of 64 visual tokens. A learned set of 64 queries gathers information from the grid. Those outputs are the information about this photo that the language model can read.\nA visual token is a list of learned features that can carry information about a region or combination of regions. One leaf photo can have many such input locations. Adding frames from a clip multiplies the available visual locations before the resampler.\n\nUse the frame control and follow where the square grid grows. The 64 outputs stay the same in number. Their contents can change as the resampler attends to different areas and times. An unusually brief motion can still disappear if no sampled frame shows it.",
      figure:{
        h:227,label:'Visual input frames',min:1,max:4,step:1,value:2,
        alt:'Increasing the number of sample frames makes more visual grids but leaves 64 output tokens.',
        note:'Toy frames and grid sizes, based on Figure 4. The displayed visual token count of 64 is the paper’s setting.',
        draw(v,g){
          const {text,rect,path,arrow}=g;
          let out=text(142,32,'Frame features',24)+text(483,32,'Visual tokens',24);
          for(let i=0;i<v;i++){
            const x=40+44*i,y=65+12*i;
            out+=rect(x,y,91,83,'#edf5fa',7,'#235cb4',2)+path('M'+(x+17)+' '+(y+62)+' q12 -38 63 -43 q-19 48 -63 43Z','#00796e',2,'#c8f2e6');
          }
          out+=arrow(272,111,370,111,'#6141c8',3);
          for(let k=0;k<64;k++)out+=rect(403+k%8*20,57+Math.floor(k/8)*15,15,11,'#e6ddff',3);
          return out+text(481,210,'Always 64 per input',22,'#6141c8');
        },
        readout(v){return 'This input has '+v+' frame'+(v===1?'':'s')+' and still produces 64 visual tokens.';}
      },
      after:'The model samples a video at one frame per second before processing it. This can preserve a slow movement but miss an event between frames.'
    },
    {
      heading:'Open a route from vision to language',
      text:"Flamingo starts from a pretrained language model that already knows how to form an answer. During multimodal pre-training the vision and language backbones stay frozen. Newly inserted **cross-attention** layers let text positions query visual tokens. A learned gate multiplies the new response before it is added to the existing text state. At zero, it leaves that text state exactly as it was.\nFreeze means hold the existing learned numbers fixed during training. Flamingo can learn to add a useful visual correction without overwriting the language model’s previous ability to generate text.\n\nUse a gain of zero and notice that the added contribution is zero even if the picture representation itself is populated. A larger gain lets the new route influence the text state. For example, the language model may know the words pointed and rounded, and the visual route supplies evidence that favors one of them for the current leaf.",
      figure:{
        h:269,label:'Toy gate gain (%)',min:-100,max:100,step:10,value:50,
        alt:'An existing text value of 2 receives a gated visual update of 4, changing the sum as gain moves.',
        note:'Toy scalar addition that isolates a residual gate in Figure 5. The real network uses tanh of a learned parameter and adds a vector.',
        draw(v,g){
          const {text,rect,arrow,line,circle}=g,n=2+4*v/100,x=320+1.94*v;
          return text(95,32,'Text state',23)+text(316,32,'Visual update',23)+text(535,32,'Combined',23)+
            rect(36,75,119,69,'#dceaff',9)+text(95,118,'2',28,'#235cb4')+
            text(188,118,'+',28)+rect(218,75,193,69,'#e6ddff',9)+text(316,117,'4 × '+(v/100).toFixed(1),26,'#6141c8')+
            arrow(423,109,457,109)+rect(466,75,137,69,'#c8f2e6',9)+text(535,117,n.toFixed(1),27,'#00796e')+
            line(126,181,514,181,'#d6cbe8',3)+line(320,166,320,195,'#7e708e',2)+
            (v===0?circle(320,181,7,'#61667a'):arrow(320,181,x,181,v<0?'#ba3863':'#00796e',4))+
            text(320,243,v===0?'The text state passes through unchanged.':v<0?'The gate subtracts a visual update.':'The gate adds a visual update.',22);
        },
        readout(v){return 'Text 2 plus a gated update of '+(4*v/100).toFixed(1)+' gives '+(2+4*v/100).toFixed(1)+'.';}
      },
      aside:{title:'Which weights learn?',formula:'new state = state + tanh(α) × update',body:'The gate starts with α = 0. Flamingo learns the resampler and inserted visual-conditioning layers, including gates, while the pretrained vision and language backbones stay frozen for the main multimodal training phase.',ref:'§3.1.2 · Figure 5, PDF p. 12'}
    },
    {
      heading:'Follow the last photo while keeping the earlier words',
      text:"At the final leaf question, the cross-attention layer can directly read the new photo’s visual tokens. Earlier text still provides context through the language model’s self-attention. Earlier images may affect that text’s representations, so their information can reach later tokens indirectly. The mask prevents text from looking ahead to future photos.\nCompare asking “what shape was the earlier example?” before and after adding the new leaf. The permitted visual tokens change when a new image enters. A later turn can still use the example’s answered text, and that earlier text state may reflect evidence from its own photo.\n\nA **mask** specifies which positions a layer is allowed to read. Here it gives the most recent image a direct route and excludes both other images at that link and future images the prompt has not reached.",
      figure:{
        h:240,label:'Question position',min:1,max:3,step:1,value:3,
        alt:'A selected question links only to its most recent preceding leaf photo, while earlier text remains on the language route.',
        note:'Toy text positions based on Figure 6. In a text segment before any photo, the mask provides no direct visual input.',
        draw(v,g){
          const {text,rect,path,arrow,line}=g;let out=text(320,32,'Which photo can this text position see?',24);
          const labels=['Example A','Example B','New photo'],xs=[116,320,524];
          xs.forEach((x,i)=>{
            const on=i===v-1,c=on?'#00796e':'#a59bb9';
            out+=rect(x-69,53,138,46,on?'#c8f2e6':'#f1eef7',7)+text(x,83,labels[i],21,c)+rect(x-78,149,156,45,on?'#e6ddff':'#f1eef7',7)+text(x,178,'Question '+(i+1),21,on?'#6141c8':'#61667a');
            if(on)out+=g.flow(x,103,x,144,'#00796e');
            if(i<2)out+=arrow(x+82,172,x+118,172,'#61667a',2);
          });
          return out+text(320,227,'Past text can still carry earlier clues',21);
        },
        readout(v){return 'Question '+v+' directly cross-attends to '+['example photo A','example photo B','the new photo'][v-1]+'.';}
      }
    },
    {
      heading:'Generate an answer or compare fixed options',
      text:"The model was trained to predict the next text token from prior text and visuals. On a new task it can generate an answer up to an end marker. If the task offers a fixed list, the paper instead appends one candidate answer at a time and compares their sequence log-likelihoods. If “pointed” scores −0.5 and “rounded” scores −1.3, “pointed” wins because a less negative log-likelihood is higher.\nA likelihood estimates how strongly the model predicts an answer sequence in context. Add log probabilities for successive tokens to score a complete answer without multiplying many small numbers directly. That makes a less negative score the larger one when both come from the same prompt.\n\nGenerating freely gives the model opportunities to add words the choices never mention. With a fixed list you can compare the named outputs directly. The alternatives must still cover the correct response for this rule to find it.",
      figure:{
        h:217,label:'Answering mode',min:1,max:2,step:1,value:2,
        alt:'The same leaf question can yield a generated answer or a ranking of two candidate answers.',
        note:'Toy answer and likelihoods. The drawing represents the two evaluation routes in §3.3, not a run of Flamingo.',
        draw(v,g){
          const {text,rect,arrow}=g;
          let out=text(320,32,'Question: What shape is the new leaf?',24)+arrow(321,47,321,75,'#6141c8',3);
          if(v===1)out+=rect(159,88,322,65,'#c8f2e6',10)+text(320,129,'pointed → end of chunk',23,'#00796e');
          else out+=rect(83,89,210,62,'#c8f2e6',10)+text(188,128,'pointed · −0.5',24,'#00796e')+
            rect(350,89,210,62,'#e6ddff',10)+text(455,128,'rounded · −1.3',24,'#6141c8');
          return out+text(320,199,v===1?'Write the response':'Choose the higher whole-answer score',22);
        },
        readout(v){return v===1?'Generate text and stop at the end-of-chunk token.':'Compare the full candidate likelihoods. Pointed wins in this constructed example.';}
      }
    },
    {
      heading:'More examples can help, but the task still matters',
      text:"Table 3 reports the same 80-billion-parameter model at different shot counts. On OK-VQA, which asks questions that often need world knowledge, it scores 50.6 with no visual demonstrations, 57.4 with four and 57.8 with 32. On VQAv2 it rises from 56.3 to 67.6 across the same settings, still below the cited task-fine-tuned result of 80.2.\nA demonstration can teach both a skill and a response convention. Extra cards can help when the task needs a particular format and the examples represent the new cases well. Their visual tokens and text also take up room. An unhelpful example can distract from the task or replace context that matters more.\n\nRead the two reported task rows separately. The same model and shot count do not make those datasets interchangeable. They ask different questions and their task-trained references use a different source of supervision.",
      figure:{
        h:218,label:'Shot setting',min:1,max:3,step:1,value:2,
        alt:'Two exact score bars update as the number of examples changes from zero to four to thirty-two.',
        note:'Table 3 for the 80B model. Bars compare the same model without task fine-tuning. Zero-shot follows the paper’s text-only formatting convention.',
        draw(v,g){
          const {text,rect}=g;const [shots,a,b]=[[0,50.6,56.3],[4,57.4,63.1],[32,57.8,67.6]][v-1];
          return text(320,32,shots+' visual demonstrations',25)+text(128,94,'OK-VQA',21,'#00796e',650,'end')+rect(148,69,a*5.7,30,'#00796e',5)+text(160+a*5.7,93,a.toFixed(1),22,'#00796e',700,'start')+
            text(128,158,'VQAv2',21,'#6141c8',650,'end')+rect(148,133,b*5.7,30,'#6141c8',5)+text(160+b*5.7,157,b.toFixed(1),22,'#6141c8',700,'start');
        },
        readout(v){return ['Zero visual demonstrations: OK-VQA 50.6 and VQAv2 56.3.','Four examples: OK-VQA 57.4 and VQAv2 63.1.','Thirty-two examples: OK-VQA 57.8 and VQAv2 67.6.'][v-1];}
      },
      after:'A plausible reply can still name details that are absent. The benchmarks measure performance on collections of questions, not whether a generated answer about one leaf is grounded.'
    }
  ],
  takeaway:'Flamingo adds a learned route from a photo or video into a frozen language model, then uses worked examples in the prompt to shape its answer.',
  check:{question:'The prompt shows a circular leaf, then a new pointed leaf and asks, “What shape is this?” Which image can the final question directly cross-attend to?',answer:"It directly reads the pointed leaf because that is the latest image before the question. The earlier example can still inform the answer through the text representations.\nThe earlier card can still teach that “circular” is a valid style of answer through its words. The last leaf supplies the visual evidence for the new answer, so its pointed edge can matter even though the earlier demonstration had a different shape."}
};
