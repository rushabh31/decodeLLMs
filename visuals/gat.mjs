export default [
  {
    section:1,refs:[['1',4]],
    label:'Attention operation',min:1,max:3,step:1,value:1,h:232,
    alt:'A pair of projected feature lists produces a score, then the graph combines permissible neighbors for more than one attention head.',
    note:'Schematic adaptation of both panels of Figure 1. Each head has a learned feature transform and pair scorer.',
    draw:(v,g)=>{
      const {text,rect,line,flow,circle}=g;
      if(v===1){
        let art='';
        for(const [i,n] of ['Receiver','Sender'].entries()){
          const y=38+71*i; art+=rect(18,y,175,50,i?'#c8f2e6':'#dceaff',8)+text(105,y+31,n,23,'#202238',700)
            +line(193,y+25,254,103,'#6746ce',3);
        }
        return art+rect(252,80,160,49,'#e6ddff',8)+text(332,112,'Pair scorer',23,'#4935a0',700)+flow(422,104,479,104)
          +rect(489,80,137,49,'#c8f2e6',8)+text(557,112,'Raw score',22,'#00796e',700)
          +text(320,206,'Same learned scoring rule for every allowed pair',22,'#202238',700);
      }
      const colors=['#285db5','#00796e','#b52e62'];
      let art='';
      for(const [i,[x,y]] of [[80,44],[80,104],[80,164]].entries()){
        art+=circle(x,y,17,'#e6ddff','#6746ce',2)+text(x,y+6,['N','W','C'][i],18,'#4935a0',700);
        for(let j=0;j<(v===2?1:3);j++){
          art+=line(x+18,y,310,101+(j-1)*21,colors[j],i===j?5:2);
        }
      }
      for(let j=0;j<(v===2?1:3);j++)art+=rect(312,90+(j-1)*21,109,19,'#f0e9ff',5,colors[j],2);
      const out=v===2?80:101;
      return art+flow(430,out,485,out)+rect(493,out-29,126,59,'#c8f2e6',8)+text(555,out+8,'Features',23,'#00796e',700)
        +text(320,206,v===2?'One head mixes allowed inputs':'Several heads produce feature lists',23,'#202238',700);
    },
    readout:v=>['Combine projected features and score the pair.','Normalize the candidate scores and then sum messages for one head.','A hidden layer concatenates the independently mixed head outputs.'][v-1]
  },
  {
    section:2,refs:[],
    label:'Equally scored neighbors',min:2,max:5,step:1,value:3,h:224,
    alt:'Increasing the number of equally scored senders divides the unit attention budget among more nodes.',
    note:'Fictional equal-score case of Equation 2. Attention is normalized separately for each receiver.',
    draw:(v,g)=>{
      const {text,circle,line,rect}=g;
      let art=text(320,29,'All senders have raw score 1',25,'#202238',700);
      for(let i=0;i<v;i++){
        const x=320+((i+.5)-v/2)*112;
        art+=line(x,87,320,160,'#6746ce',10/v+1)+circle(x,76,25,'#e6ddff','#6746ce',2)
           +text(x,84,'1/'+v,22,'#4935a0',700);
      }
      return art+rect(259,160,122,43,'#c8f2e6',8)+text(320,187,'Receiver',22,'#00796e',700);
    },
    readout:v=>v+' tied senders take '+(100/v).toFixed(1)+'% each. The total attention share stays at 100%.'
  },
  {
    section:3,refs:[],
    label:'Final prediction rule',min:1,max:2,step:1,value:1,h:227,
    alt:'Hold three output scores fixed and compare mutually exclusive softmax probabilities with independent sigmoid outputs.',
    note:'Toy logits. The paper uses a single topic per citation node and allows multiple function labels for a protein.',
    draw:(v,g)=>{
      const {text,rect}=g;
      const logits=[2,1,0],den=logits.reduce((a,n)=>a+Math.exp(n),0);
      let art=text(320,30,v===1?'One topic · softmax':'Separate labels · sigmoids',25,'#4935a0',700);
      for(const [i,n] of logits.entries()){
        const y=50+i*52,r=v===1?Math.exp(n)/den:1/(1+Math.exp(-n));
        art+=text(122,y+26,'Score '+n,22,'#202238',650,'end')+rect(143,y,390,35,'#e6ddff',7)
          +rect(143,y,390*r,35,'#6746ce',7)+text(624,y+25,(100*r).toFixed(1)+'%',22,'#4935a0',700,'end');
      }
      return art+text(320,218,v===1?'All topic shares sum to 100%':'Labels do not share one budget',22,'#202238',700);
    },
    readout:v=>v===1?'A gain in one topic’s share leaves less for the other topics.':'Raising one label score does not reduce the other labels’ scores.'
  },
  {
    section:4,refs:[],
    label:'Benchmark comparison',min:1,max:4,step:1,value:4,h:226,
    alt:'Read the numerical comparison between earlier methods, an equal-attention model and GAT across the four benchmarks.',
    note:'Published values from Tables 2–3. The reference changes between citation tasks and the protein experiment. Compare within one benchmark.',
    draw:(v,g)=>{
      const {text,rect}=g;
      const [name,metric,first,a,b]=[['Cora','Accuracy','Published GCN',81.5,83],['Citeseer','Accuracy','Published GCN',70.3,72.5],['Pubmed','Accuracy','Published GCN',79,79],['Protein graphs','Micro-F1 × 100','Equal shares',93.4,97.3]][v-1];
      let art=text(320,30,name+' · '+metric,24,'#202238',700);
      for(const [i,[n,p]] of [[first,a],['Learned attention',b]].entries()){
        const y=62+i*58,ink=i?'#6746ce':'#285db5';
        art+=text(221,y+27,n,21,'#202238',650,'end')+rect(236,y,309,34,'#eee9fb',7)+rect(236,y,3.09*p,34,ink,7)+text(622,y+26,p.toFixed(1),22,ink,700,'end');
      }
      return art+text(236,203,'0',19,'#686982')+text(548,203,'100',19,'#686982');
    },
    readout:v=>['Cora: 1.5 percentage points higher.','Citeseer: 2.2 percentage points above the published GCN result.','Pubmed: the published GCN and GAT tied.','Protein graphs: 0.973 micro-F1 with learned shares and 0.934 with equal shares.'][v-1]
  },
  {
    section:5,refs:[['2',9]],
    label:'Attention-link display',min:1,max:3,step:1,value:2,h:253,
    alt:'Illustrative Cora feature projection with seven colored topic groups and increasingly visible attention links.',
    note:'Schematic reconstruction of Figure 2, not the original Cora coordinates or attention strengths. The paper aggregates both directions of a link across all eight heads when setting edge thickness.',
    draw:(v,g)=>{
      const {text,circle,line}=g;
      const colors=['#6746ce','#00796e','#b52e62','#285db5','#c34e0e','#8b5704','#536dbe'];
      const pts=[];
      for(let k=0;k<7;k++){
        const a=.9*k,xc=320+205*Math.cos(a),yc=118+57*Math.sin(a);
        for(let i=0;i<12;i++){
          const b=2.39*i+k;
          pts.push([xc+53*Math.sqrt(i/12)*Math.cos(b),yc+30*Math.sqrt(i/12)*Math.sin(b),k]);
        }
      }
      let art=text(320,26,['Topic colors only','Heavier links','Heavier and lighter links'][v-1],24,'#202238',700);
      if(v>=2)for(let i=0;i<pts.length-5;i+=3){
        const a=pts[i],b=pts[i+5],large=i%4===0;
        if(large||v===3)art+=line(a[0],a[1],b[0],b[1],large?'#8e79c5':'#e2dbf2',large?3:1.3);
      }
      for(const [x,y,k] of pts)art+=circle(x,y,4,colors[k]);
      return art+text(320,233,'Position shows projected features',22,'#202238',700);
    },
    readout:v=>['Colors show the topics assigned to papers.','Thicker lines show larger attention coefficients in the original figure.','Attention overlays describe the layer’s mixture. The held-out table provides separate prediction evidence.'][v-1]
  },
{
  label: "Receiver contribution before LeakyReLU",
  min: -4,
  max: 4,
  step: 1,
  value: -1,
  h: 256,
  alt: "Keep the sender contributions fixed while shifting both raw scores by the receiver’s additive term. Their gap changes at the activation kink while their ranking stays fixed.",
  note: "Invented pair scores from Equation 3. Move both scores across the LeakyReLU bend. Their gap and attention ratio can change even when their order is fixed.",
  draw: (v,g)=>{

  const {text,circle,line,path}=g;
  const out=x=>x<0?.2*x:x;
  const px=x=>100+55*(x+3), py=y=>193-23*(y+.7);
  let art=text(320,27,'One-head pair scoring',24,'#202238',700)
    +path('M'+px(-3)+' '+py(-.6)+' L'+px(0)+' '+py(0)+' L'+px(6)+' '+py(6),'#6141c8',3);
  for(const [i,n] of [v+2,v+1].entries()){
    const x=px(n),y=py(out(n)),color=i===0?'#00796e':'#235cb4';
    art+=line(x,y,x,202,color,1.5)+circle(x,y,9,color,'#fff',2);
  }
  return art+text(164,237,'North '+out(v+2).toFixed(2),23,'#00796e',700)
    +text(478,237,'West '+out(v+1).toFixed(2),23,'#235cb4',700);

},
  readout: v=>{const a=x=>x<0?.2*x:x;return "Both sender scores shift by "+v+". After LeakyReLU, North stays ahead of West by "+(a(v+2)-a(v+1)).toFixed(2)+".";},
  section: 1,
  refs: [

]
}
];
