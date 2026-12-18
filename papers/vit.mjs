export default {
  id:'vit',
  title:'An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale',
  authors:'Alexey Dosovitskiy et al.',
  source:'https://arxiv.org/abs/2010.11929',
  year:2020,
  intro:'A language Transformer reads a row of tokens. What would that row look like if the input were a photograph of a bird?',
  sections:[
    {
      heading:'Cut the photograph into a row',
      text:'Draw a grid over a bird photograph, then read each row from left to right. A patch might contain the beak, part of a wing or only sky. ViT flattens the pixels in each square into a list and uses a learned conversion to make a **patch embedding**, a new list of numbers for the Transformer to process. ViT applies the same conversion to every patch, so the beak and wing get the same kind of numeric description. A 224 × 224 image yields 196 patch tokens when each patch is 16 × 16 pixels.',
      figure:{
        alt:'A bird illustration is divided into patches, with an adjustable grid and three example crops on the right.',
        label:'Patch size setting',min:1,max:3,step:1,value:2,h:286,
        draw:(v,g)=>{
          const {text,rect,circle,path,line,flow}=g;
          const p=[32,16,8][v-1],n=224/p;
          const bird=()=>rect(0,0,196,196,'#e5f2fc',0)+
            circle(156,38,21,'#fff0cf')+
            path('M-4 170 Q76 143 205 161','#966446',12)+
            path('M52 134 L31 124 85 90 127 109 105 136Z','#285db5',2.5,'#285db5')+
            path('M73 112 Q82 69 118 73 Q134 81 135 105 Q133 129 112 137 Q85 147 73 112Z','#00796e',2.5,'#83d0bf')+
            circle(124,80,24,'#c8f2e6','#00796e',2.5)+
            path('M94 98 Q109 82 123 104 Q113 124 94 122Z','#285db5',2,'#79a9e6')+
            path('M145 79 L165 87 144 94Z','#be5b22',1.5,'#ffbb73')+
            circle(133,76,4,'#202238')+path('M103 131 L105 154 M118 129 L121 154','#9f531e',3);
          const d=196/n;
          const coords=[[133,74],[103,111],[75,155]].map(([x,y])=>[Math.floor(x/d),Math.floor(y/d)]);
          let out=text(127,31,'Image patches',24)+text(479,31,'Three example crops',24)+
            '<g transform="translate(28 49)"><svg width="196" height="196" viewBox="0 0 196 196">'+bird();
          for(let i=1;i<n;i++){
            out+=line(i*d,0,i*d,196,'#7754b7',v===3?.65:1.15)+line(0,i*d,196,i*d,'#7754b7',v===3?.65:1.15);
          }
          coords.forEach(([a,b])=>{out+=rect(a*d,b*d,d,d,'none',0,'#6746ce',2.5);});
          out+='</svg></g>'+flow(237,147,319,147,'#6746ce');
          coords.forEach(([a,b],i)=>{
            const x=346+i*91;
            out+=`<svg x="${x}" y="100" width="72" height="72" viewBox="${a*d} ${b*d} ${d} ${d}">`+bird()+'</svg>'+
              rect(x,100,72,72,'none',0,'#6746ce',2);
          });
          return out+text(479,210,`${n} × ${n} = ${n*n} patches`,23,'#6746ce')+
            text(126,273,`${p} × ${p} px patches`,22);
        },
        note:'Teaching illustration. The three sample crops are shown before conversion to number lists.',
        readout:v=>{
          const p=[32,16,8][v-1],n=224/p;
          return `${p} × ${p} pixels per patch · ${n*n} patch tokens`;
        }
      },
      aside:{
        title:'What does cutting the patch size in half cost?',
        formula:'N = H × W / P²',
        body:'H and W are image dimensions and P is patch width in pixels, assuming the dimensions divide evenly. Halving P makes four times as many tokens. Full attention compares pairs of positions, so the number of patch-to-patch comparisons grows by a factor of sixteen.',
        ref:'Section 3.1, Equation 1'
      }
    },
    {
      heading:'Tell the tokens where they came from',
      text:'A wing patch may look the same wherever it sits. To keep the layout available, ViT adds a learned **position embedding** to each patch embedding. The sequence also begins with a learned **class token**, an extra entry that can collect information about the entire image. After the Transformer’s layers mix information across the sequence, the final class token is used to predict a label.',
      figure:{
        alt:'Four pieces of a small bird scene are numbered, copied into a row, and preceded by a class token.',
        h:221,
        draw:(v,g)=>{
          const {text,rect,circle,path,flow}=g;
          const tile=(x,y,i)=>{
            const ink=['#dceaff','#e7f8f4','#c8f2e6','#ffe1bd'][i];
            let t=rect(x,y,50,50,ink,6);
            if(i===0)t+=circle(x+15,y+14,8,'#fff8db');
            if(i===1)t+=circle(x+21,y+29,12,'#00796e')+path(`M${x+28} ${y+25} l12 5 -12 4Z`,'#c34e0e',2,'#ffbb73');
            if(i===2)t+=path(`M${x+8} ${y+28} q17 -24 36 -12 q-13 22 -36 12Z`,'#285db5',2,'#79a9e6');
            if(i===3)t+=path(`M${x+7} ${y+30} l35 -10`,'#966446',5);
            return t+circle(x+40,y+40,12,'#fff')+text(x+40,y+47,String(i+1),21,'#202238',700);
          };
          let out=text(85,32,'Patch grid',23)+text(425,32,'Token sequence',24);
          for(let i=0;i<4;i++){
            out+=tile(34+(i%2)*52,61+Math.floor(i/2)*52,i)+tile(335+i*68,88,i);
          }
          return out+flow(148,113,216,113)+rect(229,88,91,50,'#e6ddff',12)+
            text(274,120,'Class',22,'#6746ce')+text(461,181,'Positions travel with the crops',22);
        },
        note:'Figure 1 adds learned position vectors to patch embeddings and prepends a class token. Here numbers mark the patch positions.'
      }
    },
    {
      heading:'Connect a wing to a distant clue',
      text:'A wing alone might be hard to identify. Through **self-attention**, a patch can draw information from distant patches, such as a beak across the image. Each patch can use different weights for the other positions. The class token can gather clues from several patches, and several layers can refine the combined evidence before the label is chosen.',
      figure:{
        alt:'Select a patch in a small bird scene to see illustrative attention links from that patch to other patches.',
        label:'Patch to inspect',min:1,max:3,step:1,value:1,h:264,
        draw:(v,g)=>{
          const {text,rect,circle,path,line}=g;
          const pos=[[193,85],[98,164],[259,194]],
                names=['Beak','Wing','Branch'],
                weights=[[0,7,2],[8,0,4],[3,5,0]][v-1];
          let out=text(150,31,'Bird patches',24)+text(473,32,'Reading from',24)+
            rect(27,44,283,190,'#e7f3fd',12)+
            path('M43 203 Q165 211 294 190','#a47254',11)+
            path('M61 171 Q81 128 160 114 L178 151 Q112 199 61 171Z','#285db5',3,'#79a9e6')+
            path('M117 168 Q146 111 151 84 Q165 51 192 73 Q207 99 198 133 Q185 180 117 168Z','#00796e',3,'#a8e0d1')+
            path('M192 75 L225 85 197 98Z','#b85e26',2,'#ffbc76')+circle(187,78,4,'#202238');
          [98,169,240].forEach(x=>{out+=line(x,44,x,234,'#9487b3',1.4);});
          [108,171].forEach(y=>{out+=line(27,y,310,y,'#9487b3',1.4);});
          const [x,y]=pos[v-1];
          weights.forEach((w,i)=>{
            if(w>0){
              const [tx,ty]=pos[i];
              out+=path(`M${x} ${y} Q${(x+tx)/2+21} ${Math.min(y,ty)-30} ${tx} ${ty}`,'#6746ce',w*.7+1.1);
              out+=circle(tx,ty,6,'#e6ddff','#6746ce',2);
            }
          });
          out+=circle(x,y,10,'#6746ce','#fff',2)+text(473,78,names[v-1],27,'#6746ce');
          names.forEach((n,i)=>{
            const y=112+i*41;
            out+=text(450,y,n,22,'#202238',650,'end');
            if(weights[i])out+=rect(466,y-17,weights[i]*15,20,'#6746ce',5);
            else out+=text(472,y,'Selected',21,'#6746ce',650,'start');
          });
          return out+text(472,251,'Thicker lines carry more',22);
        },
        note:'Hand-set weights to show that a patch can use distant information. The real model also lets each patch attend to itself.',
        readout:v=>`Reading from the ${['beak','wing','branch'][v-1]} patch`
      }
    },
    {
      heading:'Scale changed the comparison',
      text:'In **Table 2**, ViT-L/16 reached 87.76% top-1 ImageNet accuracy after pre-training on JFT-300M. BiT-L, a convolutional model pre-trained on the same dataset, reached 87.54%. ViT-L/16 pre-trained on the smaller public ImageNet-21k dataset reached 85.30%. Figure 3 shows that after pre-training on the standard, smaller ImageNet dataset, larger ViTs trailed smaller ViTs. Model size paid off when the authors had enough training data.',
      figure:{
        alt:'A dot plot shows ImageNet top-one accuracy for ViT-L/16 with ImageNet-21k pre-training, BiT-L with JFT-300M and ViT-L/16 with JFT-300M.',
        h:254,
        draw:(v,g)=>{
          const {text,line,circle}=g;
          const x=q=>242+(q-85)*85;
          let out=text(331,32,'ImageNet top-1 accuracy',25);
          [85,86,87,88,89].forEach(q=>{
            out+=line(x(q),58,x(q),209,'#e3dcef',2)+text(x(q),238,`${q}%`,21,'#554f68');
          });
          [[85,'ViT-L/16 · I21k',85.3,'#6746ce'],[136,'BiT-L · JFT',87.54,'#b52e62'],[187,'ViT-L/16 · JFT',87.76,'#00796e']].forEach(([y,label,q,c])=>{
            out+=text(220,y+7,label,22,c,700,'end')+circle(x(q),y,8,c)+text(x(q)+13,y+7,q.toFixed(2),21,c,700,'start');
          });
          return out;
        },
        note:'Table 2, means over three fine-tuning runs. I21k means ImageNet-21k. The scale focuses on 85% to 89%.'
      }
    }
  ],
  check:{
    question:'At the same image resolution, what happens to the number of patch tokens if you switch from 32-pixel patches to 16-pixel patches?',
    answer:'It quadruples. Twice as many patches fit across the width and twice as many fit down the height.'
  }
}
