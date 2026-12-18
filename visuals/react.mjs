export default [
  {
    section:1,refs:[['1',2]],label:'Prompt method',min:1,max:4,step:1,value:4,h:232,
    alt:'Switch between direct answering, thoughts only, actions with observations, and the ReAct pattern combining all three.',
    note:'A schematic of Figure 1’s four methods, using the museum exercise. Action-only and ReAct can both query a source.',
    readout:v=>['Standard · answer in one continuation','CoT · thoughts before answer','Act · tool call and observation before answer','ReAct · thoughts, tool calls and observations'][v-1],
    draw:(v,g)=>{
      const {text,tag,flow}=g;
      const stages=[['Answer'],['Thought','Answer'],['Action','Observation','Answer'],['Thought','Action','Observation','Answer']][v-1];
      const slot=592/stages.length;let svg=text(320,35,'How the prompt structures a turn',25);
      for(const [i,name] of stages.entries()){
        const x=24+slot*(i+0.5),ink=name==='Observation'?'#235cb4':name==='Answer'?'#00796e':'#6141c8',fill=name==='Observation'?'#dceaff':name==='Answer'?'#c8f2e6':'#e6ddff';
        svg+=tag(x,122,name,fill,ink,Math.min(slot-15,175),52,stages.length===4?20:25);if(i+1<stages.length)svg+=flow(x+Math.min(slot/2-2,92),122,x+slot-Math.min(slot/2-2,92),122);
      }
      return svg+text(320,204,stages.includes('Action')?'An observation comes back from the source':'All generated text stays inside the model’s context',23);
    }
  },
  {
    section:2,refs:[['2',5]],label:'Agreed answers out of 21',min:5,max:17,step:1,value:10,h:237,
    alt:'The CoT-to-ReAct fallback triggers if fewer than half of twenty-one samples agree with the modal answer.',
    note:'Figure 2 varies sample count and compares switching rules. This toy controller isolates the threshold in §3.2 at the 21-sample setting.',
    readout:v=>v<11?`${v} of 21 agree · retrieve with ReAct`:`${v} of 21 agree · use the prevailing answer`,
    draw:(v,g)=>{
      const {text,circle,tag,flow}=g;let svg=text(320,32,'How many agree with the leading answer?',25);
      for(let i=0;i<21;i++)svg+=circle(39+56*(i%11),76+39*Math.floor(i/11),10,i<v?'#6141c8':'#e7e2ed');
      svg+=flow(320,137,320,164);return svg+tag(320,198,v<11?'Search with ReAct':'Return the prevailing answer',v<11?'#dceaff':'#c8f2e6',v<11?'#235cb4':'#00796e',386,45,25);
    }
  },
  {
    section:3,refs:[['3',7]],label:'Learning setup',min:1,max:2,step:1,value:1,h:224,
    alt:'Switch from a frozen prompted model to one tuned on three thousand successful training trajectories.',
    note:'Figure 3 shows weak small-model prompting and stronger ReAct after fine-tuning. The block diagram explains the intervention without estimating coordinates from the plot.',
    readout:v=>v===1?'Prompt a fixed model · small prompted ReAct lagged the other methods':'Tune on 3,000 successes · ReAct led the tuned alternatives',
    draw:(v,g)=>{
      const {text,tag,flow,rect}=g;
      let svg=text(320,33,v===1?'Use examples only in the prefix':'Learn from complete trajectories',26);
      if(v===1)return svg+tag(128,115,'Prompt examples','#dceaff','#235cb4',203,49,23)+flow(238,115,353,115)+tag(471,115,'Frozen policy','#e6ddff','#6141c8',210,49,23)+text(320,195,'Weights are fixed',23,'#61667a');
      for(let i=0;i<3;i++)svg+=rect(34+i*20,81+i*18,145,36,'#dceaff',8,'#235cb4',2);
      return svg+flow(228,117,352,117)+tag(471,117,'Updated policy','#c8f2e6','#00796e',210,49,23)+text(128,180,'3,000 successes',22,'#235cb4')+text(471,180,'Weights change',22,'#00796e');
    }
  },
  {
    section:4,refs:[['4',14]],label:'Which source is visible?',min:1,max:2,step:1,value:1,h:223,
    alt:'Compare the old benchmark answer with the newer hotel room and suite counts used in the paper’s trajectory.',
    note:'The counts are from Figure 4, a single 2023 paper example. They describe the benchmark label and the retrieved page at the time of the run.',
    readout:v=>v===1?'Benchmark label · 2,664':'Retrieved page · 2,884 rooms + 220 suites = 3,104',
    draw:(v,g)=>{
      const {text,tag,flow}=g;let svg=text(320,33,'Hotel room-count example',26);
      if(v===1)return svg+tag(320,110,'Benchmark answer · 2,664','#ffe1bd','#9a4a13',427,53,24)+text(320,196,'An archived label supplies the expected value',22,'#61667a');
      return svg+tag(164,92,'2,884 rooms','#dceaff','#235cb4',223,44,24)+tag(477,92,'220 suites','#dceaff','#235cb4',223,44,24)+flow(215,119,281,153)+flow(424,119,358,153)+tag(320,187,'ReAct answer · 3,104','#c8f2e6','#00796e',319,46,24);
    }
  },
  {
    section:5,refs:[['5',15]],label:'Edit the note about the second object',min:1,max:2,step:1,value:1,h:237,
    alt:'Correcting a note reroutes a household agent to a different location in the toy example.',
    note:'Original household example inspired by Figure 5. The paper’s ALFWorld trajectory was repaired by editing two incorrect thoughts.',
    readout:v=>v===1?'Incorrect note · try the same empty drawer':'Corrected note · search the place just observed',
    draw:(v,g)=>{
      const {text,tag,flow,path}=g;
      let svg=tag(320,37,'Need a second object','#dceaff','#235cb4',322,48,25);
      if(v===1)return svg+flow(320,64,181,111,'#ba3863')+tag(161,145,'Already checked','#ffdeeb','#ba3863',237,49,23)+path('M160 175 v24 h364 v-88 h-40','#ba3863',3)+text(478,225,'Repeat failure',21,'#ba3863');
      return svg+flow(320,64,452,112,'#00796e')+tag(468,145,'Newly seen location','#c8f2e6','#00796e',263,49,23)+flow(468,174,468,191,'#00796e')+text(468,227,'Continue the task',22,'#00796e');
    }
  },
  {
    section:2,
    refs:[],
    label:"Wikipedia action attempts",
    min:1,
    max:7,
    step:1,
    value:4,
    h:261,
    alt:"An unsuccessful search exhausts its seven-step budget, switching the answer route from another tool attempt to the Chain-of-Thought fallback.",
    note:"Toy failed retrieval route for a HotpotQA-style task. The paper’s ReAct-first fallback triggers when no answer is returned within seven steps.",
    draw(v,g){
    const {text,rect,tag,flow}=g;
    let svg=text(320,30,'What if the search never finds the answer?',24);
    for(let i=1;i<=7;i++){
      const x=40+(i-1)*81;
      svg+=rect(x,58,70,45,i<=v?'#eccce1':'#f1edf6',7)+text(x+35,89,String(i),23,i<=v?'#a92b64':'#686982');
    }
    svg+=tag(320,136,'No answer yet','#f5e8f0','#a92b64',248,43,23)+
      flow(320,163,v===7?475:165,191,v===7?'#00796e':'#6141c8')+
      tag(164,224,'Another attempt',v===7?'#f1edf6':'#e6ddff','#6141c8',240,48,23)+
      tag(476,224,'CoT fallback',v===7?'#c8f2e6':'#f1edf6','#00796e',240,48,23);
    return svg;
  },
    readout(v){return v===7?'Seven steps have passed without an answer. The ReAct-first rule tries a Chain-of-Thought vote.':'After '+v+' of 7 steps there is no answer. The ReAct-first rule can continue retrieving.';}
  }
];
