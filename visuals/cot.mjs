function load(renderer, data, args) {
  return Function(`return (${args}) => (${renderer.toString()})(${args}, ${JSON.stringify(data)})`)();
}
function drawCompare(v,g,cases){
  const {text,rect}=g;const [title,left,right,a,b]=cases[v-1];let svg=text(320,32,title,25);
  for(const [i,[name,n,ink]] of [[left,a,'#235cb4'],[right,b,'#6141c8']].entries()){
    const y=61+63*i;svg+=text(25,y+22,name,22,ink,650,'start')+rect(236,y,286,25,'#f0edf7',7)+rect(236,y,n*2.86,25,ink,7)+text(594,y+21,`${n}%`,22,ink);
  }return svg+text(320,209,'Percent correct · shared 0–100 scale',21,'#61667a');
}
function readCompare(v,cases){const [title,left,right,a,b]=cases[v-1];return `${title} · ${left} ${a}% · ${right} ${b}%`;}
function compare(section,refs,label,cases,note){return {section,refs,label,min:1,max:cases.length,step:1,value:1,h:223,alt:'Select one benchmark or subgroup and compare two observed solve rates.',note,draw:load(drawCompare,cases,'v, g'),readout:load(readCompare,cases,'v')};}

export default [
  {
    section:1,refs:[['1',1],['3',4]],label:'Worked-example task',min:1,max:3,step:1,value:1,h:267,
    alt:'An arithmetic, commonsense or symbolic example shows a short explanation moving into the expected answer.',
    note:'Original teaching examples following the input, trace and output structure in Figures 1 and 3.',
    readout:v=>['Arithmetic · keep the units attached to the count','Commonsense · connect a physical clue to a conclusion','Symbolic · keep the latest state'][v-1],
    draw:(v,g)=>{
      const {tag,text,rect,flow}=g;const [q,a,b,out]=[['3 packs of 4; give away 5','3 × 4 gives 12','12 − 5 gives 7','7 stickers'],['A full bottle with a cap is inverted','The cap seals it','Liquid stays inside','The bottle stays full'],['Start heads up; flip, then flip again','Heads → tails','Tails → heads','Heads up']][v-1];
      let svg=tag(320,38,q,'#dceaff','#235cb4',572,50,23);const [lx,rx]=v===2?[180,477]:v===3?[155,490]:[157,485];
      svg+=tag(lx,119,a,'#e6ddff','#6141c8',v===2?245:214,48,22)+flow(lx+117,119,rx-120,119)+tag(rx,119,b,'#e6ddff','#6141c8',v===2?250:222,48,22);
      return svg+flow(rx,146,320,188)+tag(320,220,out,'#c8f2e6','#00796e',v===2?350:245,47,24);
    }
  },
  compare(2,[['2',2],['4',5]],'PaLM scale and math test',[
    ['GSM8K · 8B','Answer only','With steps',4.9,4.1],['GSM8K · 62B','Answer only','With steps',9.6,29.9],['GSM8K · 540B','Answer only','With steps',17.9,56.9],['SVAMP · 540B','Answer only','With steps',69.4,79],['MAWPS · 540B','Answer only','With steps',79.2,93.3],['GSM8K · prior best','Fine-tuned verifier','PaLM with steps',55,56.9]
  ],'Table 2 and Figure 2 compare solve rates; Figure 2 rounds the earlier verifier result to 55. The first three states change model size while keeping the benchmark fixed.'),
  compare(3,[['5',6],['6',6]],'Prompt control on GSM8K',[
    ['LaMDA 137B','Standard','With steps',6.5,14.3],['LaMDA 137B','With steps','Equation only',14.3,5.4],['LaMDA 137B','With steps','Dots only',14.3,6.4],['LaMDA 137B','With steps','Steps after answer',14.3,6.1],['LaMDA 137B','Writer A','Writer C',14.3,17.6],['LaMDA 137B','Writer A','Concise wording',14.3,11.1]
  ],'Reported GSM8K comparisons from Appendix Table 6. Try dots and answer-first to separate extra tokens from earlier arithmetic. These are means across five exemplar orders, with standard deviations of 0.2–1.0 points.'),
  {
    section:3,refs:[['11',29]],label:'Exemplars shown',min:1,max:4,step:1,value:2,h:215,
    alt:'The selected number of examples changes how much worked material precedes the same new question.',
    note:'Figure 11 varies the number of few-shot exemplars. These toy cards depict prompt length rather than digitized performance.',
    readout:v=>`Keep the same evaluation question after ${v===1?'one example':v+' examples'}`,
    draw:(v,g)=>{
      const {text,tag,flow}=g;let svg=text(320,32,'Example count changes the prefix',25);
      for(let i=0;i<4;i++) svg+=tag(78+132*i,106,i<v?`Work ${i+1}`:'—',i<v?'#e6ddff':'#f0edf7',i<v?'#6141c8':'#61667a',109,45,22);
      svg+=flow(78+132*(v-1),137,484,158,'#00796e');return svg+tag(484,188,'Same test question','#c8f2e6','#00796e',271,42,21);
    }
  },
  compare(4,[['7',7],['8',8]],'Commonsense or symbolic task',[
    ['StrategyQA · 540B','Standard','With steps',68.6,77.8],['Sports · 540B','Standard','With steps',80.5,95.4],['Letters · 2 words','Standard','With steps',7.6,99.4],['Letters · 4 words','Standard','With steps',0,63],['Coin · 4 events','Standard','With steps',54.8,90.2]
  ],'Tables 4–5 and Figures 7–8. The symbolic demonstrations have two words or acts; the four-item test goes beyond that length.'),
  {
    section:5,refs:[['9',16],['10',17]],label:'PaLM 62B error group',min:1,max:3,step:1,value:2,h:232,
    alt:'Choose a category of errors from the smaller model and see which part was fixed by increasing model size.',
    note:'Exact Figure 9 audit counts. For each category, 540B fixed some examples. Figure 10 supplies selected solved traces, while the trace below is a new toy analogue.',
    readout:v=>['Misread question · 6 of 20 fixed','Omitted a step · 12 of 18 fixed','Other errors · 4 of 7 fixed'][v-1],
    draw:(v,g)=>{
      const {rect,text,tag}=g;const [name,count,fixed,example]=[['Misread question',20,6,'Subtract stickers, not packs'],['Omitted a step',18,12,'After multiplying, subtract 5'],['Other errors',7,4,'Keep the arithmetic consistent']][v-1];
      let svg=text(320,31,name,26);for(let i=0;i<count;i++)svg+=rect(25+(i%10)*59,60+Math.floor(i/10)*39,46,29,i<fixed?'#00796e':'#ffdeeb',6);
      return svg+text(320,162,`${fixed} of ${count} repaired`,25,'#00796e')+tag(320,204,example,'#e6ddff','#6141c8',405,42,22);
    }
  },
  {
    section:4,
    refs:[],
    label:"Operations carried out by the coin tracker",
    min:0,
    max:4,
    step:1,
    value:2,
    h:238,
    alt:"A row of coin states grows as additional flip and keep operations are applied past the length of the practice example.",
    note:"Toy symbolic sequence like the paper’s coin-flip task. The practice example demonstrates two operations. The test sequence asks for four.",
    draw(v,g){
    const {text,line,circle,flow}=g;
    const operations=['Start','Flip','Keep','Flip','Flip'], states=['H','T','T','H','T'];
    let svg=text(320,29,'Carry the same rule into the longer test',24)+
      line(380,44,380,191,'#c6adce',2)+text(200,202,'Demonstrated length',22,'#6141c8')+text(490,202,'Two extra moves',22,'#00796e');
    for(let i=0;i<5;i++){
      const x=75+i*120;
      if(i>0)svg+=flow(x-86,128,x-33,128,i<=v?'#6141c8':'#c4bdd5');
      svg+=text(x,84,operations[i],22)+circle(x,128,27,i<=v?(states[i]==='H'?'#2458ac':'#00796e'):'#efedf5')+
        text(x,136,i<=v?states[i]:'?',24,i<=v?'#fff':'#686982');
    }
    return svg+text(320,230,'Flip switches sides. Keep carries the state forward.',21);
  },
    readout(v){
    const states=['heads','tails','tails','heads','tails'];
    return v===0?'The coin starts heads. No operation has run yet.':'After '+v+' '+(v===1?'operation':'operations')+', the coin shows '+states[v]+(v>2?' beyond the example’s two operations.':'.');
  }
  }
];
