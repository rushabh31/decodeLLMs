export default {
  id:'nerf',
  title:'NeRF: Representing Scenes as Neural Radiance Fields for View Synthesis',
  authors:'Ben Mildenhall et al.',
  source:'https://arxiv.org/abs/2003.08934',
  year:2020,
  intro:'Take photographs of a glossy mug from several angles. Could a computer make a credible picture from a spot where you never put the camera?',
  sections:[
    {
      heading:'Ask the scene how it looks from here',
      text:'A **neural radiance field**, or NeRF, is a network that answers questions about one scene. Give it a point in 3D and a viewing direction. It returns **density**, which controls how much light is blocked there, and a color for that viewing direction. A fixed spot on the mug has the same density from every angle. Its color can change when a bright reflection sweeps across it.',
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
        note:'Schematic reflection on a glossy mug, illustrating the view-dependent color in Figure 3.',
        readout:v=>`Virtual camera angle: ${v}°`
      }
    },
    {
      heading:'Follow one pixel into the scene',
      text:'A pixel in the virtual camera looks out along a ray. NeRF samples points along that line and blends their colors from front to back. The authors sample broadly first, then take more samples in promising regions, such as near the mug’s surface. An empty point contributes almost no color. A dense section of the mug contributes more and hides points behind it. Increase the opacity of the blue sample and watch it cover the orange one.',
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
        note:'Toy ray, with orange opacity fixed at 75%. After both samples, whatever fraction remains comes from the pale background.',
        readout:v=>`Blue ${v}% · Orange ${((100-v)*.75).toFixed(1)}% · Background ${((100-v)*.25).toFixed(1)}%`
      },
      aside:{
        title:'What determines a sample’s share?',
        formula:'wᵢ = Tᵢ × [1 − exp(−σᵢ × δᵢ)]',
        body:'Density σᵢ times the distance to the next sample δᵢ determines the sample’s opacity. Transmittance Tᵢ is the fraction that gets through all earlier samples. Multiply opacity by transmittance to get this sample’s share of pixel color.',
        ref:'Section 4, Equation 3'
      }
    },
    {
      heading:'Learn from the photographs you took',
      text:'Start with photographs and known camera poses. For a training pixel, render a guess from the matching pose, compare its color with the photograph and adjust the same network. Repeating this across views constrains the density and color of the mug. The original method learns a separate field per scene. When the field is ready, a new virtual camera sends out its own rays.',
      figure:{
        alt:'Rays from two training cameras cross the same part of a scene. These rays connect rendered pixel guesses to observed photo colors.',
        h:208,
        draw:(v,g)=>{
          const {text,rect,circle,path,line,flow}=g;
          let out=rect(19,39,103,116,'#e6ddff',12)+rect(518,39,103,116,'#c8f2e6',12)+
            text(71,190,'Photo A',22,'#6746ce')+text(569,190,'Photo B',22,'#00796e')+
            path('M45 92 Q68 77 94 88 L89 132 Q68 147 51 133Z','#285db5',3,'#83b3ed')+
            path('M547 93 Q568 76 593 91 L591 130 Q567 145 549 132Z','#285db5',3,'#83b3ed')+
            flow(123,92,301,116,'#6746ce')+flow(517,98,339,116,'#00796e')+
            circle(320,117,50,'#edf4ff','#285db5',3)+circle(320,117,10,'#6746ce')+
            path('M363 97 Q411 74 399 111 Q391 135 367 132','#285db5',4);
          return out+text(320,40,'Shared field',24,'#285db5')+text(320,195,'Same region, two viewing directions',22);
        },
        note:'Figure 2 shows how comparing rendered and observed pixel colors supplies training feedback.'
      }
    },
    {
      heading:'Test on camera angles held back',
      text:'For eight realistic synthetic scenes, the authors used 100 training views and reserved 200 views per scene for testing. **Table 1** reports 31.01 dB for NeRF and 24.88 dB for LLFF on PSNR, a score that rises as pixel error falls. Results depended on setup and metric. For real forward-facing scenes, LLFF had the better LPIPS score, a measure based on visual features. Training the original scene-specific models also took hours.',
      figure:{
        alt:'Three points compare PSNR for SRN, LLFF and NeRF on held-out views of eight realistic synthetic scenes.',
        h:294,
        draw:(v,g)=>{
          const {text,line,circle}=g;
          const x=q=>153+(q-20)*35;
          let out=text(326,32,'Held-out synthetic views',25);
          [20,23,26,29,32].forEach(q=>{
            out+=line(x(q),58,x(q),215,'#e8e3f1',2)+text(x(q),243,String(q),21,'#554f68');
          });
          [[87,'SRN',22.26,'#b52e62'],[140,'LLFF',24.88,'#6746ce'],[193,'NeRF',31.01,'#00796e']].forEach(([y,label,q,c])=>{
            out+=text(127,y+7,label,22,c,700,'end')+circle(x(q),y,8,c)+text(x(q)+14,y+7,q.toFixed(2),21,c,700,'start');
          });
          return out+text(355,280,'PSNR in decibels',21,'#554f68');
        },
        note:'Table 1, realistic synthetic 360° scenes. This scale focuses on the reported range. Higher is better.'
      }
    }
  ],
  check:{
    question:'If a sample near the camera becomes almost opaque, what happens to the color contribution from samples farther down that ray?',
    answer:'Most of it disappears. Very little transmittance remains for the farther samples, even when those samples have strong colors.'
  }
}
