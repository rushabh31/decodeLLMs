(function(){
 const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 function text(x,y,str,size=23,color='#202437',weight=600,anchor='middle'){
   return `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${weight}" text-anchor="${anchor}">${escape(str)}</text>`
 }
 function rect(x,y,w,h,fill='#E6E1FF',r=5,stroke='none',sw=2){
   return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
 }
 function circle(x,y,r,fill='#e0d9ff',stroke='none',sw=2){
   return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
 }
 function path(d,stroke='#686982',sw=2.5,fill='none'){
   return `<path d="${d}" stroke="${stroke}" stroke-width="${sw}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"/>`
 }
 function line(x,y,X,Y,color='#686982',w=2.5){return path(`M${x} ${y}L${X} ${Y}`,color,w)}
 function arrow(x,y,X,Y,color='#202437',w=3){
   const a=Math.atan2(Y-y,X-x),l=Math.max(3,Math.min(13,Math.hypot(Y-y,X-x)*.34))
   const side=sign=>[X-l*Math.cos(a+sign*.57),Y-l*Math.sin(a+sign*.57)].join(' ')
   return line(x,y,X,Y,color,w)+path(`M${side(1)}L${X} ${Y}L${side(-1)}Z`,color,w*.6,color)
 }
 function flow(x,y,X,Y,color='#7152dc',w=3){
   return arrow(x,y,X,Y,color,w)+`<circle cx="${x}" cy="${y}" r="${w+3}" fill="${color}" class="pulse" style="--dx:${X-x}px;--dy:${Y-y}px"/>`
 }
 function tag(x,y,label,fill='#E6E1FF',ink='#4935a0',width,height=50,size=22){
   const a=width??String(label).length*size*.58+27
   return rect(x-a/2,y-height/2,a,height,fill,Math.min(5,height/4))+text(x,y+size*.34,label,size,ink)
 }
 // Original 120 × 100 teaching scenes for comparing a latent code, class or seed.
 function scene(kind,x,y,width,seed=0,detail=1){
   const sky=['#daeafa','#fff0cb','#fce1e8','#e0dbfc'][Math.abs(Math.round(seed))%4]
   const ink='#433477',mint='#69c4ac',gold='#f9bb58',t=Math.sin(seed*5)
   let art=rect(0,0,120,100,sky,9)
   if(kind==='face'){
     const a=34+4*Math.sin(seed),b=39+3*t,dy=5*Math.cos(seed)
     art+=`<ellipse cx="60" cy="51" rx="${a}" ry="${b}" fill="#ffce9e"/>`+
       path(`M${60-a} 52Q${48+12*t} ${-35+b} ${60+a} 40L${60+a} 52Q${78+t*10} ${33+dy} ${62+t*14} 27Q40 42 ${60-a} 52`,ink,3,ink)
     for(const j of [-1,1]){
       art+=circle(60+j*(14+dy*.45),51,3,ink)
       if(detail>.55)art+=line(60+j*10,42+2*t,60+j*19,42-t,ink,2)
     }
     art+=path(`M48 70Q60 ${73+t*11} 72 70`,ink,3)
     if(detail>.8)art+=circle(55,60,2,'#e9976b')+circle(65,60,2,'#e9976b')
   }else if(kind==='room'){
     art+=rect(0,67,120,32,'#c8afd9',6)+rect(33+8*t,8,54,32,'#fff',3,ink,2)+line(60+8*t,9,60+8*t,39,ink,2)
     art+=rect(20,48,80,38,ink,3)+rect(23,51,74,15,'white',3)+rect(15,63,90,21,mint,5)
     if(detail>.5)for(let i=0;i<6;i++)art+=line(20+14*i,67,20+14*i,80,'#c6f4ee',3)
   }else if(kind==='cat'){
     art+=path('M18 18L42 32Q60 28 78 32L102 18L98 62Q96 88 60 88Q24 88 22 62Z',ink,3,gold)
     for(let j of [-1,1]){
       art+=circle(60+j*(17+3*t),54,4,ink)
       if(detail>.6)for(let i=0;i<3;i++)art+=line(60+j*23,65+i*4,60+j*48,61+8*i,ink,1.6)
     }
     art+=path('M53 64L67 64L60 70Z',ink,2,ink)
   }else{
     art+=circle(89-20*t,21,11,gold)+path(`M1 62L${42+15*t} 15L77 56L93 33L119 62V78H1Z`,'#7971b0',1,'#9483cc')+rect(0,67,120,33,mint,7)
     if(kind==='church'){
       art+=rect(22+7*t,49,75,36,'#ffefdf',2)+path('M20 52L67 27L99 52Z',ink,2,ink)+rect(23+7*t,32,23,53,'#ffe8cc',1)+path(`M${20+7*t} 33l14 -27 15 27Z`,ink,2,ink)
       if(detail>.55)art+=rect(54,65,15,20,ink,6)+circle(34+7*t,44,4,ink)
     }else if(detail>.5){
       for(let j=0;j<3;j++)art+=line(9+30*j,78+(j%2)*11,32+30*j,78+(j%2)*11,'#daf6e7',3)
     }
   }
   return `<g transform="translate(${x} ${y}) scale(${width/120})">${art}</g>`
 }
 globalThis.PI={scene,text,rect,circle,path,line,arrow,flow,tag,escape}
})()
