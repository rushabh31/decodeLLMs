export default {
  heading:'Try retrieving a memory after a delay',
  text:"In this invented example a character wonders where to meet later. Compare a relevant plan with a recent casual greeting. The plan has 0.7 relevance, 0.4 importance, and recency that drops 0.2 per time step. The greeting arrives at every step with fixed total 1.4.\nMove the delay past the point where the plan’s bar slips below the greeting. In each state the number for the plan changes because its recency changes. The example holds its connection to the question and its importance fixed.",
  figure:{
    label:'Time steps passed',min:0,max:5,step:1,value:2,h:232,
    alt:'A fixed greeting bar overtakes the shrinking bar for a planned meeting as recency decays.',
    note:'This trace uses linear decay and invented normalized scores. The paper uses exponential recency and normalization.',
    draw(v,g){
      const scores=[2.1-.2*v,1.4];
      let svg=g.text(320,32,'Query: where do we meet?',25);
      ['Meeting plan','New greeting'].forEach((s,i)=>{
        const y=68+i*76;
        svg+=g.text(183,y+31,s,22,'#202238',600,'end')+g.rect(201,y,327,44,'#efecf6',8)
          +g.rect(201,y,139*scores[i],44,i?'#51ab9d':'#8369d9',8)
          +g.text(570,y+31,scores[i].toFixed(1),24);
      });
      return svg;
    },
    readout(v){
      const a=2.1-.2*v;
      return 'At step '+v+', the meeting scores '+a.toFixed(1)+' and the greeting scores 1.4. '+(a>1.4?'The meeting ranks first.':'The greeting ranks first.');
    }
  },
  after:"A memory can lose rank as its recency fades while its relevance and importance stay the same. Retrieval weights shape which evidence reaches the character model.\nAn old event can still rank highly when it is a strong match, but only until the other scores outweigh it. A query that names the meeting location more precisely can change relevance, offering another way for the plan to return."
};
