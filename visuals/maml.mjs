export default [
  {
    section:1,refs:[['1',2]],label:'Task adaptation step',min:0,max:5,step:1,value:3,h:262,
    alt:'Three task-specific models begin at a shared parameter position and move toward different task optima.',
    note:'Original adaptation of the geometry in Figure 1. The points and update lengths illustrate the distinction between the shared initializer and per-task adapted copies.',
    draw:(v,g)=>{
      const {text,circle,path,line}=g;
      const x=319,y=132,targets=[[114,80,'#285db5','Task A'],[541,77,'#00796e','Task B'],[437,202,'#b52e62','Task C']];
      let svg=text(320,29,'One start, three task-specific copies',25);
      targets.forEach(([a,b,c,name])=>{
        const d=1-.75**v;
        svg+=circle(a,b,23,'none',c,2)+circle(a,b,10,'none',c,2)
          +line(x,y,a,b,c,2)+circle(x+d*(a-x),y+d*(b-y),9,c,'#fff',2)
          +text(b<100?(a<300?a-50:a+47):a,b<100?b+7:b+39,name,22,c);
      });
      return svg+circle(x,y,11,'#6746ce','#fff',2)+text(x,y+37,'Shared start',23,'#6746ce');
    },
    readout:v=>v===0?'All three copies have the same weights.':'Each inner update moves a copy toward its own task’s best weights.'
  },
  {
    section:2,refs:[],label:'Shift in the shared start',min:0,max:.4,step:.05,value:.1,h:216,
    alt:'Moving the shared start by a small amount shifts the adapted forecast by three quarters as much.',
    note:'Toy harbor example from the guide. Because the inner step closes a quarter of the gap, the full outer derivative multiplies the query slope by 0.75.',
    draw:(v,g)=>{
      const {text,rect,line,circle}=g;
      const x=n=>176+n*900;
      let svg=text(324,29,'How much of a shift survives the inner step?',24);
      [['Start',v,'#6746ce'],['Adapted',.75*v,'#00796e']].forEach(([s,n,c],i)=>{
        const y=79+66*i;
        svg+=text(152,y+7,s,22,c,650,'end')+rect(176,y-13,361,30,'#f0ebfa',6)
          +rect(176,y-13,900*n,30,c,6)+circle(x(n),y+2,7,c)
          +text(618,y+8,n.toFixed(3),22,c,650,'end');
      });
      return svg+text(320,202,'Shift after adaptation = 0.75 × shift at start',22);
    },
    readout:v=>'A start shift of '+v.toFixed(2)+' produces an adapted shift of '+(.75*v).toFixed(3)+'.'
  },
  {
    section:3,refs:[['2',6],['7',13]],label:'Adaptation progress',min:0,max:10,step:1,value:5,h:231,
    alt:'The forecast approaches the true sine wave over adaptation steps, including points on the far side of the observed interval.',
    note:'Schematic of the qualitative sine fits in Figures 2 and 7. The five observations and curves are original toy examples. The chart emphasizes predictions outside their observed interval.',
    draw:(v,g)=>{
      const {text,line,path,circle,rect}=g;
      const x=t=>75+94*(t+2.6),trueY=t=>113-48*Math.sin(1.2*t+.5);
      const forecast=t=> (1-v/10)*(113-23*Math.sin(t-.7))+(v/10)*trueY(t);
      const curve=f=>Array.from({length:71},(_,i)=>{
        const t=-2.6+i*5.2/70;
        return (i?'L':'M')+x(t).toFixed(1)+' '+f(t).toFixed(1);
      }).join(' ');
      let svg=rect(75,49,229,126,'#e6ddff',8)+text(320,29,'Infer the shape beyond the readings',24)+line(75,114,565,114,'#c6bbd9',2)
        +path(curve(trueY),'#8e829f',2.5)+path(curve(forecast),'#00796e',4);
      [-2.4,-2,-1.7,-.9,-.4].forEach(t=>svg+=circle(x(t),trueY(t),6,'#6746ce','#fff',2));
      return svg+text(184,210,'Five observations',22,'#6746ce')+text(456,210,'Unobserved range',22,'#00796e');
    },
    readout:v=>v===0?'The starting forecast is still generic.':v===10?'The toy forecast now matches the full periodic curve.':'The updated curve moves closer to the observed and unobserved portions.'
  },
  {
    section:3,refs:[['3',6],['6',12]],label:'Steps after five observations',min:1,max:3,step:1,value:2,h:224,
    alt:'Select one, five or ten gradient steps and compare reported squared errors for MAML and ordinary pretraining.',
    note:'Figures 3 and 6 show how the test-time curves depend on gradient steps and support size. This view uses the paper’s five-shot numerical comparison in Table 2. Lower error is better.',
    draw:(v,g)=>{
      const {text,rect}=g;
      const values=[[.67,2.41],[.38,2.23],[.35,2.19]][v-1];
      let svg=text(320,29,'After '+[1,5,10][v-1]+' gradient '+(v===1?'step':'steps'),25);
      ['MAML','Pretraining'].forEach((s,i)=>{
        const y=65+i*59,c=i?'#285db5':'#00796e';
        svg+=text(147,y+25,s,22,c,650,'end')+rect(163,y,values[i]*153,30,c,6)
          +text(611,y+25,values[i].toFixed(2),23,c,650,'end');
      });
      return svg+text(320,207,'Mean squared error · five observations',22);
    },
    readout:v=>'MAML error '+[.67,.38,.35][v-1].toFixed(2)+' · pretraining error '+[2.41,2.23,2.19][v-1].toFixed(2)
  },
  {
    section:4,refs:[],label:'Support images per class',min:1,max:2,step:1,value:1,h:248,
    alt:'Compare exact miniImageNet accuracy for full MAML, first-order MAML and ordinary fine-tuning at one or five shots.',
    note:'Five-way accuracy from Table 1. Full and first-order MAML achieve similar point estimates in this experiment.',
    draw:(v,g)=>{
      const {text,line,circle}=g;
      const scores=v===1?[48.70,48.07,28.86]:[63.11,63.15,49.79];
      let svg=text(320,28,v===1?'One support image per class':'Five support images per class',24);
      ['Full MAML','First-order','Fine-tuning'].forEach((s,i)=>{
        const y=69+i*57,c=['#00796e','#6746ce','#285db5'][i],x=173+scores[i]*5.2;
        svg+=text(150,y+7,s,22,c,650,'end')+line(172,y,520,y,'#ded7ed',3)+circle(x,y,8,c)
          +text(615,y+7,scores[i].toFixed(2)+'%',22,c,650,'end');
      });
      return svg+text(320,228,'Held-out miniImageNet accuracy',22);
    },
    readout:v=>v===1?'MAML: 48.70%; first-order: 48.07%.':'MAML: 63.11%; first-order: 63.15%.'
  },
  {
    section:5,refs:[['4',7],['5',8]],label:'Policy adaptation updates',min:0,max:3,step:1,value:1,h:315,
    alt:'A two-panel view shows measured mean returns after each update on point-mass navigation and half-cheetah direction control.',
    note:'Figures 4 and 5 show fast adaptation in navigation and locomotion. This view uses the corresponding point-mass and half-cheetah direction examples reported in Appendix C Tables 4–5. The two tasks have different return scales.',
    draw:(v,g)=>{
      const {text,rect,path,circle}=g;
      const series=[[-40.41,-11.68,-3.33,-3.23],[-50.69,293.19,313.48,315.65]];
      const a=series[0][v],b=series[1][v],u=[-42.42,-13.90,-5.17,-3.18][v],w=[-40.49,-44.08,-38.27,-42.50][v];
      const shown=n=>n.toFixed(2).replace('-','−');
      const traces=series.map((values,i)=>{
        const x=j=>68+i*309+j*62,y=n=>i===0?265-(n+45)*1.2:265-(n+60)*.14,c=i===0?'#6746ce':'#00796e';
        return path(values.map((n,j)=>(j?'L':'M')+x(j)+' '+y(n)).join(' '),c,3)+circle(x(v),y(values[v]),8,c,'#fff',2);
      }).join('');
      return text(320,29,'Mean return after '+v+' '+(v===1?'update':'updates'),24)
        +rect(24,54,280,222,'#e6ddff',12)+rect(333,54,280,222,'#c8f2e6',12)
        +text(164,81,'Point-mass navigation',22,'#6746ce')+text(471,81,'Cheetah direction',22,'#00796e')
        +text(164,132,'MAML '+shown(a),24,'#6746ce')+text(471,132,'MAML '+shown(b),24,'#00796e')
        +text(164,179,'Context '+shown(u),21)+text(471,179,'Context '+shown(w),21)+traces
        +text(320,301,'New rollouts supply each policy update',22);
    },
    readout:v=>v===0?'These are the policies before task-specific adaptation.':'The policy has collected new task rollouts for each update.'
  },
  {
    section:2,refs:[],label:'Fraction of local gap closed (%)',min:0,max:100,step:5,value:25,h:280,
    alt:'Closing more of the support gap makes the local model less sensitive to the shared start. Full MAML multiplies the query slope by this sensitivity.',
    note:'Toy harbor model with shared start 2 and equally weighted harbor targets 2 and 4. The first-order approximation uses the query slope alone.',
    draw:(v,g)=>{
      const {text,rect,line}=g;
      const sensitivity=1-v/100,first=-2*sensitivity,full=first*sensitivity,scale=170;
      const row=(n,y,color)=>rect(523+n*scale,y,-n*scale,32,color,5);
      return text(320,30,'How far does query error travel back?',24)
        +text(168,99,'First-order',22,'#235cb4',600,'end')+row(first,76,'#235cb4')
        +text(168,162,'Full MAML',22,'#6141c8',600,'end')+row(full,139,'#6141c8')
        +line(523,58,523,188,'#61667a',2)+line(183,196,523,196,'#61667a',2)
        +text(183,223,'−2',21)+text(353,223,'−1',21)+text(523,223,'0',21)
        +text(320,263,'Inner sensitivity: '+sensitivity.toFixed(2),23,'#00796e');
    },
    readout:v=>{
      const s=1-v/100,f=-2*s;
      return 'Query slope '+f.toFixed(3)+' × inner sensitivity '+s.toFixed(2)+' = full outer slope '+(f*s).toFixed(3)+'. First-order keeps '+f.toFixed(3)+'.';
    }
  }
];
