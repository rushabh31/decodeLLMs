export default {
  heading:'Try stopping a revision loop at acceptance',
  text:"Move through four invented submissions for a delivery notice. An evaluator checks that it names the arrival day and keeps the notice at five words or fewer. The producer only sees the criteria that failed.\nMove through all four drafts. Before the checks light up, ask which checks the next attempt should address. Looking at the day and length separately makes it easier to see why the intermediate drafts can improve one while losing the other.",
  figure:{
    label:'Revision attempt',min:1,max:4,step:1,value:2,h:235,
    alt:'The current draft changes and fills the two acceptance boxes as its unmet criteria are repaired.',
    note:'The second attempt fixes one criterion. Feedback on the next attempt can expose a regression on the other.',
    draw(v,g){
      const entries=['Package will arrive sometime next week','It arrives Friday after normal business hours','Your package arrives soon','Package arrives Friday'];
      const statuses=[[false,false],[true,false],[false,true],[true,true]][v-1];
      let svg=g.text(320,32,'Draft '+v,25)+g.tag(320,84,entries[v-1],'#f0e8fc','#4935a0',565,59,22);
      ['Names the day','At most 5 words'].forEach((s,i)=>{
        const x=60+i*270,ok=statuses[i];
        svg+=g.rect(x,151,250,57,ok?'#cef1e5':'#ffe9dd',10)
          +g.text(x+125,186,(ok?'✓  ':'×  ')+s,23,ok?'#146758':'#9e4e35');
        if(ok) svg+=g.circle(x+230,161,5,'#146758');
      });
      return svg;
    },
    readout(v){
      return ['Six words and no arrival day. Ask for both fixes.','Friday is explicit, but seven words exceed the limit. Ask for a shorter notice.','Four words fit, but the arrival day disappeared. Ask to restore Friday.','Three words and a clear day. Both checks pass, so stop.'][v-1];
    }
  },
  after:"The evaluator-optimizer pattern is effective when feedback is specific and the acceptance rule is clear. A maximum attempt budget is still useful when revisions keep cycling.\nThe successful draft gives a concrete stopping case. If a later reviewer asks for a shipping date that the source never supplied, another rewrite cannot discover it. That calls for returning to the source or getting new information."
};
