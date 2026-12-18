export default [
  {
    section:1,refs:[['1',1],['4',5]],label:'Comparison',min:1,max:3,step:1,value:1,h:320,
    alt:'Schematic training and evaluation curves compare shallow and deep plain nets with residual nets.',
    note:'Figures 1 and 4. These schematic curves show the reported ordering. Solid traces depict training and dashed traces depict held-out images. The two datasets use different protocols.',
    draw(v,g){
      const {text,path,line,rect}=g;
      const cases=[['CIFAR-10 · plain','20 layers','56 layers'],['ImageNet · plain','18 layers','34 layers'],['ImageNet · residual','18 layers','34 layers']];
      const [title,small,big]=cases[v-1], reversed=v===3;
      let out=text(319,31,title,25)+line(77,65,77,231)+line(77,231,592,231)+text(332,262,'Training progress →',22)+text(85,59,'Error',20,'#555571');
      const marks=[['#285db5',small,reversed?40:0],['#b52e62',big,reversed?0:38]];
      marks.forEach(([c,label,d],i)=>{
        out+=path('M80 73 C142 '+(182-d)+' 229 '+(211-d)+' 350 '+(213-d)+' S533 '+(222-d)+' 590 '+(226-d),c,3);
        out+='<path d="M80 67 C150 '+(158-d)+' 225 '+(180-d)+' 352 '+(181-d)+' S527 '+(189-d)+' 590 '+(191-d)+'" fill="none" stroke="'+c+'" stroke-width="3" stroke-dasharray="7 5"/>';
        out+=text(198+i*232,301,label,21,c);
      });
      return out;
    },
    readout(v){return ['CIFAR-10 plain networks: the 56-layer network has higher training and test error.','ImageNet plain networks: the 34-layer model trains worse than the 18-layer model.','ImageNet residual networks: with shortcuts, 34 layers improve on 18.'][v-1];}
  },
  {
    section:2,refs:[['2',2]],label:'Slope of learned branch',min:-.8,max:.8,step:.1,value:.2,h:233,
    alt:'Backward gradients from the original block split at its sum and join at the block input.',
    note:'Figure 2, viewed backward through the addition. This scalar example assumes the final ReLU is active and supplies a gradient of 0.5. Left of center the branch subtracts from the shortcut. The last bar shows the total.',
    draw(v,g){
      const {text,rect,path,flow}=g;
      const slope=(v).toFixed(1),a=(.5*(1+v)).toFixed(2);
      let out=text(89,34,'ReLU active',22)+text(324,34,'Two routes back',24)+text(555,34,'Input gradient',22);
      out+=rect(26,103,120,57,'#e6ddff',10)+text(86,140,'0.50',27,'#6746ce')+flow(151,132,205,132);
      out+=path('M207 132 V79 H439 V132','#00796e',3)+path('M207 132 V184 H439 V132','#6746ce',3);
      out+=text(324,68,'Shortcut × 1',22,'#00796e')+text(324,215,'Branch × '+slope,22,'#6746ce')+flow(442,132,489,132);
      out+=g.line(230,133,414,133,'#dfd8f4',13)+g.line(322,115,322,151,'#716989',2)
        +g.line(322,133,322+108*v,133,v<0?'#ad355a':'#6746ce',10)
        +g.circle(322+108*v,133,7,v<0?'#ad355a':'#6746ce')
        +rect(494,174,116,10,'#ddd7ef',5)+rect(494,174,116*Number(a),10,'#00796e',5);
      return out+rect(494,103,116,57,'#c8f2e6',10)+text(553,140,a,28,'#00796e');
    },
    readout(v){return 'Total gradient = 0.50 × [1 + ('+(v).toFixed(1)+')] = '+(.5*(1+v)).toFixed(2);}
  },
  {
    section:3,refs:[['3',4]],label:'ImageNet stage',min:1,max:4,step:1,value:2,h:260,
    alt:'The image grid halves in width at each stage while feature channels grow.',
    note:'Figure 3 and Table 1, selecting the four feature stages of ResNet-34. The small grids are schematic.',
    draw(v,g){
      const {text,rect,line,arrow}=g;const sizes=[56,28,14,7],widths=[64,128,256,512];
      let out=text(320,32,'ResNet-34 feature stages',24);
      for(let i=0;i<4;i++){
        const n=7-i,w=92-i*13,x=85+i*154,y=123-w/2,ink=i===v-1?'#6746ce':'#7b7392',fill=i===v-1?'#e6ddff':'#f0edf6';
        out+=rect(x-w/2,y,w,w,fill,7,ink,2);
        for(let j=1;j<n;j++){out+=line(x-w/2+j*w/n,y,x-w/2+j*w/n,y+w,ink,1)+line(x-w/2,y+j*w/n,x+w/2,y+j*w/n,ink,1);}
        out+=text(x,195,sizes[i]+' × '+sizes[i],21,ink)+text(x,227,widths[i]+' channels',20,ink);
        if(i<3)out+=arrow(x+52,123,x+104,123,'#00796e',2);
      }
      return out;
    },
    readout(v){return 'Stage '+v+': '+[56,28,14,7][v-1]+' grid cells per side and '+[64,128,256,512][v-1]+' channels.';}
  },
  {
    section:4,refs:[['5',6]],label:'Bottleneck operation',min:1,max:3,step:1,value:2,h:243,
    alt:'The residual bottleneck narrows 256 channels to 64, runs the spatial layer, then restores 256.',
    note:'Figure 5. The diagram shows the bottleneck used in ResNet-50, 101 and 152. All four stacks refer to the same spatial resolution inside a block.',
    draw(v,g){
      const {text,rect,path,arrow}=g;
      let out=text(319,31,'Identity shortcut keeps 256 channels',23,'#00796e')+path('M80 95 V56 H550 V95','#00796e',3);
      [256,64,64,256].forEach((n,i)=>{
        const x=79+i*157,y=128,w=n===256?79:40,ink=i===v?'#6746ce':'#9189a6';
        for(let j=3;j>=0;j--)out+=rect(x-w/2+j*3,y-j*6,w,44,i===v?'#e6ddff':'#f4f1f8',5,ink,2);
        out+=text(x,206,String(n),22,ink);
        if(i<3)out+=arrow(x+w/2+13,151,x+116,151,i+1===v?'#6746ce':'#77708a',2.5)+text(x+85,112,['1 × 1','3 × 3','1 × 1'][i],21);
      });
      return out;
    },
    readout(v){return ['A 1 × 1 layer compresses channels from 256 to 64.','A 3 × 3 layer mixes neighbors at width 64.','A 1 × 1 layer restores the 256 channels required by the sum.'][v-1];}
  },
  {
    section:5,refs:[['6',8],['7',8]],label:'CIFAR-10 evidence',min:1,max:2,step:1,value:1,h:265,
    alt:'Toggle between real CIFAR-10 test errors and a schematic of relative residual response spread.',
    note:'The test error bars use Table 6 for the training comparisons shown in Figure 6. The spread view sketches Figure 7’s general trend without digitizing the individual layers.',
    draw(v,g){
      const {text,rect,line,circle}=g;
      let out=text(320,31,v===1?'CIFAR-10 test error':'Output spread before activation',24);
      if(v===1){
        [[20,8.75],[56,6.97],[110,6.43],[1202,7.93]].forEach(([d,e],i)=>{
          const y=58+i*46;out+=text(142,y+21,d+' layers',21,'#202238',600,'end')+rect(158,y,e*42,22,i===2?'#00796e':'#957ce5',4)+text(171+e*42,y+19,e.toFixed(2)+'%',21,'#202238',700,'start');
        });
      }else{
        [['Plain 20',161,'#b52e62'],['ResNet-20',110,'#6746ce'],['ResNet-56',76,'#285db5'],['ResNet-110',51,'#00796e']].forEach(([name,w,c],i)=>{
          const y=69+i*46;out+=text(171,y+7,name,21,'#202238',650,'end')+line(375-w,y,375+w,y,c,5)+circle(375,y,6,c);
        });
      }
      return out;
    },
    readout(v){return v===1?'The 110-layer model had a best test error of 6.43%. The 1,202-layer model trained well but reached 7.93% test error.':'Residual models generally had smaller layer responses than plain networks. Deeper residual models had smaller responses in the comparison.';}
  },
  {
    section:6,refs:[],label:'Detection benchmark',min:1,max:3,step:1,value:1,h:206,
    alt:'Two bars compare a VGG-16 feature backbone and a ResNet-101 backbone in Faster R-CNN.',
    note:'Evidence exercise with values from Tables 7 and 8. Results are measured within each selected benchmark.',
    draw(v,g){
      const {text,rect}=g;const [title,a,b]=[['VOC 2007 mAP',73.2,76.4],['VOC 2012 mAP',70.4,73.8],['COCO mAP at IoU 0.50–0.95',21.2,27.2]][v-1];
      let out=text(323,32,title,25);
      [[72,'VGG-16',a,'#b52e62'],[134,'ResNet-101',b,'#00796e']].forEach(([y,name,n,c])=>{out+=text(157,y+24,name,22,c,650,'end')+rect(178,y,n*4.8,25,c,4)+text(187+n*4.8,y+23,n.toFixed(1),22,c,700,'start');});
      return out;
    },
    readout(v){return 'Changing the feature backbone improves mAP by '+[3.2,3.4,6.0][v-1].toFixed(1)+' points in this comparison.';}
  },
  {section:3,refs:[],label:'Stride of the shortcut',min:1,max:2,step:1,value:2,h:237,
   alt:'A four-by-four input grid highlights kept cells and sends them to the output. Stride two keeps two rows and two columns of samples.',
   note:'Toy shortcut with no spatial averaging. Start at the top-left and take every stride-th value on each axis. A learned projection can then change channel count at each sampled position.',
   readout:v=>v===1?'A stride of one keeps all sixteen locations. The output is four by four.':'A stride of two keeps locations one, three, nine, and eleven. The output is two by two.',
   draw:(v,g)=>{
     const {text,rect,arrow}=g
     const sample=Array.from({length:16},(_,i)=>i).filter(i=>Math.floor(i/4)%v===0&&i%4%v===0)
     const n=4/v
     return text(150,32,'4 × 4 input',24)+text(484,32,`${n} × ${n} shortcut map`,24)
       +Array.from({length:16},(_,i)=>{
         const x=79+i%4*36,y=56+Math.floor(i/4)*36
         return rect(x,y,32,32,sample.includes(i)?'#c8f2e6':'#f2edff',4)+text(x+16,y+22,String(i+1),18)
       }).join('')
       +arrow(266,124,355,124,'#00796e',4)
       +sample.map((i,k)=>{
         const x=484-18*n+k%n*36,y=126-18*n+Math.floor(k/n)*36
         return rect(x,y,32,32,'#c8f2e6',4)+text(x+16,y+22,String(i+1),18)
       }).join('')
       +text(320,225,`Step by ${v} on each axis`,22,'#00796e')
   }},
];
