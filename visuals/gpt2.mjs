export default [
  {
    section:1,refs:[['1',2]],label:'Transfer task',min:1,max:4,step:1,value:1,h:239,
    alt:'View the trend with capacity for each of the four downstream tasks in Figure 1.',
    note:'Figure 1 has four different metrics. The path shapes are schematic; the reported largest-model results appear in the readout. The y-coordinate is not a shared metric scale.',
    readout:v=>['CoQA reading · 55 development F1','WMT-14 French→English · 11.5 BLEU','CNN/DailyMail · 21.40 average ROUGE F1','Natural Questions · 4.1% exact match'][v-1],
    draw:(v,g)=>{
      const {text,line,path,circle}=g;
      const [name,d,end]=[['CoQA reading','M91 155 Q236 124 342 103 T555 62',62],['French→English','M91 170 Q261 169 356 135 T555 67',67],['CNN/DailyMail','M91 156 Q244 105 360 100 T555 78',78],['Natural Questions','M91 170 Q235 163 358 129 T555 96',96]][v-1];
      return text(320,31,name,26)+line(78,181,572,181)+line(78,181,78,52)+path(d,'#6141c8',4)+circle(555,end,8,'#fff','#6141c8',3)+text(320,219,'Larger models →  ·  schematic trend',22,'#61667a');
    }
  },
  {
    section:1,refs:[],label:'Model capacity',min:1,max:4,step:1,value:4,h:224,
    alt:'Choose one GPT-2 size and inspect performance on two differently scored benchmarks.',
    note:'These are exact language model evaluation results from Table 3. Accuracy rises while perplexity falls, so metrics are shown on separate scales.',
    readout:v=>['117M parameters','345M parameters','762M parameters','1542M parameters'][v-1],
    draw:(v,g)=>{
      const {text,rect}=g;const [a,p]=[[45.99,29.41],[55.48,22.76],[60.12,19.93],[63.24,18.34]][v-1];
      let svg='';for(const [i,[title,value,w,ink]] of [['LAMBADA · accuracy',a,a/100,'#6141c8'],['WikiText-2 · perplexity',p,p/40,'#235cb4']].entries()){
        const y=20+i*87;svg+=text(28,y+24,title,24,ink,650,'start')+text(613,y+24,`${value.toFixed(2)}${i?'':'%'}`,24,ink,700,'end')+rect(28,y+38,584,24,'#f0edf7',7)+rect(28,y+38,584*w,24,ink,7);
      }return svg+text(320,214,'Higher accuracy · lower perplexity',22,'#61667a');
    }
  },
  {
    section:2,refs:[],label:'Text preparation stage',min:1,max:3,step:1,value:1,h:217,
    alt:'The raw link collection shrinks to cleaned documents, then supplies a learned token vocabulary and training examples.',
    note:'Counts are reported in Section 2.1. The drawing is a process diagram, not a proportional retention estimate.',
    readout:v=>['Reddit outbound links · about 45M','WebText · slightly over 8M documents','Byte-level vocabulary · 50,257 units'][v-1],
    draw:(v,g)=>{
      const {text,tag,flow}=g;let svg=text(320,30,'From link collection to training text',26);
      const labels=[['45M links','Reddit filter'],['8M+ documents','Cleaned WebText'],['50,257 units','Learned vocabulary']];
      for(const [i,[a,b]] of labels.entries()){const x=111+210*i;svg+=tag(x,107,a,i===v-1?'#e6ddff':'#f0edf7',i===v-1?'#6141c8':'#61667a',178,50,22)+text(x,174,b,20,'#61667a');if(i<2)svg+=flow(x+94,107,x+111,107,i===v-1?'#6141c8':'#61667a');}
      return svg;
    }
  },
  {
    section:3,refs:[['2',5],['3',6]],label:'Missing-text evaluation',min:1,max:3,step:1,value:1,h:233,
    alt:'Switch between children’s-book candidate accuracy and the Winograd pronoun resolution comparison.',
    note:'Figure 2 and Table 3 give common-noun and named-entity validation accuracy at each size. Figure 3 compares full with partial Winograd scoring; its panel here explains the scoring and shows the reported 70.70% result.',
    readout:v=>['Common nouns · 93.30% at 1542M','Named entities · 89.05% at 1542M','Winograd · 70.70% for the reported best setting'][v-1],
    draw:(v,g)=>{
      const {text,line,path,circle,tag}=g;
      if(v===3)return text(320,31,'Winograd · compare pronoun resolutions',25)+tag(320,82,'Replace the pronoun with each candidate','#dceaff','#235cb4',552,45,22)+tag(320,146,'Score the resulting text or its suffix','#e6ddff','#6141c8',490,44,22)+text(320,211,'70.70% benchmark accuracy',26,'#00796e');
      const ns=v===1?[87.65,92.35,93.45,93.30]:[83.4,87.1,88,89.05];const x=i=>96+143*i,y=n=>168-(n-80)*6.7;
      let svg=text(320,29,v===1?'Children’s Book Test · common nouns':'Children’s Book Test · named entities',24)+line(67,168,560,168)+line(67,168,67,67)+text(55,175,'80',20)+text(55,75,'95',20)+path(ns.map((n,i)=>`${i?'L':'M'}${x(i)} ${y(n)}`).join(' '),'#6141c8',4);
      for(const [i,n] of ns.entries())svg+=circle(x(i),y(n),7,'#fff','#6141c8',3)+text(x(i),y(n)-16,n.toFixed(2),22,'#6141c8')+text(x(i),207,['117M','345M','762M','1542M'][i],21);
      return svg;
    }
  },
  {
    section:4,refs:[['4',9]],label:'Training view',min:1,max:3,step:1,value:2,h:220,
    alt:'A schematic pair of training and held-out loss curves shows both improving with model capacity.',
    note:'Qualitative redraw of Figure 4. Both splits improve with model capacity. The y-axis carries no digitized values.',
    readout:v=>['Smaller model · higher loss on both sets','Intermediate capacity · both losses lower','Largest model · lowest loss in the comparison'][v-1],
    draw:(v,g)=>{
      const {text,line,path,circle}=g;const x=[115,320,525],a=[98,130,167],b=[72,106,145];
      let svg=text(320,32,'Loss on WebText',26)+line(73,181,566,181)+line(73,181,73,55)+line(x[v-1],55,x[v-1],181,'#ded9ef',2);
      for(const [ys,ink] of [[a,'#235cb4'],[b,'#6141c8']])svg+=path(x.map((n,i)=>`${i?'L':'M'}${n} ${ys[i]}`).join(' '),ink,4)+circle(x[v-1],ys[v-1],8,'#fff',ink,3);
      return svg+text(130,210,'Train',22,'#235cb4')+text(320,210,'Larger model →',22)+text(522,210,'Held out',22,'#6141c8');
    }
  },
  {
    section:5,refs:[['5',13]],label:'Overlap point',min:1,max:3,step:1,value:2,h:222,
    alt:'Cumulative-overlap curves distinguish generated strings from held-out WebText continuations.',
    note:'Figure 5, schematic curves. The paper reports over 30% of model samples with zero overlap and a 2.6% median overlap in real completions.',
    readout:v=>['Zero overlap · more than 30% of model samples','Low overlap · most model samples are below 1%','2.6% overlap · median real completion'][v-1],
    draw:(v,g)=>{
      const {text,line,path,circle}=g;const x=[86,249,509];const a=[145,92,65],b=[173,153,112];
      let svg=text(320,30,'Share at or below each overlap amount',24)+line(86,178,576,178)+line(86,178,86,52)+line(x[v-1],49,x[v-1],178,'#ded9ef',2);
      svg+=path('M86 145 Q125 106 249 92 T573 61','#6141c8',4)+path('M86 173 Q166 170 249 153 T573 102','#235cb4',4);
      svg+=circle(x[v-1],a[v-1],7,'#fff','#6141c8',3)+circle(x[v-1],b[v-1],7,'#fff','#235cb4',3);
      return svg+text(146,209,'Generated',22,'#6141c8')+text(470,209,'Held-out text',22,'#235cb4');
    }
  },
  {
    section:3,
    refs:[],
    label:"Query position in the training sentence",
    min:1,
    max:4,
    step:1,
    value:2,
    h:310,
    alt:"A causal attention matrix highlights the selected query row, with visible words before or at the query and masked words beyond it.",
    note:"Toy causal attention. The target to the right is available to the loss. Once it becomes part of a later prefix, it can support that later prediction.",
    draw(v,g){
    const {text,rect,tag}=g;
    const words=['The','library','opens','at','noon'];
    let svg=text(335,27,'Which inputs can each query use?',24);
    for(let j=0;j<5;j++)svg+=text(175+j*87,67,words[j],20,'#292540');
    for(let i=0;i<4;i++){
      const y=80+45*i;
      svg+=text(19,y+24,words[i],21,i===v-1?'#6141c8':'#292540',650,'start');
      for(let j=0;j<5;j++){
        const allowed=j<=i,x=141+j*87;
        svg+=rect(x,y,68,34,i===v-1?(allowed?'#6141c8':'#efdfe7'):(allowed?'#e3dcfa':'#f5f3f8'),6);
        if(!allowed)svg+=text(x+34,y+23,'×',20,'#9b4272');
      }
    }
    return svg+tag(320,270,'Score the next token: “'+words[v]+'”','#d8f2e8','#00796e',454,48,24);
  },
    readout(v){
    const words=['The','library','opens','at','noon'];
    return 'The query at “'+words[v-1]+'” can use '+words.slice(0,v).join(' ')+' to estimate “'+words[v]+'”. The answer token is masked from that row.';
  }
  }
];
