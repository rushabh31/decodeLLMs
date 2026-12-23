export default {
  heading:"Follow one query row through two warp layouts",
  text:"Pick one row and see which color owns each column. With a column split, several colors appear in that row and the workers must combine their contributions. Change to a row split. Can you find the one worker who can now finish that same row?",
  figure:{
    label:'Inspect scheduling',alt:"The matrix moves from per-column ownership to per-row ownership with independent outputs.",note:"The toy grid redraws Figure 3’s split-K and split-Q forward partition.",
    min:1,max:3,step:1,value:2,h:270,
    draw(v,{text,rect,arrow}){
      const colors=['#235cb4','#6141c8','#00796e','#ba3863'];
      let art=text(320,30,['Split keys across warps','Combine partial contributions','Split queries across warps'][v-1],25);
      for(let r=0;r<4;r++)for(let c=0;c<4;c++){
        art+=rect(111+90*c,58+46*r,76,36,colors[v===3?r:c],6);
      }
      for(let i=0;i<4;i++){
        if(v===2)art+=arrow(475,76+46*i,568,145,'#ba3863',3);
        if(v===3)art+=arrow(475,76+46*i,568,76+46*i,colors[i],3);
      }
      return art+text(320,254,['Each column has a different owner','Partial outputs meet in shared memory','Each warp finishes one query row'][v-1],22);
    },
    readout(v){return ['Four warps each score one key column across all queries.','Partial results for each query require communication and combination.','Owning full rows lets a warp finish an output without an inter-warp sum.'][v-1];}
  },
  after:"Every worker still uses the same input information for each question. A row split puts all its pieces in one group, so fewer subtotals have to be passed around when producing the output."
};
