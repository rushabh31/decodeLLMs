export default {
  id:'nerf',
  title:'NeRF: Representing Scenes as Neural Radiance Fields for View Synthesis',
  authors:'Ben Mildenhall et al.',
  source:'https://arxiv.org/abs/2003.08934v2',
  year:2020,
  intro:'Take photographs of a glossy mug from several angles. Could a computer make a credible picture from a spot where you never put the camera?',
  sections:[
    {
      heading:'Ask the scene how it looks from here',
      text:"A **neural radiance field**, or NeRF, is a learned description that answers questions about one scene. Give it a point in 3D, such as a spot on the mug’s rim, and a viewing direction, which tells it where the camera sees that point from.\nIt returns **density**, which controls how much light is blocked there, and a color for that viewing direction. A fixed spot on the mug has the same density from every angle. Its color can change when a bright reflection sweeps across it.\nImagine keeping your finger on the very same place on the blue rim while moving the camera. The camera position changes the viewing direction. A specular highlight can brighten that rim point in one view and leave it darker in the other, even though the scene geometry never moves.",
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
      text:"A pixel in the virtual camera looks out along a ray. NeRF samples points along that line and blends their colors from front to back. The original method uses a coarse network to find promising regions, then a fine network evaluates a denser set of samples there. An empty point contributes almost no color.\nA dense section of the mug contributes more and hides points behind it. At 55% opacity, the blue sample uses 55% of the pixel’s color budget. The orange sample uses three quarters of what remains, about 34%. The pale background fills the last 11%. Increase the blue opacity and watch the orange share shrink.\nThe order along the ray determines whose color reaches the pixel. At 55% front opacity, 45% of the weight is still available to everything behind it. The handle uses 0.75 × 0.45 of the original total, not three quarters of the original total immediately. Follow the shrinking orange block as the blue front wall becomes more opaque.",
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
      text:"Start with photographs and known camera **poses**, meaning each camera’s position and orientation. Pick a pixel in one photograph. Use its pose to send a ray through the same part of the mug, then render a guess for the pixel’s color. Compare the guess with the actual pixel.\n\nDo this for pixels from many views. Two cameras can see the same part of the mug, so the shared field must account for both. The network can give that location a different color by viewing direction, such as when the highlight is only visible from one pose. Choose a camera below and compare its own rendered pixel and photograph. The loss measures a pixel error, so the rendering calculation has to carry that feedback back to the contributing samples.\nThe known viewpoint converts a pixel on the image plane into a specific direction from the camera. Without that connection, the model would not know whether two bright areas in different photos belong to a common part of the mug. Aligning many rays against the same learned field turns separate flat images into constraints on one 3D description.",
      figure:{
        h:264,label:'Training camera to inspect',min:1,max:2,step:1,value:1,
        alt:'The highlighted camera ray touches the same mug surface location, and its rendered red value is compared with the corresponding photograph.',
        note:'Schematic of Figure 2 with toy red-channel values. The two views share the marked location and its density, but their colors can differ with viewing direction.',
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
      heading:'Turn a pixel mistake into a training signal',
      text:"Zoom in on the red component of our toy ray. With blue opacity at 55%, the blue sample supplies 0.55 × 44 red units. The orange sample contributes about 0.34 × 247, and the background contributes the rest. The total rounds to 134. If the photograph’s red value is 114, the difference is 20 and the squared error is 400.\nThe error changes when the foreground and background weights change. If the orange sample sends too much red through, a higher blue opacity can reduce the error for this ray. Changing the orange color could also help, but it may disagree with another photograph where that handle is plainly visible. Fitting many rays limits such one-pixel shortcuts.",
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
        note:'Teaching calculation with rounded 0–255 values and one color channel. The paper uses squared RGB differences across sampled rays.'
      },
      after:'In the real model, the rendering calculation tells us how each sample affects the final pixel. Training can trace a pixel error back through that calculation and adjust the network’s predicted densities and colors. The slider changes just one opacity so you can see its effect in isolation.'
    },
    {
      heading:'Spend more samples where surfaces matter',
      text:"Most of a ray might be empty air. NeRF first evaluates samples across the ray to estimate which parts contribute to the picture. It then draws more samples near the parts with high contribution, such as the mug’s rim, and uses the combined set to render a finer image. The actual locations vary from ray to ray.\nMove from the first pass to the second and notice the denser samples near candidate surfaces. A point can be dense and still get little new attention when earlier points already block its contribution. The sampler uses the estimated contribution weights, so it tends to spend extra work on surfaces that matter to the rendered pixel.",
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
        note:'Schematic sampling from Section 5.2. The precise sample positions and the two-pass budgets in the paper differ from this sketch.'
      },
      after:'The original method trains a separate coarse and fine network for each scene. Once it finishes training on the mug, a new camera position can send rays through the learned field with the weights fixed. The model estimates what that camera would see from the same scene.'
    },
    {
      heading:'Test on camera angles held back',
      text:"For eight realistic synthetic scenes, the authors used 100 training views and reserved 200 views per scene for testing. **Table 1** reports 31.01 dB for NeRF and 24.88 dB for LLFF on PSNR, a score that rises as pixel error falls. Results depended on setup and metric. For real forward-facing scenes, LLFF had the better LPIPS score, a measure based on visual features.\nTraining the original scene-specific networks typically took one to two days on a single V100 GPU. Table 2 shows that a field trained on only 25 input views reached 27.78 dB on the synthetic scenes, compared with 31.01 dB with 100 views. The quality depends in part on what the input cameras let the field learn.\nA held-out photograph from the same scene tests whether the learned field can predict a nearby camera it did not see during fitting. It does not test a different mug or altered lighting. Keep track of which images influenced the field and which only evaluate it, and use the score that matches the kind of error you care about.",
      figure:{
        h:280,label:'Held-out scene group',min:1,max:3,step:1,value:2,
        alt:'Three model points show test PSNR when switching among diffuse synthetic, realistic synthetic, and real forward-facing scenes.',
        note:'Table 1, exact PSNR values. Higher is better. The test images are withheld views. The horizontal scale starts at 20 dB.',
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
  takeaway:'NeRF learns a scene from photographs and renders a new view by blending learned colors along each camera ray.',
  check:{
    question:'Suppose an orange handle sits behind an almost opaque blue wall of the mug. Can the orange handle explain a bright orange pixel on that ray?',
    answer:"It can contribute very little. The blue wall uses almost all of the color budget before the ray reaches the handle. An orange pixel would require some orange color nearer the camera or enough transmission to see past the blue wall.\nIf the blue wall has opacity 0.98, only 0.02 of the ray weight remains for the orange handle and anything behind it. A bright orange pixel would be hard to explain with that hidden sample alone. The field would need visible orange closer to the camera, a different front color, or lower foreground opacity, consistent with evidence from other views."
  }
}
