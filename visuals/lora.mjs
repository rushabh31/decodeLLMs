export default [
  {
    section: 1, refs: [['1',1]], label: 'Training state', min: 1, max: 3, step: 1, value: 1, h: 265,
    alt: 'The frozen branch remains fixed, and the low-rank branch begins at zero before its learned correction joins the output.',
    note: 'Original interpretation of Figure 1. Matrix A first compresses the input; B expands it. Corrections are toy values.',
    readout: v => ['Initialization · B contributes zero','First update · B can change even while A has zero gradient','Later training · both factors can adapt'][v-1],
    draw: (v,g) => {
      const {tag,text,flow,line}=g;
      const b=['[0, 0]','[0.2, −0.2]','[0.5, −0.5]'][v-1];
      let svg=tag(81,117,'Input [2, 1]','#efedf5','#202238',144,49,23)+line(156,117,190,117)+line(190,57,190,190);
      svg+=flow(190,58,243,58,'#285db5')+tag(358,58,'Frozen path [2, 1]','#dceaff','#285db5',213,48,23)+flow(466,58,528,112,'#285db5');
      svg+=flow(190,190,233,190)+tag(289,190,v===3?'A adapts':'A fixed',v===3?'#e6ddff':'#efedf5',v===3?'#6746ce':'#686982',106,48,21)+flow(347,190,370,190)+tag(442,190,`B ${b}`,v===1?'#efedf5':'#e6ddff',v===1?'#686982':'#6746ce',146,48,21)+flow(520,185,548,143,v===1?'#9a94ac':'#6746ce',1+v);
      return svg+tag(577,124,'Add','#c8f2e6','#00796e',76,50,24)+text(320,251,'Base output + learned correction',24);
    }
  },
  {
    section: 2, refs: [], label: 'Where to spend the same budget', min: 1, max: 4, step: 1, value: 2, h: 232,
    alt: 'Choose attention projections and see rank per projection and held-budget validation accuracy.',
    note: 'Table 5 uses about 18 million trainable entries in each condition. The query and key determine attention weights, while values supply content and output reshapes the result.',
    readout: v => ['Query only · WikiSQL 70.4 · MNLI 91.0','Value only · WikiSQL 73.0 · MNLI 91.0','Query and value · WikiSQL 73.7 · MNLI 91.3','All four · WikiSQL 73.7 · MNLI 91.7'][v-1],
    draw: (v,g) => {
      const {text,rect,tag}=g;
      const rank=v<=2?8:v===3?4:2;
      let svg=text(320,34,'Same budget · different placement',25);
      for(const [i,label] of ['Query','Key','Value','Output'].entries()){
        const x=95+i*150,active=v===4||v===1&&i===0||v===2&&i===2||v===3&&(i===0||i===2);
        svg+=tag(x,98,label,active?'#e6ddff':'#efedf5',active?'#6746ce':'#686982',124,44,23);
        for(let j=0;j<(active?rank:0);j++)svg+=rect(x-45+(j%4)*24,138+Math.floor(j/4)*26,18,18,'#6746ce',4);
        if(!active)svg+=text(x,161,'Frozen',20,'#686982');
      }
      return svg+text(320,222,`${rank} directions per adapted projection`,23);
    }
  },
  {
    section: 3, refs: [['5',17]], label: 'Batch and input length', min: 1, max: 3, step: 1, value: 1, h: 239,
    alt: 'Choose among three tested usage settings to compare latency of the two inserted adapters against the no-adapter baseline.',
    note: 'Figure 5 sweeps settings for both adapters. Bars use the exact relative slowdowns of three representative Table 1 configurations, with differing adapter sizes.',
    readout: v => ['Batch 1 · 128 tokens','Batch 16 · 256 tokens','Batch 32 · 512 tokens'][v-1],
    draw: (v,g) => {
      const {text,rect}=g;
      const [title,h,l]=[['Batch 1 · 128 tokens',30.3,20.7],['Batch 16 · 256 tokens',8.4,5.0],['Batch 32 · 512 tokens',3.0,2.2]][v-1];
      let svg=text(320,34,title,25);
      for(const [i,[name,n,ink]] of [['Adapter H',h,'#6746ce'],['Adapter L',l,'#285db5']].entries()){
        const y=66+i*62;svg+=text(25,y+23,name,23,ink,650,'start')+rect(169,y,367,29,'#efedf5',7)+rect(169,y,367*n/35,29,ink,7)+text(603,y+23,`+${n.toFixed(1)}%`,23,ink,700,'end');
      }
      return svg+text(320,225,'Relative to merged LoRA or full fine-tuning',22,'#686982');
    }
  },
  {
    section: 4, refs: [['2',8]], label: 'Validation task', min: 1, max: 2, step: 1, value: 1, h: 252,
    alt: 'Selected LoRA, prefix and full fine-tuning points plotted against trainable parameter count for two validation tasks.',
    note: 'Figure 2 compares different adaptation families as trainable parameter count varies. This dot plot uses exact representative points from Table 4. Horizontal position uses a logarithmic scale.',
    readout: v => v===1?'WikiSQL · 37.7M LoRA reaches 74.0%':'MultiNLI-m · 4.7M LoRA reaches 91.7%',
    draw: (v,g) => {
      const {text,circle,line}=g;
      const [title,min,max,scores]=v===1?['WikiSQL validation',68,76,[73.4,74,70.1,73.8]]:['MultiNLI-m validation',88,93,[91.7,91.6,89.5,89.5]];
      const x=m=>87+75*Math.log10(m), y=n=>174-125*(n-min)/(max-min);
      let svg=text(320,29,title,25)+line(87,174,490,174)+line(87,48,87,174);
      for(const m of [1,10,100,1000,10000,100000]) svg+=line(x(m),173,x(m),182)+text(x(m),206,m>=1000?`${m/1000}B`:`${m}M`,19);
      for(const [i,[m,ink]] of [[4.7,'#6746ce'],[37.7,'#6746ce'],[20.2,'#00796e'],[175255.8,'#285db5']].entries())svg+=circle(x(m),y(scores[i]),8,ink);
      return svg+text(65,56,`${max}%`,19)+text(65,180,`${min}%`,19)+text(554,68,'LoRA',22,'#6746ce')+text(554,111,'Prefix',22,'#00796e')+text(554,154,'Full FT',22,'#285db5')+text(320,240,'Trainable parameters · log scale',22,'#686982');
    }
  },
  {
    section: 5, refs: [['3',11],['4',12],['6',25],['7',26],['8',26]], label: 'Subspace comparison', min: 1, max: 5, step: 1, value: 1, h: 263,
    alt: 'Switch among rank comparisons, comparisons across random seeds or layers, and projection onto frozen weight directions.',
    note: 'Schematic study guide to Figures 3, 4, 6, 7 and 8. Tiles convey the qualitative concentration of overlap; colors do not represent digitized measurements.',
    readout: v => ['Fig. 3 · different ranks share leading directions','Fig. 4 · seed-to-seed agreement exceeds the random baseline','Fig. 6 · compare rank overlap across layers','Fig. 7 · compare independent runs across layers','Fig. 8 · the update emphasizes directions weak in the base'][v-1],
    draw: (v,g) => {
      const {text,rect}=g;
      const [title,left,right]=[['Two ranks · layer 48','Query','Value'],['Two training seeds','Same model','Random baseline'],['Two ranks · across layers','First layer','Last layer'],['Two seeds · across layers','Earlier layer','Later layer'],['Update versus base','Lower rank','Higher rank']][v-1];
      const shades=['#f3edf9','#e4d7fa','#c8b0f6','#9e77e6','#6746ce'];
      let svg=text(320,31,title,25);
      for(let p=0;p<2;p++){
        const x=p?384:91;
        for(let row=0;row<6;row++)for(let col=0;col<7;col++){
          const low=v===2&&p===1;
          const intensity=low?(row+col)%7===0?1:0:v===5?Math.max(0,Math.min(4, row-(p?1:2)-Math.floor(col/3))):Math.max(0,4-Math.floor((row+col+(p?1:0))/(v===3?3:2)));
          svg+=rect(x+col*23,54+row*23,20,20,shades[intensity],2);
        }
        svg+=text(x+79,217,p?right:left,22);
      }
      return svg+text(320,252,'Darker tiles mark more overlap',21,'#686982');
    }
  },
  {
    section:5,
    refs:[],
    label:"Available correction directions",
    min:1,
    max:2,
    step:1,
    value:1,
    h:266,
    alt:"At rank one the purple diagonal cannot reach the desired upper-right vector. A second direction provides the missing correction.",
    note:"Toy two-dimensional output. The first basis direction is fixed to (1, −1) for the exercise. Actual LoRA training learns the directions as well as the combine weights.",
    draw(v,g){
    const {text,line,flow,circle}=g;
    let svg=text(320,28,'Can the update reach (+0.5, +0.5)?',24)+
      line(85,145,429,145,'#bcb5d0',2)+line(253,55,253,237,'#bcb5d0',2)+
      line(160,57,346,233,'#6141c8',4)+
      circle(315,85,9,'#fff','#00796e',3)+text(421,87,'Target',23,'#00796e')+
      text(444,224,'First direction',22,'#6141c8');
    if(v===2)svg+=line(161,233,345,57,'#b3e4d5',5)+flow(253,145,312,88,'#00796e',6);
    else svg+=line(253,145,315,85,'#ab9dbf',2)+circle(253,145,10,'#6141c8');
    return svg+text(320,258,v===1?'Closest reachable update: (0, 0)':'Closest reachable update: (+0.5, +0.5)',23,'#292540');
  },
    readout(v){
    return v===1?'One fixed direction makes the two output entries change with opposite signs. The same-sign target is perpendicular, so the closest correction is zero.':
      'Adding a same-sign direction makes both entries increase together. A coefficient of 0.5 on (1, 1) reaches the target.';
  }
  }
];
