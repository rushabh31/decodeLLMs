export default {
  heading:'Try assigning the forward warps',
  text:"Four toy warps need to compute four query rows. Compare splitting the keys across warps with splitting the rows. Inspect which intermediates need to meet again.\n\nRead the color of a single row in the split-keys view. Colors change across that row because workers own separate key columns. Its output requires contributions from several warps. Move to the split-query view and do the same check. The row has a single owner across all its columns, so its output can finish without that same intermediate exchange.",
  figure:{
    label:'Inspect scheduling',alt:'The comparison matrix switches from column ownership with reductions to row ownership with independent outputs.',note:'This redraw isolates the distinction between split-K and split-Q in Figure 3.',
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
  after:"FlashAttention-2 reduces shared-memory traffic by changing ownership. The mathematical attention result stays the same.\n\nThis experiment illustrates ownership while the model computes its outputs. The later backward pass needs different gradient totals and has a different partition. Keep those two phases separate when you decide whether workers still need to communicate."
};
