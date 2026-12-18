export default {
  id:'meta-lstm',title:'Optimization as a Model for Few-Shot Learning',authors:'Sachin Ravi and Hugo Larochelle',
  source:'https://arquivo.pt/noFrame/replay/20251224102050id_/https://openreview.net/pdf?id=rJY0-Kcll',year:2017,
  intro:'You have one jagged leaf and one smooth leaf with labels, plus an unmarked photo. Can an optimizer learn how much those two examples should change a classifier?',
  sections:[
    {
      heading:'Give the classifier just a few labeled leaves',
      text:'A **learner** is the classifier that will label the unmarked leaf. An **optimizer** adjusts its weights. In this toy two-class task, one labeled example of each leaf type becomes the support set. A separate photo is the query. Instead of adapting the learner with a fixed recipe, Ravi and Larochelle train another network to decide how to update its weights.\nMove through the three panels in order. First the learner gets the answer “jagged” or “smooth” for each support photo. Next the optimizer uses those known answers to adjust the classification rule. Only then does a separate photo move through the adapted learner. A **few-shot episode** is this small task, with a handful of labeled examples and a query whose label is withheld during adaptation.',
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
        readout: v => ['The support set gives the classifier one labeled example of each leaf type.','The trained optimizer uses support feedback to adapt the classifier.','The adapted classifier predicts the query label. No query answer enters adaptation.'][v-1],
        note: 'Invented two-class episode. The paper evaluates five candidate classes per episode in miniImageNet.'
      }
    },
    {
      heading:'Use the support mistakes to update a weight',
      text:'Suppose the learner has one weight for the evidence from a jagged edge. Its starting weight is 0.8. An incorrect prediction on a labeled support photo produces a gradient of −0.6 for this weight. A gradient is the direction and rate of change of the error as a weight moves. An ordinary step of size 0.5 would subtract 0.5 × (−0.6), increasing the weight to 1.1.\nA weight tells the classifier how much to emphasize one piece of evidence. The negative gradient means raising the weight slightly should lower the loss on the given support example. The update subtracts that negative number times the step size, which turns the change into an addition. At a zero step the new weight stays 0.8. At full step size, subtracting the whole −0.6 makes the new weight 1.4.',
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
        note:'Toy comparison using ordinary gradient descent to show where the learned update enters.'
      }
    },
    {
      heading:'Learn how much to keep and how far to move',
      text:'The authors put the learner’s weight into the memory of an adapted long short-term memory network, or **LSTM**. One learned gate scales how much of the old weight survives. Another scales the new gradient. If the first gate keeps 75% of the old 0.8, it keeps 0.6. If the second gate is 0.5, subtracting half the gradient adds 0.3. The new weight is 0.9. Vary the retention to see when it is larger or smaller than the old weight.\nUse the two bars to separate the operations. At 50% retention, the purple part is 0.8 × .5 = .4. The green part still adds .3, giving .7 overall. This can make the total smaller than the old weight even when the gradient contribution is positive. A gate is a learned multiplier that controls how much a quantity passes through, so the two gates can favor preservation and learning to different degrees.',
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
        note:'Invented gates and gradients. In the meta-learner, the gates respond to the task’s loss, gradient and recurrent state.'
      },
      aside:{title:'How the LSTM stores the learner',formula:'θₜ = fₜ ⊙ θₜ₋₁ − iₜ ⊙ ∇Lₜ',body:'The forget gate f scales the previous weights and the input gate i scales the gradient. The multiplication is coordinate by coordinate. The learner reads the next weights back from the cell state. When retention is one and the input gate is a fixed step size, this reduces to a gradient-descent update.',ref:'Meta-learner LSTM'}
    },
    {
      heading:'Grade the rule on a different photograph',
      text:'During training, the optimizer starts each practice episode with a learned set of classifier weights. It adapts using the support examples. Then it makes predictions on separate query images of the same classes. The outer loss on those fresh images trains both the update rule and the starting weights. A rule that simply drives the support error down can still do poorly when the same species is photographed in different light.\nImagine a practice episode with a support leaf under an unusually bright lamp. A rule that learns only the lamp color could classify that support photo correctly but struggle on a jagged query leaf in shadow. Using a held-out query result gives the meta-learner a way to favor steps that transfer within the task. During testing the answer to that query is hidden from the optimizer, so it cannot repair the model by reading the correct label.',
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
        note:'Original episode schematic. At evaluation only the learner adapts on the new support photos, while the update rule is frozen.'
      }
    },
    {
      heading:'Compare one label and five labels per class',
      text:'On five-way miniImageNet tasks, the meta-learner LSTM achieved 43.44% accuracy with one example per class and 60.60% with five. In each episode the unmarked query must be assigned to one of five supplied classes. The change reflects how the method was evaluated at these two support sizes. It does not mean that any five labeled pictures would guarantee a correct prediction.\nA five-way task has five candidate labels. One-shot means one supplied example per label, totaling five support photos. Five-shot provides 25. The difference between 60.60% and 43.44% is 17.16 percentage points under the reported setup, averaged over tasks. The stronger result tells us how the five-shot condition did under its training and update settings. It does not isolate how many extra photos alone were responsible for the gain.',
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
        note:'Reported optimizer-based learner accuracy from Table 1. Five test classes are sampled per episode.'
      }
    }
  ],
  takeaway:'The meta-learner learns which parts of the classifier to preserve and how much to change from a few labeled examples.',
  check:{question:'A new five-way episode gives you unfamiliar leaf categories with labeled examples. Do you train the optimizer again on these photos, or use it to adapt the classifier?',answer:'Use the trained optimizer to adapt a fresh classifier from the learned starting weights. The new support examples change that episode’s classifier weights while the shared optimizer remains fixed.\nInitialize the learner freshly, compute loss from each supplied support label, and let the trained recurrent rule produce the weight changes. Use those adapted weights to predict the query without using its answer. Updating the shared optimizer on these examples would turn this into another meta-training procedure and change what evidence is available during testing.'}
};
