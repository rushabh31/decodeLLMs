export default {
  heading:"Move the key expansion to the query",
  text:"Save a toy content number of 3 and a scaling number of 4. One path computes 3 × 4, then multiplies by the query value 2. The other computes 2 × 4, then multiplies by 3. Both give 24. Change the query and see why the compact number can stay stored while the multiplication moves.",
  figure:{
    label:'Query value',min:1,max:5,step:1,value:3,h:233,
    alt:"Both groupings always produce the same number before adding the positional part.",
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
    note:"In MLA the scalar factor is replaced by a learned matrix. The transpose changes which side applies it.",
    readout:v=>`With query ${v}, expanding the key gives ${v} times 12. Transforming the query gives ${v*4} times 3. Both equal ${v*12}.`
  },
  after:"Both rows give the same total because they multiply the same three numbers. The real design can make a similar rearrangement with lists of learned numbers. The record of where the words appeared still needs its own small space."
}
