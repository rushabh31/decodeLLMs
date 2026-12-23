export default {
  id:'nerf',
  title:'NeRF: Representing Scenes as Neural Radiance Fields for View Synthesis',
  authors:'Ben Mildenhall et al.',
  source:'https://arxiv.org/abs/2003.08934v2',
  year:2020,
  intro:"Move an imaginary camera around a mug without moving the mug itself. The handle can disappear, and a shiny point on the rim can change color. NeRF learns both effects from views of the same scene.",
  sections:[
    {
      heading:"What does one point give back?",
      text:"Pick one spot on the blue rim. Give the model the spot’s position and the direction the camera sees it from. The model returns a **density**, which affects how strongly material at this point blocks the view of points behind it. That number depends on the spot. The returned color depends on the viewing direction too. The spot can therefore stay on the rim while a reflection looks brighter at one angle. This learned description is called a **neural radiance field**.",
      figure:{
        alt:'Camera positions circle a mug. Moving the virtual camera changes the rendered mug’s perspective and reflection.',
        label:'Camera angle',min:-45,max:45,step:5,value:20,h:255,
        draw:(v,g)=>{
          const {text,rect,circle,path,line,arrow}=g;
          const angle=v*Math.PI/180,cx=162+113*Math.sin(angle),cy=65+106*Math.cos(angle);
          let out=text(154,28,'Camera positions',24)+text(491,28,'Resulting view',24)+
            path('M63 125 Q163 235 262 125','#c7bfdc',3)+
            circle(162,94,31,'#dceaff','#285db5',3)+circle(162,94,22,'#fff','#8ab3e9',2)+
            path('M188 76 C219 52 227 87 193 102','#285db5',4);
          out+=line(cx,cy,162,94,'#6746ce',2.5)+circle(162,94,5,'#6746ce');
          [-45,0,45].forEach(a=>{
            const th=a*Math.PI/180;
            out+=circle(162+113*Math.sin(th),65+106*Math.cos(th),6,'#ae9adf');
          });
          out+=rect(cx-17,cy-12,34,24,'#6746ce',5)+circle(cx,cy,5,'#fff')+
            arrow(285,129,349,129,'#6746ce')+rect(373,45,239,168,'#eef4ff',17);
          const h=542-v*0.27,glint=482+v*.71;
          out+=path(`M${h} 95 C${h+52} 73 ${h+61} 141 ${h-2} 150`,'#285db5',10)+
            path('M421 86 L426 167 Q477 198 549 167 L553 86Z','#285db5',2.5,'#83b3ed')+
            `<ellipse cx="487" cy="86" rx="66" ry="16" fill="#dceaff" stroke="#285db5" stroke-width="3"/>`+
            path(`M${glint} 109 Q${glint+8} 135 ${glint+3} 166`,'#ffffff',8);
          return out+text(159,226,'Fixed scene',22,'#285db5')+text(492,244,'Reflection shifts',22,'#285db5');
        },
        note:"Invented mug and highlight for Figure 3. Changing direction changes color at the marked point.",
        readout:v=>`Virtual camera angle: ${v}°`
      }
    },
    {
      heading:"What gets through the front wall?",
      text:"Draw a line from the camera through one tiny square of the new picture. This line is a **ray**. In the made-up scene it meets the blue wall, the orange handle and the background in that order. If the wall claims 55% of the color mixture, 45% remains. The handle takes 75% of what remains, or 0.75 × 0.45 ≈ 34% of the original mixture. The background gets the last 11%.\nMake the wall more opaque. The handle itself stays orange. It supplies less color to the picture because less of the mixture reaches it.",
      figure:{
        alt:'A ray crosses a blue sample in front of an orange sample. Increasing blue opacity raises its contribution to the final pixel.',
        label:'Front sample opacity (%)',min:0,max:100,step:5,value:55,h:282,
        draw:(v,g)=>{
          const {text,rect,circle,line,arrow}=g;
          const a=v/100, weights=[a,(1-a)*.75,(1-a)*.25];
          const colors=[[44,119,164],[247,166,73],[239,234,249]];
          const rgb=colors[0].map((_,i)=>Math.round(weights.reduce((s,w,j)=>s+w*colors[j][i],0)));
          const ink=['#2c77a4','#f7a649','#efeaf9'];
          let out=text(147,36,'Along one ray',24)+text(504,36,'Rendered pixel',23)+
            rect(35,85,43,39,'#6746ce',7)+circle(58,104,7,'#fff')+
            arrow(83,104,393,104,'#6746ce',3)+
            circle(119,104,5,'#fff','#a398be',2)+circle(214,104,5,'#fff','#a398be',2)+
            circle(329,104,5,'#fff','#a398be',2)+
            circle(166,104,22,`rgba(44,119,164,${a})`,'#2c77a4',3)+
            circle(270,104,22,'#f7a649','#a84912',3)+
            rect(451,58,105,92,`rgb(${rgb.join(',')})`,13,'#827a9d',2)+
            text(166,156,'Blue',22,'#285db5')+text(270,156,'Orange',22,'#a84912');
          let x=39;
          weights.forEach((w,i)=>{
            if(w>0)out+=rect(x,210,560*w,22,ink[i],1);
            x+=560*w;
          });
          return out+text(320,193,'Share of the final color',23)+text(320,266,'Blue · Orange · Background',22);
        },
        note:"The picture follows one line of sight. The handle always blocks 75% of what gets through the wall. The pale background supplies the rest of the color.",
        readout:v=>`Blue ${v}% · Orange ${((100-v)*.75).toFixed(1)}% · Background ${((100-v)*.25).toFixed(1)}%`
      },
      aside:{
        title:'What determines a sample’s share?',
        formula:'wᵢ = Tᵢ × [1 − exp(−σᵢ × δᵢ)]',
        body:"For density σᵢ over an interval δᵢ, the opacity is 1 − exp(−σᵢδᵢ). Multiply by the transmittance Tᵢ from earlier intervals to get that sample’s weight. The weighted colors add to the rendered pixel.",
        ref:'Section 4, Equation 3'
      }
    },
    {
      heading:"How do photographs constrain a single field?",
      text:"Each training photo has a known **pose**, its camera position and orientation. Use that camera to place a ray for a chosen pixel, query the field and blend the colors. Camera A’s invented ray renders red 134 while its photo reads 114. Camera B predicts 168 and sees 172. Both can encounter the marked rim location from different directions. Shared density must account for both, while the color can depend on direction.\nRepeat across pixels and camera poses. One network has to learn a field that explains each ray’s observed pixel.",
      figure:{
        h:264,label:'Training camera to inspect',min:1,max:2,step:1,value:1,
        alt:'The highlighted camera ray touches the same mug surface location, and its rendered red value is compared with the corresponding photograph.',
        note:"Toy red measurements for two camera poses. Figure 2 traces pixel supervision through the rendered ray.",
        draw(v,g){
          const {text,rect,circle,path,line}=g;
          const i=v-1, obs=[114,172][i], pred=[134,168][i],delta=pred-obs,color=i===0?'#6746ce':'#00796e';
          let out=text(320,32,'One shared field, two cameras',24);
          [[88,'Photo A'],[552,'Photo B']].forEach(([x,s],k)=>{
            const c=k===i?color:'#bbb2cc';out+=rect(x-42,70,84,51,k===i?'#e6ddff':'#f4f1f7',8,c,2)+circle(x,95,10,c)+text(x,158,s,21,k===i?color:'#61667a');
            if(k===i)out+=g.flow(k===0?139:497,96,k===0?293:347,109,color);
          });
          out+=circle(321,109,45,'#edf4ff','#285db5',3)+path('M358 93 Q403 72 393 112 Q388 125 362 130','#285db5',3)+circle(321,109,8,color);
          out+=text(177,200,'Rendered '+pred,23,'#6746ce')+text(458,200,'Observed '+obs,23,'#00796e')+
            text(320,247,'Rendered − observed = '+delta,24,delta?'#b52e62':'#00796e');
          return out;
        },
        readout(v){return v===1?'Camera A predicts red 134 and the photo shows 114. Its residual is +20.':'Camera B predicts red 168 and the photo shows 172. Its residual is −4. Both rays touch the same scene location.';}
      }
    },
    {
      heading:"What gives the renderer a gradient?",
      text:"At 55% wall opacity, the toy red contribution is 0.55 × 44 from blue, 0.3375 × 247 from orange and 0.1125 × 239 from the background. They sum to about 134.45, rounded to 134 in this display. Against red 114 from the photo, the rounded difference is +20 and its square is 400.\nIncrease wall opacity to let less orange through. That can bring this pixel closer to the photograph. Another view can hold the field accountable for the orange handle’s brightness, so we can’t generally solve every error by changing one sample in isolation.",
      figure:{
        alt:'A rendered red channel is compared with the measured value of 114. Moving the opacity slider changes the rendered value and squared red error.',
        label:'Front sample opacity (%)',min:0,max:100,step:5,value:55,h:260,
        draw:(v,g)=>{
          const {text,rect,arrow,line,circle}=g;
          const p=v/100, red=Math.round(p*44+(1-p)*(.75*247+.25*239)), delta=red-114, err=delta*delta;
          let art=text(118,33,'Rendered red',23)+text(320,33,'Photo red',23)+text(525,33,'Squared error',23);
          art+=rect(44,68,149,77,'#f8e4ed',12)+rect(247,68,149,77,'#f8e4ed',12)+rect(450,68,149,77,'#e6ddff',12);
          art+=text(118,115,String(red),33,'#b52e62')+text(321,115,'114',33,'#b52e62')+text(524,115,String(err),32,'#6746ce');
          art+=text(221,114,'−',27)+arrow(410,106,439,106);
          const x=n=>83+474*n/255;
          art+=line(x(0),178,x(255),178,'#d9d0e6',3)+line(x(114),178,x(red),178,'#b52e62',5)+
            line(x(114),165,x(114),188,'#00796e',3)+circle(x(red),178,8,delta?'#b52e62':'#00796e','#fff',2);
          return art+text(321,236,delta===0?'This red channel matches.':'Red differs by '+Math.abs(delta)+' units.',24);
        },
        readout:v=>{
          const p=v/100, red=Math.round(p*44+(1-p)*245);
          return 'Rendered red '+red+' · squared error '+(red-114)**2;
        },
        note:"Invented 0–255 red values. This display rounds before comparing. The paper trains with squared differences across all three channels of sampled pixels."
      },
      after:"A small change in the guessed color or thickness makes a small, predictable change to the drawn pixel. That tells the program which way to change its guesses. The same scene description has to serve all the photos."
    },
    {
      heading:"Where is an extra sample worthwhile?",
      text:"The coarse pass evaluates points across the ray. Give more fine samples to intervals that contribute to the coarse color. A dense point hidden by an earlier opaque surface may get little weight because almost no light reaches it. The fine network renders using the combined coarse and extra sample locations.\nAdvance to the fine pass and look for extra samples near visible surfaces. An empty stretch of space needs relatively few evaluations when the coarse field already shows that it contributes little.",
      figure:{
        alt:'Two ray passes compare samples spaced across the whole view with a second pass adding samples near the mug surface.',
        label:'Ray pass',min:1,max:2,step:1,value:2,h:229,
        draw:(v,g)=>{
          const {text,rect,circle,path,arrow}=g;
          let art=text(320,32,v===1?'Coarse pass':'Coarse + additional samples',24);
          art+=rect(50,90,36,34,'#6746ce',7)+circle(67,107,6,'#fff')+arrow(93,107,604,107,'#6746ce',2.5);
          art+=path('M341 66 L346 160 Q390 182 438 160 L444 66Z','#285db5',3,'#dceaff');
          art+=path('M341 66 Q393 48 444 66 Q392 88 341 66Z','#285db5',3,'#fff');
          art+=path('M443 85 C475 70 479 128 442 135','#285db5',4);
          art+=g.line(96,107,597,107,'#6746ce',2.5);
          [126,181,236,291,346,401,456,511,566].forEach(x=>{art+=circle(x,107,5,'#fff','#6746ce',2);});
          if(v===2)[319,332,359,369,432,445].forEach(x=>{art+=circle(x,107,6,'#00796e','#fff',1.5);});
          return art+text(183,186,'Empty air',22)+text(395,207,'Mug surfaces',22,'#285db5');
        },
        readout:v=>v===1?'First, look along the whole ray.':'Then, spend extra samples near likely surfaces.',
        note:"Schematic coarse and fine rays for §5.2. The depicted positions and sample counts are invented."
      },
      after:"The original method trains two programs for each scene, one for the first pass and one for the more detailed pass. A new camera angle uses that same learned description and leaves its numbers alone."
    },
    {
      heading:"What did the held-out angles test?",
      text:"Each realistic synthetic scene supplies 100 training views and 200 test views. Table 1 reports NeRF at 31.01 dB PSNR versus LLFF at 24.88 dB on these scenes. Higher PSNR means smaller pixel error. For real forward-facing scenes LLFF scored better on LPIPS, a learned feature-based distance. These measures reward different properties of the output.\nTable 2 also compares 25 synthetic training views, where NeRF reaches 27.78 dB instead of 31.01 with 100. The original scene-specific training usually took one to two days on a V100 GPU. The test varies camera views of the same scenes, with geometry and lighting held fixed.",
      figure:{
        h:280,label:'Held-out scene group',min:1,max:3,step:1,value:2,
        alt:'Three model points show test PSNR when switching among diffuse synthetic, realistic synthetic, and real forward-facing scenes.',
        note:"Table 1 gives reported PSNR on withheld views. The graph starts its horizontal scale at 20 dB.",
        draw(v,g){
          const {text,line,circle}=g;
          const [title,values]=[['Diffuse synthetic',[33.20,34.38,40.15]],['Realistic synthetic',[22.26,24.88,31.01]],['Real forward-facing',[22.84,24.13,26.50]]][v-1],x=n=>148+(n-20)*19.7;
          let out=text(323,32,title,25);
          [20,25,30,35,40].forEach(n=>{out+=line(x(n),55,x(n),216,'#e5ddef',2)+text(x(n),251,String(n),20,'#61667a');});
          values.forEach((n,i)=>{
            const y=82+i*53,c=['#b52e62','#6746ce','#00796e'][i];
            out+=text(128,y+7,['SRN','LLFF','NeRF'][i],22,c,650,'end')+circle(x(n),y,8,c)+text(x(n)+14,y+7,n.toFixed(2),21,c,700,'start');
          });
          return out+text(353,274,'PSNR in decibels',20,'#61667a');
        },
        readout(v){return ['Diffuse synthetic: SRN 33.20, LLFF 34.38, NeRF 40.15 dB.','Realistic synthetic: SRN 22.26, LLFF 24.88, NeRF 31.01 dB.','Real forward-facing: SRN 22.84, LLFF 24.13, NeRF 26.50 dB. LLFF scored better on LPIPS.'][v-1];}
      }
    }
  ],
  takeaway:"NeRF learns a common description from photos with known camera positions. It builds a new view by mixing colors along each sightline, giving closer surfaces a chance to block what lies behind.",
  check:{
    question:"The blue wall is 98% opaque and the hidden orange handle is 75% opaque. What fraction of the final pixel can the handle contribute? What does that tell you if the target pixel is very orange?",
    answer:"The handle gets 0.75 × (1 − 0.98) = 0.015 of the pixel’s weight. The front wall supplies almost all the color. A bright orange target would call for more visible orange, perhaps a colored front sample or a less opaque wall, while still matching the other known views."
  }
}
