export default [
  {
    section: 1, refs: [], label: 'Encoding step', min: 1, max: 3, step: 1, value: 1, h: 235,
    alt: 'Trace the spelling of play through character features and then the forward and backward recurrent states.',
    note: "Sections 3.1 and 3.4 redrawn. Follow the spelling row through two levels of left and right context.",
    readout: v => ['Spelling · one context-free feature vector','First recurrent layer · left and right context','Second recurrent layer · reads the first layer'][v-1],
    draw: (v,g) => {
      const {rect,text,tag,flow}=g;
      let svg='';
      for(const [i,[x,y,title,description]] of [[19,85,'p  l  a  y','Character filters'],[229,147,'Forward + backward','First layer'],[444,209,'Forward + backward','Second layer']].entries()){
        const active=i===v-1;
        svg+=rect(x-7,y-58,i===0?182:200,69,active?'#e6ddff':'#efedf5',10)+text(x+(i===0?84:93),y-32,title,i===0?23:19,active?'#6746ce':'#686982')+text(x+(i===0?84:93),y-5,description,21,active?'#6746ce':'#686982');
      }
      return svg+flow(198,79,222,111)+flow(423,144,440,172);
    }
  },
  {
    section: 2, refs: [['2',8]], label: 'Insertion point', min: 1, max: 3, step: 1, value: 1, h: 226,
    alt: 'Switch between ELMo insertion at the input and output for question answering, and input for role labeling.',
    note: 'Figure 2 shows the learned layer preferences. These proportional bars are schematic, with Table 3 scores in the readout. The model can learn different weights for each insertion point.',
    readout: v => ['SQuAD · input only 85.1 F1','SQuAD · input and output 85.6 F1','Role labeling · input only 84.7 F1'][v-1],
    draw: (v,g) => {
      const {text,rect,circle}=g;
      const [title,weights]=[['SQuAD · input mix',[9,78,13]],['SQuAD · output mix',[34,38,28]],['Role labeling · input mix',[20,53,27]]][v-1];
      const inks=['#285db5','#00796e','#6746ce'];
      let svg=text(320,37,title,26), x=50;
      for(let i=0;i<3;i++){const w=5.4*weights[i];svg+=rect(x,73,w-3,52,inks[i],8);x+=w;}
      for(const [i,[cx,name]] of [[60,'Spelling'],[220,'First layer'],[420,'Second layer']].entries()) svg+=circle(cx,172,7,inks[i])+text(cx+14,179,name,22,inks[i],600,'start');
      return svg+text(320,219,'Wider bars give features more weight',22,'#686982');
    }
  },
  {
    section: 3, refs: [], label: 'Probe', min: 1, max: 2, step: 1, value: 1, h: 215,
    alt: 'A selector compares first and second recurrent layers on word senses and parts of speech.',
    note: "Reported Tables 5 and 6 scores. The upper layer leads on the word-sense probe and the lower on part of speech. Each panel uses its own metric.",
    readout: v => v===1?'Word sense F1: second layer leads by 1.6':'Part of speech: first layer leads by 0.5 points',
    draw: (v,g) => {
      const {text,rect}=g;
      const [name,a,b]=v===1?['Word sense · F1',67.4,69]:['Part of speech · accuracy',97.3,96.8];
      let svg=text(320,32,name,25);
      for(const [i,[label,n,ink]] of [['First layer',a,'#00796e'],['Second layer',b,'#6746ce']].entries()){
        const y=69+i*58;svg+=text(21,y+21,label,23,ink,650,'start')+rect(171,y,354,27,'#efedf5',6)+rect(171,y,n*3.54,27,ink,6)+text(584,y+22,n.toFixed(1),24,ink);
      }
      return svg;
    }
  },
  {
    section: 4, refs: [['1',8]], label: 'Training set share', min: 1, max: 4, step: 1, value: 2, h: 257,
    alt: 'A schematic mark moves through log-spaced labeled data shares, where ELMo helps most with limited labels.',
    note: "Schematic Figure 1 trajectories. Compare the supervised labeler with ELMo at 1% of the labels with the baseline at 10%, after language-model pretraining.",
    readout: v => ['0.1% of training data','1% · ELMo approaches the baseline at 10%','10% · baseline catches up to that ELMo score','100% · smaller gap at full data'][v-1],
    draw: (v,g) => {
      const {text,line,path,circle}=g;
      const x=[99,240,381,522], base=[171,142,99,59], elmo=[134,99,70,47];
      let svg=text(22,24,'Role labeling F1',23,'#202238',650,'start')+line(72,181,564,181)+line(72,181,72,37)+line(x[v-1],38,x[v-1],181,'#e0daee',2);
      for(const [ys,ink] of [[base,'#285db5'],[elmo,'#6746ce']]) svg+=path(x.map((n,i)=>`${i?'L':'M'}${n} ${ys[i]}`).join(' '),ink,3.5)+circle(x[v-1],ys[v-1],7,'#fff',ink,3);
      for(const [i,s] of ['0.1%','1%','10%','100%'].entries())svg+=text(x[i],208,s,21);
      return svg+text(192,238,'With ELMo',21,'#6746ce')+text(445,238,'Baseline',21,'#285db5');
    }
  },
  {
    section: 5, refs: [], label: 'Downstream task', min: 1, max: 6, step: 1, value: 1, h: 198,
    alt: 'Selecting a downstream task shows the original baseline and its test score with ELMo.',
    note: "Exact Table 1 results. The dots compare systems within the selected task because each task’s score has its own meaning.",
    readout: v => ['SQuAD · F1','SNLI · accuracy','Role labeling · F1','Coreference · average F1','Named entities · F1','Sentiment · accuracy'][v-1],
    draw: (v,g) => {
      const {text,line,rect,circle}=g;
      const [a,b]=[[81.1,85.8],[88,88.7],[81.4,84.6],[67.2,70.4],[90.15,92.22],[51.4,54.7]][v-1];
      let svg='';
      for(const [i,[title,n,ink]] of [['Baseline',a,'#285db5'],['With ELMo',b,'#6746ce']].entries()){
        const y=49+i*72;svg+=text(25,y+2,title,23,ink,650,'start')+line(190,y,535,y,'#e0daee',5)+circle(190+3.45*n,y,11,ink)+text(606,y+7,String(n),24,ink,700,'end');
      }
      return svg+text(320,185,`Gain ${(b-a).toFixed(2).replace(/0+$/,'').replace(/\.$/,'')} points`,23,'#00796e');
    }
  },
  {
    section:2,
    refs:[],
    label:"Whole-feature scale γ (tenths)",
    min:5,
    max:15,
    step:1,
    value:5,
    h:233,
    alt:"Three colored weighted layer contributions join in one ELMo coordinate. The slider expands or contracts all three together.",
    note:"Toy feature after the layers are already mixed. Turn γ up to amplify the combined row without redistributing the shares among layers.",
    draw(v,g){
    const {text,rect,flow}=g;
    const pieces=[[.10,'#2458ac'],[.21,'#6141c8'],[.45,'#00796e']];
    let svg=text(320,28,'Same layer proportions, different strength',23)+text(29,74,'Mixture',22,'#292540',650,'start')+
      text(29,163,'Delivered',22,'#292540',650,'start')+flow(525,87,525,133,'#b52e62');
    for(const [row,scale] of [1,v/10].entries()){
      const y=84+row*89;
      let x=30;
      svg+=rect(x,y,510,21,'#f4f0f9',5);
      for(const [number,ink] of pieces){
        const width=425*number*scale;
        svg+=rect(x,y,width,21,ink,4); x+=width;
      }
      svg+=text(608,y+19,(.76*scale).toFixed(2),22,'#292540',700,'end');
    }
    return svg+text(320,224,'Blue: spelling   ·   Violet: lower   ·   Teal: upper',21);
  },
    readout(v){return '0.10 + 0.21 + 0.45 gives 0.76. Multiplying the entire sum by '+(v/10).toFixed(1)+' gives '+(.076*v).toFixed(2)+' for this coordinate.';}
  }
];
