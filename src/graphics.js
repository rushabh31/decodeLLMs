(function(){
 const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 function text(x,y,str,size=23,color='#202238',weight=600,anchor='middle'){
   return `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${weight}" text-anchor="${anchor}">${escape(str)}</text>`
 }
 function rect(x,y,w,h,fill='#eee8ff',r=12,stroke='none',sw=2){
   return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
 }
 function circle(x,y,r,fill='#e0d9ff',stroke='none',sw=2){
   return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
 }
 function path(d,stroke='#686982',sw=2.5,fill='none'){
   return `<path d="${d}" stroke="${stroke}" stroke-width="${sw}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"/>`
 }
 function line(x,y,X,Y,color='#686982',w=2.5){return path(`M${x} ${y}L${X} ${Y}`,color,w)}
 function arrow(x,y,X,Y,color='#555571',w=3){
   const a=Math.atan2(Y-y,X-x),l=Math.max(3,Math.min(13,Math.hypot(Y-y,X-x)*.34))
   const side=sign=>[X-l*Math.cos(a+sign*.57),Y-l*Math.sin(a+sign*.57)].join(' ')
   return line(x,y,X,Y,color,w)+path(`M${side(1)}L${X} ${Y}L${side(-1)}`,color,w)
 }
 function flow(x,y,X,Y,color='#7152dc',w=3){
   return arrow(x,y,X,Y,color,w)+`<circle cx="${x}" cy="${y}" r="${w+3}" fill="${color}" class="pulse" style="--dx:${X-x}px;--dy:${Y-y}px"/>`
 }
 function tag(x,y,label,fill='#eee8ff',ink='#4935a0',width,height=50,size=22){
   const a=width??String(label).length*size*.58+27
   return rect(x-a/2,y-height/2,a,height,fill,Math.min(12,height/4))+text(x,y+size*.34,label,size,ink)
 }
 globalThis.PI={text,rect,circle,path,line,arrow,flow,tag,escape}
})()
