export default {
  heading:'Try dividing six attempts between starts and revisions',
  text:'Choose how many of six generation calls begin independent drafts of the same frame problem. Split the other calls as evenly as possible into revisions. The blue and violet marks show the budget, without claiming a model accuracy.\nThe first marker on a row is a draft from the original question. Each connected marker is a revision that can read the previous attempt in its own row. Compare three two-call chains with one six-call chain. Both use six calls in the toy, but new starting points appear in different places.',
  figure:{
    label:'Independent starts',min:1,max:6,step:1,value:3,h:310,
    alt:'Six circles are redistributed across parallel draft chains with smaller linked markers for revisions.',
    note:'The paper measures answer quality for different parallel and sequential splits. This experiment holds the number of generated candidates fixed.',
    draw(v,g){
      let svg=g.text(320,28,'Six generation calls',25);
      const q=Math.floor(6/v),extra=6%v;
      for(let i=0;i<v;i++){
        const y=59+i*39, n=q+(i<extra?1:0);
        svg+=g.text(116,y+8,'Draft '+(i+1),22,'#235cb4',600,'end');
        for(let j=0;j<n;j++){
          const x=155+j*80;
          if(j) svg+=g.arrow(x-65,y,x-18,y,'#6141c8',3);
          svg+=g.circle(x,y,j===0?14:11,j===0?'#235cb4':'#6141c8','white',2);
        }
      }
      return svg+g.text(320,297,'Blue starts  ·  Violet revisions',23);
    },
    readout(v){const q=Math.floor(6/v),extra=6%v;return v+' starts and '+(6-v)+' revisions. '+(extra?'The first '+extra+' draft'+(extra===1?' gets':'s get')+' an extra generation call.':'Each draft chain gets '+q+' call'+(q===1?'':'s')+'.');}
  },
  after:'More starts buy more chances to try an approach before any draft is refined. More revisions buy more chances to repair something already on the page.\nIndependent calls can often run together, while a revision needs its previous draft to arrive first. Equal candidate counts do not ensure equal elapsed time or equal token totals. To select a real recipe you would also need to compare answer quality and all the computation used by the verifier.'
};
