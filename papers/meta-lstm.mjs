export default {
  id:'meta-lstm',title:'Optimization as a Model for Few-Shot Learning',authors:'Sachin Ravi and Hugo Larochelle',
  source:'https://arquivo.pt/noFrame/replay/20251224102050id_/https://openreview.net/pdf?id=rJY0-Kcll',year:2017,
  intro:"Two labeled leaf photos teach the classifier how to adjust for a new pair of classes. A different photo then tells the authors whether their learned adjustment rule was useful.",
  sections:[
    {
      heading:"Which photographs can adjust the classifier?",
      text:"Set out one photo of each leaf with a label. These examples are the **support set**. Keep another photo as the **query**, the one we want to name after using the examples. The **classifier** is the program that sorts leaves into classes. Compare its guesses on the support photos with their labels. The update rule, or **optimizer**, adjusts the classifier’s learned numbers. Then ask for a prediction on the query photo without showing its answer. This little task is called an **episode**.",
      figure:{
        label: 'Stage in the leaf episode', min: 1, max: 3, step: 1, value: 2, h: 276,
        alt: 'A learned optimizer uses two labeled leaves to adapt a classifier, then the classifier reads an unmarked leaf.',
        draw: (v,g) => {
          const {text,rect,path,arrow}=g;
          const leafA='M-17 14L-13-4-3-1 2-18 9-11 20-16 17-4 11 0 8 10-17 14Z';
          const leafB='M-17 14Q-24-12 22-19Q23 14-17 14Z';
          const leaf=(x,y,s,c)=>'<g transform="translate('+x+' '+y+')">'+path(s,c,2,'white')+path('M-15 13L15-12',c,2)+'</g>';
          const a=v===1,b=v===2,c=v===3;
          return rect(20,39,173,152,a?'#dceaff':'#f6f5fb',10)+text(107,68,'Labeled leaves',21,'#235cb4')
            +leaf(54,111,leafA,'#235cb4')+leaf(54,157,leafB,'#00796e')
            +text(130,116,'Jagged',22,'#235cb4')+text(130,164,'Smooth',22,'#00796e')
            +arrow(194,116,232,116,a?'#235cb4':'#a09aaf',a?5:2)
            +rect(241,39,158,152,b?'#e6ddff':'#f6f5fb',10)+text(320,83,'Optimizer',22,'#6141c8')
            +arrow(320,96,320,131,b?'#6141c8':'#a09aaf',b?5:2)+text(320,161,'Classifier',22,'#6141c8')
            +arrow(402,116,440,116,c?'#00796e':'#a09aaf',c?5:2)
            +rect(447,39,173,152,c?'#c8f2e6':'#f6f5fb',10)+text(534,68,'Unmarked leaf',21,'#00796e')
            +leaf(533,117,leafA,'#00796e')+(c?text(534,169,'Predict jagged',22,'#00796e'):'')
            +text(320,246,['Supply the labeled examples.','Use them to change the learner’s weights.','Use adapted weights to label a new leaf.'][v-1],23);
        },
        readout: v => ['The leaf sorter gets one labeled practice leaf of each type.','A learned rule adjusts the leaf sorter after it checks the practice leaves.','Now the adjusted sorter guesses the label of a fresh leaf. It sees the answer only when we check the guess.'][v-1],
        note: "Invented two-way leaf episode. The miniImageNet evaluation uses five candidate classes per episode."
      }
    },
    {
      heading:"What does ordinary descent do with a support gradient?",
      text:"Suppose the classifier gives the jagged-edge clue a multiplier of 0.8. From one labeled leaf, the slope of its error near this setting is −0.6. That slope, called a **gradient**, says a slightly larger multiplier should reduce the error. Subtract the step size times the gradient. At step size 0.5, subtracting 0.5 × (−0.6) adds 0.3, so the new multiplier is 1.1. At step size zero it stays 0.8 and at step size one it reaches 1.4.",
      figure:{
        label:'Ordinary step size (%)',min:0,max:100,step:5,value:50,h:202,
        alt:'A dot moves from the starting weight along the direction that reduces support error.',
        draw(v,g){
          const x=146+3.3*v;
          return g.text(320,30,'Starting weight 0.8 · gradient −0.6',25)+g.line(146,98,476,98,'#a48fce',3)
            +g.circle(146,98,10,'#6746ce')+g.circle(x,98,13,'#00796e','#fff',2)
            +g.text(320,170,'New weight '+(.8+.006*v).toFixed(2),25,'#00796e');
        },
        readout(v){return 'The ordinary update adds '+(.006*v).toFixed(2)+' to the old weight.';},
        note:"Invented fixed-rate comparison. The real update rule is learned."
      }
    },
    {
      heading:"Why can a helpful gradient still lower the weight?",
      text:"Store the leaf sorter’s old multiplier in the memory of a program called a long short-term memory network, abbreviated **LSTM**. The retention gate scales the old weight and the input gate scales the negative gradient. At 75% retention, 0.8 × 0.75 = 0.6. At input gate 0.5 the gradient contributes +0.3. The new weight is 0.9. Lower retention to 50% and the old weight brings only 0.4, so the combined coefficient falls to 0.7 despite the positive correction.",
      figure:{
        label:'Old weight retained (%)',min:0,max:100,step:5,value:75,h:223,
        alt:'Two stacked components show the retained old weight and the constant gradient contribution.',
        draw(v,g){
          const old=.8*v/100,n=old+.3;
          return g.text(320,29,'Learner’s new weight',24)+g.rect(76,71,old*390,38,'#6746ce',6)
            +g.rect(76+old*390,71,117,38,'#00796e',6)+g.text(320,149,n.toFixed(2),29)
            +g.text(157,204,'Keep '+old.toFixed(2),23,'#6746ce')+g.text(479,204,'Gradient adds 0.30',23,'#00796e');
        },
        readout(v){return 'New learner weight: '+(.8*v/100+.3).toFixed(2)+'.';},
        note:"Invented loss gradient and gate values. The learned gates receive loss, gradient and recurrent information."
      },
      aside:{title:'How the LSTM stores the learner',formula:'θₜ = fₜ ⊙ θₜ₋₁ − iₜ ⊙ ∇Lₜ',body:"The previous cell state is the learner’s weight row. The forget gate f multiplies that row coordinatewise. The input gate i multiplies the negative gradient coordinatewise. With full retention and constant i the expression reduces to gradient descent.",ref:'Meta-learner LSTM'}
    },
    {
      heading:"How does a fresh leaf train the optimizer?",
      text:"Start a practice episode at the learned initial weights. Adapt with the support leaves, then grade an independent query leaf. Suppose the bright lamp in one support photo accidentally predicts “jagged.” A large update tied to that lamp might fit the support labels and fail on a jagged leaf in shade. The query loss can train both the rule and the initial weights to avoid such updates.\nIn a test episode the query’s correct label is unavailable to the optimizer. It only sees support labels.",
      figure:{
        label:'Episode stage',min:1,max:3,step:1,value:2,h:213,
        alt:'Follow an episode from labeled support to adaptation and a separate query loss.',
        draw(v,g){
          let svg=g.text(320,29,'One practice episode',24);
          ['Support photos','Update learner','Grade on queries'].forEach((s,i)=>{
            const x=15+208*i,c=i===v-1?'#00796e':'#6746ce';
            svg+=g.rect(x,66,194,68,i===v-1?'#c8f2e6':'#e6ddff',10)+g.text(x+97,107,s,22,c);
            if(i<2)svg+=g.flow(x+195,99,x+208,99);
          });
          return svg+g.text(320,190,v===3?'Query loss trains the shared rule':'Learner weights stay local to the episode',22);
        },
        readout(v){return ['Start with the learned initialization.','Use support losses and gradients to adapt.','Compare query predictions with their held-out labels.'][v-1];},
        note:"Toy training and evaluation episode roles. In a new task the classifier adapts and the shared update rule remains fixed."
      }
    },
    {
      heading:"What did one and five shots measure?",
      text:"In five-way miniImageNet tasks, Table 1 reports 43.44% one-shot accuracy and 60.60% five-shot accuracy for the meta-learner LSTM. Support sets contain five photos versus 25. The 17.16-point gain compares the full trained setups for these support sizes. It includes their adaptation schedules and how the update rule was trained.\nEach model is evaluated on held-out classes with separate queries. More test support photos can give a better learning signal, while this comparison does not isolate extra photos from the rest of the training configuration.",
      figure:{
        label:'Support-size setting',min:1,max:2,step:1,value:2,h:185,
        alt:'A measured accuracy bar switches between one-shot and five-shot miniImageNet evaluation.',
        draw(v,g){
          const n=v===1?43.44:60.60;
          return g.text(320,29,'Five-way miniImageNet',25)+g.rect(61,63,478,37,'#e6ddff',8)
            +g.rect(61,63,4.78*n,37,'#6746ce',8)+g.text(618,91,n.toFixed(2)+'%',24,'#6746ce',650,'end')
            +g.text(320,155,v===1?'One support photo per class':'Five support photos per class',23);
        },
        readout(v){return v===1?'One-shot accuracy: 43.44%.':'Five-shot accuracy: 60.60%.';},
        note:"Reported Table 1 test accuracy. Every episode supplies five candidate class labels."
      }
    }
  ],
  takeaway:"A learned update rule decides how much of a classifier’s old settings to keep and how far to move them. Labeled practice photos drive the changes, then fresh photos check whether they helped.",
  check:{question:"A new five-way episode has unfamiliar leaf classes. Does the test use its support labels to train the optimizer, or to change only the learner’s weights?",answer:"Make a fresh learner copy from the learned initialization and adapt it with gradients from the new support labels. The shared optimizer uses its existing gates to produce changes. The adapted learner predicts the query before seeing its label."}
};
