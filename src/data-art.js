// Three snapshots of the same experiment. Keep positions and units stable
// as the reader moves between them, even if a row disappears or becomes zero.
;(()=>{
 const {rect,circle,line,text,path}=PI
 const ink='#252443',violet='#6540ce',green='#087d70',grey='#dfdfef'
 const colors=[violet,green,'#d26138','#4773c5','#ad4888','#b07d1b']
 const focus=(changed,art)=>changed?'<g class="checkpoint">'+art+'</g>':art
 // Only animate geometry. The displayed values are always actual readings.
 function span(x,w,oldX,oldWidth,art){
   if(oldWidth===w&&oldX===x)return art
   return art.replace('<rect ','<rect class="measure-shift" style="--old-x:'+oldX+'px;--old-w:'+oldWidth+'px" ')
 }
 const draw=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 function textUnits(s){
   return Array.from(String(s)).reduce((sum,c)=>sum+(/[MW@%]/.test(c)?1:/[ilI1. ,]/.test(c)?.36:/[A-Z0-9]/.test(c)?.74:.64),0)
 }
 function label(x,y,s,w,size=24,color=ink,anchor='middle'){
   return text(x,y,s,Math.min(size,Math.floor(w/(textUnits(s)||1))),color,700,anchor)
 }
 PI.dataArt=(step,{kind,names,frames,rows,h})=>{
   const values=frames[step-1],n=names.length,all=frames.flat(2).filter(x=>x!==null)
   const before=frames[step-2]
   const high=Math.max(...all)||1
   if(kind==='grid'){
     // Reserve space for the longest row name before shrinking any letters.
     // Measure once across all rows, so revealing values never moves the grid.
     const left=Math.max(122,Math.min(224,624-88*n,Math.ceil(Math.max(...rows.map(textUnits))*23)+14))
     const w=(624-left)/n
     return draw(n,i=>label(left+(i+.5)*w,39,names[i],w-7))+
       draw(rows.length,i=>{
         const y=56+i*54
         return label(left-8,y+31,rows[i],left-14,23,ink,'end')+
           draw(n,j=>{
             const x=left+j*w,v=values[i][j],share=v/high
             return focus(v!==null&&before?.[i][j]!==v,rect(x,y,w-6,48,v==null?'#efeff7':'#eae6fe',9)+
               (v===null?'':'<g opacity="'+share+'">'+rect(x,y,w-6,48,violet,9)+'</g>'+
                 label(x+w/2-3,y+32,v,w-15,24,share>.62?'white':ink)))
           })
       })
   }
   if(kind==='tokens'){
     const wrap=h>222,w=610/(wrap?3:n)
     return draw(n,i=>{
       const second=wrap&&i>=3
       const x=15+(i+.5-(second?n/2:0))*w,state=values[i]
       const color=['#8785a5',violet,green,'#c74736','#ae7600'][state]
       const fill=['#f4f3fa','#e5dcff','#ccf3e8','#ffe2dc','#ffedb6'][state]
       let mark=''
       if(state===1)mark=PI.arrow(x,34,x,63,color,5)
       if(state===2)mark=path('M'+(x-11)+' 45l8 9 17-19',color,5)
       if(state===3)mark=line(x-10,35,x+10,55,color,5)+line(x+10,35,x-10,55,color,5)
       if(state===4)mark=circle(x,46,9,'#ffce61',color,3)
       const card=focus(before?.[i]!==state,mark+rect(x-w/2+4,78,w-8,78,fill,14,color,state?3:1)+
          label(x,125,names[i],w-12,26))+text(x,194,i+1,20,'#66617e')
       return wrap?'<g transform="translate(0 '+(second?174:-11)+')">'+card+'</g>':card
     })
   }
   if(kind==='trace'){
     const low=Math.min(0,...all),top=Math.max(0,...all)|| (low<0?0:1)
     const pad= Math.min(94,304/n)
     const x=i=>pad+i*(640-2*pad)/(n-1),y=v=>217-148*(v-low)/(top-low)
     let prev
     const axis=draw(n,i=>line(x(i),60,x(i),228,grey,2)+label(x(i),262,names[i],pad*2-11))+
       line(33,y(0),607,y(0),'#aaa8c5',3)
     const curve=draw(n,i=>{
       if(values[i]===null){prev=null;return ''}
       const segment=prev==null?'':line(x(prev),y(values[prev]),x(i),y(values[i]),violet,5)
       prev=i
       return segment
     })
     return axis+curve+draw(n,i=>{
       if(values[i]===null)return ''
       const v=values[i],c=i===prev?green:violet
       return focus(before?.[i]!==v,circle(x(i),y(v),10,c,'white',3)+label(x(i),y(v)-22,v,100,24,c))
     })
   }
   if(kind==='shares'){
     const total=values.reduce((a,b)=>a+b,0)
     const prior=before?.reduce((a,b)=>a+b,0)
     let x=28,oldX=28
     const strip=draw(n,i=>{
       const w=584*values[i]/total
       const oldWidth=before?584*before[i]/prior:0
       const part=span(x,w,oldX,oldWidth,rect(x,26,w,62,colors[i],0))
       x+=w
       oldX+=oldWidth
       return part
     })
     const cols=n===2||n===4?2:3,w=600/cols
     return strip+draw(n,i=>{
       const x=20+(i%cols+.5)*w,y=135+Math.floor(i/cols)*87
       return circle(x-w/2+15,y-8,9,colors[i])+
         label(x+9,y,names[i],w-45,23)+label(x,y+36,values[i],w-18,27)
     })
   }
   const pitch=(h-32)/n,range=all.some(v=>String(v).length>5)?302:333
   return draw(n,i=>{
     const y=16+pitch*(i+.5),v=values[i],c=colors[i]
     const width=v*range/high
     const bar=kind==='bars'?rect(193,y-14,range,28,'#e9e8f5',8)+span(193,width,193,(before?.[i]||0)*range/high,rect(193,y-14,width,28,c,8)):
       draw(high,j=>focus((j<v)!==(j<before?.[i]),rect(193+j*335/high,y-17,335/high-5,34,j<v?c:'#e8e6f4',6)))
     return label(176,y+8,names[i],163,24,ink,'end')+bar+label(209+range,y+8,v,419-range,24,ink,'start')
   })
 }
})()
