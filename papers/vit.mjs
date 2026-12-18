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
      text:'Draw a grid over a bird photograph, then read each row from left to right. A patch might contain the beak, part of a wing or only sky. ViT flattens the pixels in each square into a list and uses a learned conversion to make a **patch embedding**, a new list of numbers for the Transformer to process.\nViT applies the same conversion to every patch. The conversion gives the beak and wing numeric descriptions with the same length, even though their pixel contents differ. A 224 × 224 image yields 196 patch tokens when each patch is 16 × 16 pixels.',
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
      text:'Zoom in on a tiny grayscale patch near the bird’s wing. Its four pixels read 9, 2, 7, 1, row by row. For this toy model, take the difference between the two pixels in each row. That turns four intensities into two numbers, [7, 6]. The model now has a compact description of the patch’s horizontal changes.',
      figure:{
        alt:'A two-by-two grayscale patch is flattened into four numbers and mapped to a two-number patch embedding using differences.',
        h:237,
        draw:(v,g)=>{
          const {text,rect,flow}=g;
          let art=text(98,35,'Wing crop',24)+text(317,35,'Pixel list',24)+text(546,35,'Patch vector',24);
          const pixels=[9,2,7,1];
          pixels.forEach((n,i)=>{
            const x=42+(i%2)*55,y=62+Math.floor(i/2)*55;
            const c=26+21*n;
            art+=rect(x,y,53,53,'rgb('+c+','+c+','+c+')',4)+text(x+26,y+35,String(n),25,n<5?'#fff':'#202238');
          });
          art+=flow(159,117,213,117)+flow(415,117,461,117);
          art+=rect(225,86,184,63,'#dceaff',12)+text(317,127,'[9, 2, 7, 1]',26,'#285db5');
          art+=rect(471,86,150,63,'#e6ddff',12)+text(546,127,'[7, 6]',26,'#6746ce');
          return art+text(320,210,'Flatten rows, then apply a learned conversion',23);
        },
        note:'Toy numbers and a hand-set projection. Real ViT flattens every color channel and learns the coefficients.'
      },
      after:'A 16 × 16 RGB crop starts with 768 numbers, three per pixel. The paper’s ViT-Base maps that list to a 768-number embedding. The embedding can have the same length as the pixel list because the conversion’s job is to create a useful representation.'
    },
    {
      heading:'Tell the tokens where they came from',
      text:'A wing patch may look the same wherever it sits. To keep the layout available, ViT adds a learned **position embedding** to each patch embedding. For our wing, adding a toy position vector of [1, −2] to [7, 6] gives [8, 4]. Move identical pixels to another square and the patch description stays the same before the sum. A different position vector can change the numbers the Transformer receives.\n\nThe sequence also begins with a learned **class token**, an extra entry that can collect information about the entire image.',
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
      text:'A wing alone might be hard to identify. Through **self-attention**, a patch can draw information from distant patches, such as a beak across the image. Each patch can use different weights for the other positions.\nAttention turns those weights into a mixture of information from the patches. The model computes new weights for each image from the current token vectors. If the next photo has the beak on the other side, the beak may influence the wing from a different grid position.',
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
      text:'The class token starts as a learned list of numbers, with no pixels of its own. It goes through attention alongside the patches. In a toy update, give the wing a weight of 0.75 and the branch 0.25. If their value vectors are [4, 0] and [0, 2], the weighted mixture is [3, 0.5]. Think of those entries as bird-like and branch-like clues.',
      figure:{
        alt:'One weighted mixture adds 75 percent of a wing value vector and 25 percent of a branch value vector to illustrate a strong bird clue.',
        h:248,
        draw:(v,g)=>{
          const {text,rect,arrow,path}=g;
          let art=text(135,37,'Patch values',23)+text(360,37,'Weighted shares',23)+text(553,37,'Class mixture',23);
          [[73,'Wing [4, 0]','75%','[3, 0]','#285db5','#dceaff'],[159,'Branch [0, 2]','25%','[0, 0.5]','#00796e','#c8f2e6']].forEach(([y,patch,w,share,ink,fill])=>{
            art+=rect(28,y-13,194,52,fill,11)+text(125,y+21,patch,24,ink);
            art+=arrow(228,y+13,307,y+13,ink,3)+text(268,y-3,w,21,ink);
            art+=rect(315,y-13,125,52,fill,11)+text(378,y+21,share,24,ink);
          });
          art+=path('M444 86 H473 V126 H478 M444 172 H473 V126','#6746ce',3);
          art+=rect(481,101,147,52,'#e6ddff',11)+text(555,135,'[3, 0.5]',25,'#6746ce');
          return art+text(319,232,'More weight on the wing in this attention update',23);
        },
        note:'Toy numbers for one attention mixture. Real ViT builds several mixtures in parallel and uses further processing before classification.'
      },
      after:'A final classifier converts the updated class token into one score for each label. If “bird” scores highest, the model predicts bird. During pre-training, labeled images teach the patch conversion, attention layers and classifier together. To transfer to a new labeling task, the authors fine-tune the encoder with a new classifier. When someone submits a new image, those learned weights stay fixed.'
    },
    {
      heading:'Scale changed the comparison',
      text:'In **Table 2**, ViT-L/16 reached 87.76% top-1 ImageNet accuracy after pre-training on JFT-300M. BiT-L, a convolutional model pre-trained on the same dataset, reached 87.54%. ViT-L/16 pre-trained on the smaller public ImageNet-21k dataset reached 85.30%. Figure 3 shows that after pre-training on the standard, smaller ImageNet dataset, larger ViTs trailed smaller ViTs.\nIn these experiments, model size paid off with enough training data. The paper also reports that the two JFT runs in this comparison used different amounts of pre-training compute. ViT-L/16 used about 680 TPUv3 core-days, and BiT-L used about 9,900. A core-day is one TPU core running for a day.',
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
  takeaway:'ViT treats image patches as tokens and lets a class token gather evidence from across the image before choosing a label.',
  check:{
    question:'If you move identical wing pixels to another grid square, can ViT receive a different token vector for them?',
    answer:'Yes. The pixel conversion gives them the same patch embedding. The new square contributes a different position embedding, so the summed input can change.'
  }
}
