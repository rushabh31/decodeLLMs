export default {
  id:'resnet',
  title:'Deep Residual Learning for Image Recognition',
  authors:'Kaiming He et al.',
  source:'https://arxiv.org/abs/1512.03385',
  year:2015,
  intro:'A deeper image network should be able to keep everything its shallower cousin learned. Yet adding layers can make training worse. How can a shortcut help a network keep what already works?',
  sections:[
    {
      heading:'Keep the outline and refine it',
      text:'Imagine a network recognizing a bicycle. Early layers turn its pixels into **feature maps**, grids of numbers that respond to patterns such as edges. Suppose a map already traces a wheel. The next layers could keep the outline and add evidence for the spokes. In a residual block, the existing map takes a shortcut while a second branch computes a change. The block adds those two maps at corresponding positions.',
      figure:{
        alt:'A bicycle wheel feature map branches into an unchanged rim and a learned spoke map, then the two combine.',
        h:287,
        draw:(v,g)=>{
          const {text,circle,path,arrow,line}=g;
          const wheel=(x,y,rim,spokes)=>{
            let out=circle(x,y,39,'#fff',rim,5);
            if(spokes){
              for(let i=0;i<8;i++){
                const a=i*Math.PI/4;
                out+=line(x,y,x+35*Math.cos(a),y+35*Math.sin(a),'#6746ce',2.5);
              }
              out+=circle(x,y,6,'#6746ce');
            }
            return out;
          };
          return text(74,28,'Input map')+text(316,28,'Shortcut',23,'#00796e')+text(544,28,'Sum')+
            wheel(74,96,'#00796e',false)+g.flow(122,96,263,96,'#00796e')+wheel(316,96,'#00796e',false)+
            arrow(365,96,438,96,'#00796e')+path('M172 96 V205 H266','#6746ce',3)+
            arrow(240,205,269,205,'#6746ce')+wheel(316,205,'#e6ddff',true)+
            path('M364 205 H462 V128','#6746ce',3)+arrow(462,136,462,120,'#6746ce')+
            circle(462,96,19,'#e6ddff')+text(462,104,'+',26,'#6746ce')+
            arrow(485,96,499,96)+wheel(544,96,'#00796e',true)+text(309,272,'Learned change',22,'#6746ce');
        },
        note:'The wheel is a teaching illustration of the two paths in Figure 2.'
      }
    },
    {
      heading:'Change one feature value',
      text:'Zoom in on a position near a spoke. Say the input is 4 and the learned branch adds 2. The sum is 6. A change of −2 weakens the feature to 2, while zero lets the 4 through. The name **residual** refers to the difference between the desired output and what the block already has.',
      figure:{
        alt:'Three number lines show an input of four, a signed change and the resulting sum.',
        label:'Learned change',min:-4,max:4,step:1,value:2,h:248,
        draw:(v,g)=>{
          const {text,rect,circle,arrow,line}=g;
          const x=n=>210+n*47;
          let out='';
          [[48,4,'Input','#00796e'],[118,v,'Change','#6746ce'],[188,4+v,'Sum','#285db5']].forEach(([y,n,label,color],i)=>{
            const start=i===1?x(-4)+162:x(0);
            const shift=i===1?162:0;
            out+=text(112,y+7,label,23,color,650,'end')+line(start,y,i===1?x(4)+shift:x(8),y,'#d8d5e6',3);
            for(let j=i===1?-4:0;j<=(i===1?4:8);j+=2){
              out+=line(x(j)+shift,y-5,x(j)+shift,y+5,'#8f8ba4',2);
            }
            const px=x(n)+shift;
            out+=circle(px,y,9,color)+text(px,y+30,String(n),21,color,700);
            if(i===2&&v!==0)out+=arrow(x(4),y-19,px,y-19,color,2.5);
          });
          return out;
        },
        note:'Toy numbers for one position in one feature channel. Set the change to zero to preserve the input.',
        readout:v=>`4 + (${v}) = ${4+v}`
      },
      aside:{
        title:'What is the shortcut adding?',
        formula:'y = F(x) + x',
        body:'Here x is the input map, F is the learned branch and y is the sum before the activation, which clips negative values in this block. Addition pairs elements at the same position and channel. When shapes differ, a projection can reshape the shortcut to match.',
        ref:'Section 3.2, Equations 1–2'
      }
    },
    {
      heading:'Give extra layers a way to keep the signal',
      text:'A deeper plain network could in principle copy the shallower network and make its extra layers pass inputs unchanged. In practice, fitting that copying operation through several layers proved difficult. An identity shortcut copies its input directly. If a positive feature already works, a residual block can leave it alone by learning a change near zero. Stack several blocks and each can make its own correction.',
      figure:{
        alt:'A positive wheel feature crosses three residual blocks. Later blocks temporarily add one and then subtract one.',
        label:'Blocks applied',min:0,max:3,step:1,value:2,h:222,
        draw:(v,g)=>{
          const {text,rect,circle,path,arrow,line}=g;
          const values=[4,4,5,4], changes=['+0','+1','−1'];
          let out=text(66,37,'Input',23,'#00796e')+text(319,37,'Each block adds its change',25);
          for(let i=0;i<4;i++){
            const x=66+i*167, active=i<=v, color=active?'#00796e':'#b6b1c7';
            if(i<3){
              out+=arrow(x+25,114,x+140,114,active&&i<v?'#00796e':'#c9c5d6');
              out+=path(`M${x+30} 108 Q${x+84} 54 ${x+137} 108`,active&&i<v?'#6746ce':'#d8d5e6',2.5);
              out+=text(x+84,76,changes[i],22,i<v?'#6746ce':'#6d6880');
            }
            out+=circle(x,114,24,active?'#c8f2e6':'#f3f1f8',color,2)+text(x,122,String(values[i]),25,active?'#00796e':'#6d6880',700);
            if(i>0)out+=text(x,174,`Block ${i}`,22,active?'#202238':'#6d6880');
            if(i===v)out+=circle(x,199,4,'#6746ce');
          }
          return out;
        },
        note:'Toy feature values. Each block reads the previous block’s output.',
        readout:v=>`Current feature value: ${[4,4,5,4][v]}`
      }
    },
    {
      heading:'What happened when the authors added layers?',
      text:'The authors trained models to choose an image label on ImageNet. In **Table 2**, top-1 error is the share of validation images whose most likely label was wrong. Going from 18 to 34 layers raised plain-network error from 27.94% to 28.54%, but lowered residual-network error from 27.88% to 25.03%. These shortcuts added no learned parameters.',
      after:'Figure 4 also shows worse training error in the deeper plain network. That matters because a model that merely overfits would tend to do better on its training images. The experiment shows that shortcuts helped optimization here. The benefit of another block depends on the network and training setup.',
      figure:{
        alt:'A dot plot of top-one ImageNet error shows the plain model worsening with depth and the residual model improving.',
        h:257,
        draw:(v,g)=>{
          const {text,line,circle,arrow}=g;
          const x=e=>179+(e-24)*77;
          let out=text(352,31,'ImageNet validation error',25);
          [24,25,26,27,28,29].forEach(e=>{
            out+=line(x(e),63,x(e),202,'#e0dcec',2)+text(x(e),232,`${e}%`,21,'#554f68');
          });
          [[105,'Plain',27.94,28.54,'#b52e62'],[172,'ResNet',27.88,25.03,'#00796e']].forEach(([y,label,a,b,c])=>{
            out+=text(29,y+7,label,23,c,700,'start')+line(x(a),y,x(b),y,c,3)+
              circle(x(a),y,8,'#fff',c,3)+circle(x(b),y,8,c)+text(x(b),y-16,b.toFixed(2),21,c);
          });
          return out;
        },
        note:'Table 2, 10-crop testing. Open dots show 18 layers and filled dots show 34 layers. Lower error is better.'
      }
    }
  ],
  check:{
    question:'A block receives a spoke feature of 5, but the desired value is 3. What should its learned branch return?',
    answer:'It should return −2 at that position. The shortcut carries 5, so adding the change gives 3.'
  }
}
