export default {
  id:'vit',
  title:'An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale',
  authors:'Alexey Dosovitskiy et al.',
  source:'https://arxiv.org/abs/2010.11929v2',
  year:2020,
  intro:"A square of the bird’s wing gives one entry in a list. The Vision Transformer reads such squares, keeps track of where they came from and gathers cues to name the picture.",
  sections:[
    {
      heading:"How many tokens does one picture supply?",
      text:"Take a picture 224 tiny squares, called pixels, across and 224 down. Cut it into patches of 16 pixels on each side. Fourteen fit across and fourteen fit down, so the picture gives 196 patches. Read them row by row. Turn the color values of each patch into a list and use the same learned mixing rule on each list to give it a new row of numbers. This row is a **patch embedding**. It is one entry in the list the program reads, also called a token.\nHalve the width and height of each patch and twice as many fit across and down. The comparison step now has four times as many patches to read.",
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
        note:"Change the size of each square and count how many fit into the bird picture. There will be one more row later for the final label.",
        readout:v=>{
          const p=[32,16,8][v-1],n=224/p;
          return `${p} × ${p} pixels per patch · ${n*n} patch tokens`;
        }
      },
      aside:{
        title:'What does cutting the patch size in half cost?',
        formula:'N = H × W / P²',
        body:"For height H, width W and patch side P, count (H/P)(W/P) patches when the divisions are exact. Halving P multiplies the patch-only score grid by sixteen, because both its query and key axes grow by four.",
        ref:'Section 3.1, Equation 1'
      }
    },
    {
      heading:"What does the projection do with a wing?",
      text:"Use a small black-and-white patch with brightness numbers [9, 2] on top and [7, 1] below. Write the four numbers in order. Our made-up mixing rule, called a **projection**, subtracts the right number from the left number in each row. It gives [9 − 2, 7 − 1] = [7, 6]. Raising the top-right brightness reduces only the first result.\nThe real projection can use many kinds of features at once. A 16-by-16 patch with red, green and blue has 16 × 16 × 3 = 768 input numbers.",
      figure:{
        h:244,label:'Top-right pixel brightness',min:0,max:9,step:1,value:2,
        alt:'Changing the top-right pixel updates the flattened list and the first coordinate of the projected wing token.',
        note:"Four invented grayscale pixels and a two-coordinate projection. ViT uses learned projection weights.",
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
      after:"ViT-Base can map 768 patch inputs to 768 output coordinates. The point of that step is to change the representation, even when the number of coordinates is the same."
    },
    {
      heading:"How do identical wing pixels keep their location?",
      text:"For our wing embedding [7, 6], add a learned row representing its grid square. At the illustrated position, take [1, −2], giving [8, 4]. Copy identical pixels elsewhere and the projection still returns [7, 6]. The position row can change and send a different sum into the first block.\nBefore all 196 patch entries comes an extra **class token**. It starts as a learned row with no pixels of its own. The encoder can update that row using the picture.",
      figure:{
        h:260,label:'Position of the same wing patch',min:1,max:4,step:1,value:3,
        alt:'An identical wing patch moves across a two-by-two grid, and a different position vector changes its input token.',
        note:"Invented position rows added coordinate by coordinate. The projected wing contents stay fixed.",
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
      heading:"When can the wing read the beak?",
      text:"The model makes a **query**, a row describing what clue a patch is looking for. It compares that query with **keys**, rows describing possible clues at all the patch positions, including its own. The query for the wing can weight a beak located far away in the image. A request from the sky can put weight elsewhere. Apply those shares to the value rows and add them, giving each position an image-dependent mixture.\nSwap which patch supplies the query. The scene hasn’t changed, but the receiving row and its pattern of weights change. The drawings illustrate possible links rather than recording a particular head.",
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
        note:"Invented connection strengths. A square can compare clues with any other square in the picture, including itself.",
        readout:v=>`Reading from the ${['beak','wing','branch'][v-1]} patch`
      }
    },
    {
      heading:"What goes into the category scores?",
      text:"Follow the class token through one invented mixture. It gives the wing 0.75 and the branch 0.25. Multiply the wing value [4, 0] by 0.75 to get [3, 0]. The branch value [0, 2] contributes [0, 0.5]. The sum [3, 0.5] enters the class update as one head’s result. Later blocks can mix and refine the evidence again.\nThe classifier reads the final class row to give a score to each image category. In training the label’s loss updates the projection, encoder and classifier. The paper transfers the encoder to other tasks by fine-tuning it with a new head.",
      figure:{
        h:244,label:'Attention share on the wing (%)',min:0,max:100,step:5,value:75,
        alt:'Shifting attention between the wing and branch changes their contributions to the vector sent to the class token.',
        note:"Invented two-patch mixture. Real ViT passes it through projections and adds residual updates inside its encoder blocks.",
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
      after:"A fresh photo supplies fresh squares and different clues about which squares belong together. The rules for finding clues and choosing a label stay the same."
    },
    {
      heading:"When did scale pay off?",
      text:"Table 2 reports ImageNet top-1 accuracy of 87.76% for ViT-L/16 pretrained on JFT-300M, versus 87.54% for BiT-L pretrained on the same data. ViT-L/16 after pretraining on ImageNet-21k reaches 85.30%. Figure 3 shows larger ViTs trailing smaller ones when pretrained on the standard smaller ImageNet collection.\nThe two JFT architectures differ in more than accuracy. ViT-L/16 uses about 680 TPUv3 core-days and BiT-L about 9,900 for pretraining. A core-day measures one TPU core running for a day. These results compare the chosen models and training budgets, including different data size in the comparison between ViT checkpoints.",
      figure:{
        h:274,label:'Training comparison to highlight',min:1,max:3,step:1,value:3,
        alt:'A dot plot highlights the result for ViT-L/16 trained on ImageNet-21k or JFT-300M, or the BiT-L comparison.',
        note:"Reported Table 2 mean classification accuracy over three fine-tuning runs. The horizontal range is 85–89%.",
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
  takeaway:"ViT turns small picture squares into a list that still records their positions. It compares the pieces and gathers useful clues into an entry for the final picture label.",
  check:{
    question:"The same wing patch, projected as [7, 6], goes from a square with position row [1, −2] to one with [−1, 1]. What changes? Could a new attention score differ even though every wing pixel stayed the same?",
    answer:"The projection remains [7, 6]. The combined rows change from [8, 4] to [6, 7]. The query and key projections see that different input, so a match involving the wing can change."
  }
}
