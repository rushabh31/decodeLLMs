export default {
  id:'vit',
  title:'An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale',
  authors:'Alexey Dosovitskiy et al.',
  source:'https://arxiv.org/abs/2010.11929v2',
  year:2020,
  intro:'A language Transformer reads a row of tokens. What would that row look like if the input were a photograph of a bird?',
  sections:[
    {
      heading:'Cut the photograph into a row',
      text:"Draw a grid over a bird photograph, then read each row from left to right. A patch might contain the beak, part of a wing or only sky. ViT flattens the pixels in each square into a list and uses a learned conversion to make a **patch embedding**, a new list of numbers for the Transformer to process.\nViT applies the same conversion to every patch. The conversion gives the beak and wing numeric descriptions with the same length, even though their pixel contents differ. A 224 × 224 image yields 196 patch tokens when each patch is 16 × 16 pixels.\nA color patch contains a list of red, green, and blue values. A projection learns how to combine those values into coordinates useful for recognizing patterns. At 224 pixels across, dividing by 16 gives 14 patches on a side, so the 196-tile result is counting positions before the extra class token.",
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
      heading:'Follow four pixels into one token',
      text:"Zoom in on a tiny grayscale patch near the bird’s wing. Its four pixels read 9, 2, 7, 1, row by row. For this toy model, take the difference between the two pixels in each row. That turns four intensities into two numbers, [7, 6]. The model now has a compact description of the patch’s horizontal changes.\nOnly the first difference changes when you move the brightness of the top-right pixel. The calculation in the other row still uses 7 − 1 = 6. This projection emphasizes one kind of contrast in each row. A real learned projection can combine pixels in both rows and across colors.",
      figure:{
        h:244,label:'Top-right pixel brightness',min:0,max:9,step:1,value:2,
        alt:'Changing the top-right pixel updates the flattened list and the first coordinate of the projected wing token.',
        note:'Toy linear projection. The first output is the top-left value minus top-right. The second output is the bottom-left minus bottom-right.',
        draw(v,g){
          const {text,rect,flow}=g,vals=[9,v,7,1];
          let out=text(98,35,'Wing crop',24)+text(317,35,'Pixel list',24)+text(545,35,'Patch vector',24);
          vals.forEach((n,i)=>{
            const x=42+(i%2)*55,y=62+Math.floor(i/2)*55,c=26+21*n;
            out+=rect(x,y,53,53,'rgb('+c+','+c+','+c+')',4,i===1?'#6141c8':'none',3)+text(x+26,y+34,String(n),24,n<5?'#fff':'#202238');
          });
          out+=flow(157,117,211,117)+flow(414,117,459,117)+
            rect(225,86,184,63,'#dceaff',12)+text(317,126,'[9, '+v+', 7, 1]',25,'#285db5')+
            rect(471,86,150,63,'#e6ddff',12)+text(545,126,'['+(9-v)+', 6]',25,'#6746ce');
          return out+text(320,213,'Subtract within each image row',23);
        },
        readout(v){return 'The pixel list is [9, '+v+', 7, 1]. Subtracting within each row gives ['+(9-v)+', 6]. Only the first coordinate moves.';}
      },
      after:'A 16 × 16 RGB crop starts with 768 numbers, three per pixel. The paper’s ViT-Base maps that list to a 768-number embedding. The embedding can have the same length as the pixel list because the conversion’s job is to create a useful representation.'
    },
    {
      heading:'Tell the tokens where they came from',
      text:"A wing patch may look the same wherever it sits. To keep the layout available, ViT adds a learned **position embedding** to each patch embedding. For our wing, adding a toy position vector of [1, −2] to [7, 6] gives [8, 4]. Move identical pixels to another square and the patch description stays the same before the sum. A different position vector can change the numbers the Transformer receives.\n\nThe sequence also begins with a learned **class token**, an extra entry that can collect information about the entire image.\nThe added vectors let the first attention layer compute different scores for identical pixel content in different places. The numbers [8, 4] contain both the content and the first position in one representation. They can interact later when the model needs to distinguish a wing near a beak from a similar pattern lower in the picture.",
      figure:{
        h:260,label:'Position of the same wing patch',min:1,max:4,step:1,value:3,
        alt:'An identical wing patch moves across a two-by-two grid, and a different position vector changes its input token.',
        note:'Toy position vectors. The wing patch projection stays [7, 6] in this separate example. ViT adds learned position vectors and includes a separate class token.',
        draw(v,g){
          const {text,rect,path,flow}=g;const [a,b]=[[0,2],[-2,1],[1,-2],[2,0]][v-1];
          let out=text(125,33,'Move the wing',24)+text(438,33,'What the encoder receives',24);
          for(let i=0;i<4;i++){
            const x=49+i%2*75,y=60+Math.floor(i/2)*72,on=i===v-1;
            out+=rect(x,y,70,68,on?'#dceaff':'#f3eff8',6,on?'#6141c8':'none',3)+text(x+11,y+22,String(i+1),18,on?'#6141c8':'#61667a');
            if(on)out+=path('M'+(x+15)+' '+(y+48)+' q14 -24 45 -25 q-9 23 -45 25Z','#285db5',3,'#9dc8ec');
          }
          out+=flow(208,126,263,126)+rect(278,68,326,66,'#e6ddff',8)+text(441,110,'[7, 6] + ['+a+', '+b+']',25,'#6746ce')+
            rect(278,152,326,51,'#c8f2e6',8)+text(441,185,'['+(7+a)+', '+(6+b)+']',26,'#00796e');
          return out+text(320,240,'Same pixels, new position vector',22);
        },
        readout(v){const [a,b]=[[0,2],[-2,1],[1,-2],[2,0]][v-1];return 'Grid position '+v+' adds ['+a+', '+b+'] to [7, 6], giving ['+(7+a)+', '+(6+b)+'].';}
      }
    },
    {
      heading:'Connect a wing to a distant clue',
      text:"A wing alone might be hard to identify. Through **self-attention**, a patch can draw information from distant patches, such as a beak across the image. Each patch can use different weights for the other positions.\nAttention turns those weights into a mixture of information from the patches. The model computes new weights for each image from the current token vectors. If the next photo has the beak on the other side, the beak may influence the wing from a different grid position.\nAttention links depend on the contents of the patches. A query from the wing can give a strong score to a compatible beak, and another query from a sky patch can produce different weights for the same positions. The model uses a mixture of feature vectors, so mixed clues can go beyond recognizing either patch independently.",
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
      heading:'Read the image from the class token',
      text:"The class token starts as a learned list of numbers, with no pixels of its own. It goes through attention alongside the patches. In a toy update, give the wing a weight of 0.75 and the branch 0.25. If their value vectors are [4, 0] and [0, 2], the weighted mixture is [3, 0.5]. Think of those entries as bird-like and branch-like clues.\nApply the two weights by coordinate. The wing contributes three in the first coordinate. The branch contributes half in the second. In the complete model the class token receives an update in each block and gradually changes according to the image. The final head reads its resulting numbers to produce category scores.",
      figure:{
        h:244,label:'Attention share on the wing (%)',min:0,max:100,step:5,value:75,
        alt:'Shifting attention between the wing and branch changes their contributions to the vector sent to the class token.',
        note:'Toy two-patch calculation. The branch receives any share the wing does not use. Real ViT also has learned projections, multiple heads, and residual updates.',
        draw(v,g){
          const {text,rect,arrow}=g,w=v/100,a=(4*w).toFixed(1),b=(2*(1-w)).toFixed(1);
          let out=text(126,34,'Fixed patch values',23)+text(475,34,'Weighted contributions',23);
          [[76,'Wing [4, 0]',w,'['+a+', 0]','#285db5','#dceaff'],[142,'Branch [0, 2]',1-w,'[0, '+b+']','#00796e','#c8f2e6']].forEach(([y,s,p,num,c,fill])=>{
            out+=rect(32,y-20,185,48,fill,8)+text(124,y+11,s,22,c)+arrow(225,y+3,326,y+3,c,1.5+6*p)+
              text(275,y-10,Math.round(p*100)+'%',20,c)+rect(345,y-20,254,48,fill,8)+text(471,y+11,num,23,c);
          });
          return out+text(320,221,'Add the vectors → ['+a+', '+b+']',24,'#6746ce');
        },
        readout(v){return v+'% wing and '+(100-v)+'% branch produce a mixture of ['+(.04*v).toFixed(1)+', '+(2-.02*v).toFixed(1)+'].';}
      },
      after:'A final classifier converts the updated class token into one score for each label. If “bird” scores highest, the model predicts bird. During pre-training, labeled images teach the patch conversion, attention layers and classifier together. To transfer to a new labeling task, the authors fine-tune the encoder with a new classifier. When someone submits a new image, those learned weights stay fixed.'
    },
    {
      heading:'Scale changed the comparison',
      text:"In **Table 2**, ViT-L/16 reached 87.76% top-1 ImageNet accuracy after pre-training on JFT-300M. BiT-L, a convolutional model pre-trained on the same dataset, reached 87.54%. ViT-L/16 pre-trained on the smaller public ImageNet-21k dataset reached 85.30%. Figure 3 shows that after pre-training on the standard, smaller ImageNet dataset, larger ViTs trailed smaller ViTs.\nIn these experiments, model size paid off with enough training data. The paper also reports that the two JFT runs in this comparison used different amounts of pre-training compute. ViT-L/16 used about 680 TPUv3 core-days, and BiT-L used about 9,900. A core-day is one TPU core running for a day.\nSeparate the ViT checkpoint trained on ImageNet-21k from the ViT checkpoint trained on JFT. That comparison changes how much and what kind of data the model saw before adapting to the final task. Then compare the ViT and BiT models trained on JFT, where model design and training compute both differ.",
      figure:{
        h:274,label:'Training comparison to highlight',min:1,max:3,step:1,value:3,
        alt:'A dot plot highlights the result for ViT-L/16 trained on ImageNet-21k or JFT-300M, or the BiT-L comparison.',
        note:'Table 2, means over three fine-tuning runs. I21k means ImageNet-21k. The horizontal scale focuses on 85% to 89%.',
        draw(v,g){
          const {text,line,circle}=g,x=q=>242+(q-85)*85;
          let out=text(331,32,'ImageNet top-1 accuracy',25);
          [85,86,87,88,89].forEach(q=>{out+=line(x(q),58,x(q),210,'#e3dcef',2)+text(x(q),247,q+'%',21,'#554f68');});
          [[86,'ViT-L/16 · I21k',85.30,'#6746ce'],[136,'BiT-L · JFT',87.54,'#b52e62'],[186,'ViT-L/16 · JFT',87.76,'#00796e']].forEach(([y,label,q,c],i)=>{
            if(v===i+1)out+=circle(x(q),y,15,'none',c,2.5);
            out+=text(220,y+7,label,22,c,650,'end')+circle(x(q),y,7,c)+text(x(q)+22,y+7,q.toFixed(2),21,c,700,'start');
          });
          return out;
        },
        readout(v){return ['ViT-L/16 with ImageNet-21k pre-training reaches 85.30%.','BiT-L with JFT-300M pre-training reaches 87.54%.','ViT-L/16 with JFT-300M pre-training reaches 87.76%.'][v-1];}
      }
    }
  ],
  takeaway:'ViT treats image patches as tokens and lets a class token gather evidence from across the image before choosing a label.',
  check:{
    question:'If you move identical wing pixels to another grid square, can ViT receive a different token vector for them?',
    answer:"Yes. The pixel conversion gives them the same patch embedding. The new square contributes a different position embedding, so the summed input can change.\nIf one location adds [1, −2] to [7, 6], it sends [8, 4]. Another location can add a different position vector to the same [7, 6]. Moving a patch can therefore change attention scores even though the projected pixels before that addition are identical."
  }
}
