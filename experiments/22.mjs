export default {
  heading:'Try scoring a cached vector without expanding it',
  text:"In this invented scalar version of MLA, the cache holds 3 and the key projector multiplies by 4. Move the query score. Compare expanding the key first with moving that same factor to the query side before the dot product.\n\nAt a query value of two, read the top row as making a key of 12 from the saved 3, then multiplying by two. In the bottom row the query becomes eight and the stored 3 stays compact. Move to three and check that both bars grow to the same result. The bold number to the right compares scores before the model adds any positional term.",
  figure:{
    label:'Query value',min:1,max:5,step:1,value:3,h:233,
    alt:'Two paths multiply the same factors in different groupings. Both output bars grow together.',
    draw(v,g){
      const {text,rect,tag,flow}=g
      const row=(y,label,left,right,color,fill)=>text(26,y-27,label,21,color,650,'start')
        +tag(116,y,left,fill,color,183,40,21)+flow(218,y,271,y,color)
        +tag(369,y,right,fill,color,174,40,21)
        +rect(472,y-9,1.65*v*12,18,color,4)+text(620,y+7,v*12,22,color,650,'end')
      return row(69,'Expand stored key','3 × 4 = 12',v+' × 12','#6746ce','#e6ddff')
        +row(166,'Transform query',v+' × 4 = '+(v*4),(v*4)+' × 3','#00796e','#c8f2e6')
        +text(320,221,'Same attention score contribution',22)
    },
    note:'In the real model, moving a learned linear map across a dot product requires its transpose, and the positional term stays separate.',
    readout:v=>`With query ${v}, expanding the key gives ${v} times 12. Transforming the query gives ${v*4} times 3. Both equal ${v*12}.`
  },
  after:"These are equivalent groupings, so the score is identical. Moving the expansion lets all heads reuse a compact stored latent instead of caching the larger expanded content keys.\n\nThe reason the two paths agree is that both multiply the same three numbers. In the full model, a linear map replaces the tiny multiplier and a transpose moves it across the dot product. Rearranging the arithmetic is possible for the content part. The small separate position record still needs to be stored for each old position."
}
