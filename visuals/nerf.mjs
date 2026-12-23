export default [
  {
    section:1,refs:[['3',6]],label:'Virtual view angle',min:-45,max:45,step:5,value:20,h:237,
    alt:'Two marked scene positions remain fixed while a moving camera sees different colored reflections.',
    note:"Invented scene illustrating Figure 3’s two fixed world locations. Rotate the camera and follow the glint while the mug’s geometry stays fixed.",
    draw(v,g){
      const {text,rect,circle,path,line}=g;const t=v*Math.PI/180,x=156+103*Math.sin(t),y=92+86*Math.cos(t),shine=470+v*.8;
      let out=text(154,32,'Probe locations',24)+text(488,32,'Changed appearance',24)+path('M48 138 Q155 242 261 138','#c0b3dc',3);
      out+=path('M72 106 h171 l-35 18 H102Z','#a05424',3,'#ffe1bd')+line(155,103,155,49,'#946345',4)+
        circle(159,110,6,'#c34e0e')+circle(210,130,6,'#285db5')+line(x,y,159,110,'#c34e0e',2)+line(x,y,210,130,'#285db5',2)+rect(x-15,y-9,30,18,'#6746ce',4);
      out+=rect(368,68,245,112,'#dceaff',12)+path('M390 113 H590 L556 137 H411Z','#bc5e2b',3,'#ffbc76')+
        path('M'+(shine-8)+' 123 h18','#fff',6)+path('M'+(518-v*.6)+' 154 h25','#fff',6);
      return out+text(486,220,'Same positions in the scene',22);
    },
    readout(v){return 'Camera at '+v+'°. The marked positions keep their density while the illustrative glints change.';}
  },
  {
    section:1,refs:[['7',18]],label:'Field output to trace',min:1,max:2,step:1,value:2,h:239,
    alt:'A position-only trunk predicts density, while a direction vector joins the position features on the color path.',
    note:"Figure 7 compresses eight position-processing layers into one group. The position shortcut enters mid-network and the view direction enters separately at the color branch.",
    draw(v,g){
      const {text,rect,path,arrow,flow}=g;
      const ca=v===1?'#00796e':'#a69bb8',cb=v===2?'#6746ce':'#a69bb8';
      let out=text(83,31,'Encoded x',22)+text(306,31,'Position trunk',24)+text(546,30,'Density σ',22,ca);
      out+=rect(25,56,118,49,'#c8f2e6',8)+text(84,87,'(x, y, z)',22,'#00796e')+flow(148,80,214,80,'#00796e')+
        rect(222,57,168,48,'#edf8f5',9)+text(306,88,'8 × 256',22)+flow(400,80,483,80,ca)+rect(487,56,118,49,'#c8f2e6',8)+text(547,88,'σ ≥ 0',23,ca);
      out+=path('M83 106 V125 H310 V109','#00796e',2.6)+text(167,152,'Input shortcut',21,'#00796e');
      out+=path('M385 105 V170 H481',cb,3)+arrow(450,170,484,170,cb,3)+rect(488,147,120,52,'#e6ddff',10)+text(548,180,'RGB',23,cb)+
        rect(26,173,173,47,'#e6ddff',8)+text(112,204,'Encoded direction',20,cb)+arrow(203,195,481,179,cb,3);
      return out;
    },
    readout(v){return v===1?'Density uses position alone.':'Color uses a position feature vector together with the encoded viewing direction.';}
  },
  {
    section:2,refs:[['2',5]],label:'Ray rendering step',min:1,max:3,step:1,value:2,h:211,
    alt:'Stratified points on a ray receive density and color, then contribute to one rendered pixel.',
    note:"Toy volume rendering after Equations 1–3. A rear sample can have high opacity and still contribute little because a near sample has consumed its transmittance.",
    draw(v,g){
      const {text,rect,arrow,circle,path}=g;
      let out=text(319,33,['Sample positions','Predict density and color','Blend one pixel'][v-1],24)+rect(30,90,47,40,'#6746ce',6)+circle(53,110,7,'#fff')+
        arrow(82,110,491,110,'#6746ce',3);
      const pal=['#e6ddff','#2c77a4','#f3bf75','#e6ddff'];
      [143,226,310,394].forEach((x,i)=>{
        out+=rect(x-39,68,77,79,'none',5,'#d8d0e6',1.5)+circle(x+Math.sin(i*2)*14,110,v>=2?[5,18,14,5][i]:6,v>=2?pal[i]:'#fff','#6746ce',2);
      });
      if(v===3)out+=rect(511,78,91,67,'#6b97a7',9,'#285db5',2)+text(556,175,'RGB pixel',22);
      return out;
    },
    readout(v){return ['Take one stratified sample per distance bin.','The network gives each sampled position a density and an RGB color.','Accumulate front-to-back weights to render the pixel.'][v-1];}
  },
  {
    section:3,refs:[['4',7]],label:'Fine-detail variant',min:1,max:3,step:1,value:1,h:250,
    alt:'A stylized reflective tread exposes the different effects of removing directional color and coordinate encoding.',
    note:"Schematic observations after Figure 4. Removing the coordinate encoding smooths the tread. Removing direction-dependent color changes reflections.",
    draw(v,g){
      const {text,rect,path}=g;
      const title=['Complete model','No view dependence','No position encoding'][v-1];
      let out=text(323,31,title,25)+rect(79,59,482,126,'#8ea5c5',48,'#285db5',3);
      for(let i=0;i<10;i++){
        const x=124+43*i;
        out+=path('M'+x+' 76 l-29 94',v===3?'#9fb4d2':'#3b608b',v===3?11:7);
      }
      if(v!==2)out+=path('M220 75 Q292 111 285 178','#fff',v===3?15:8);
      return out+text(320,229,['Sharp tread and light streak','Directional light streak disappears','Geometry and texture soften'][v-1],23);
    },
    readout(v){return ['The full model keeps the thin grooves and a view-dependent bright reflection.','Removing view dependence makes consistent geometry possible but loses the directional reflection.','Removing positional encoding makes fine spatial details harder to fit.'][v-1];}
  },
  {
    section:4,refs:[],label:'Sampling pass',min:1,max:2,step:1,value:1,h:218,
    alt:'The coarse and fine passes select points along the same ray, with more points in a high-weight region on the fine pass.',
    note:"Toy coarse weights 0.10, 0.30, 0.10 normalize to 20%, 60%, 20%. Toggle to the fine sampling view to see where new evaluations concentrate.",
    draw(v,g){
      const {text,rect,line,circle}=g;
      let out=text(319,32,v===1?'Coarse weights':'Additional samples',24)+line(42,132,601,132,'#6746ce',3);
      const xs=[[121],[315],[505]],f=[[93,146],[251,279,306,328,354,376],[487,531]];
      [121,315,505].forEach((x,i)=>{
        const w=[.2,.6,.2][i];
        out+=rect(x-75,126-w*99,150,w*99,'#e6ddff',4)+text(x,62,(v===1?[.10,.30,.10][i].toFixed(2):Math.round(w*100)+'%'),22,'#6746ce');
        xs[i].forEach(p=>{out+=circle(p,132,6,'#6746ce');});
        if(v===2)f[i].forEach(p=>{out+=circle(p,132,5,'#00796e','#fff',1);});
      });
      return out+text(320,194,v===1?'One illustrative sample per bin':'Fine pass reuses coarse points',22);
    },
    readout(v){return v===1?'The middle region has the highest raw coarse weight.':'Six of ten illustrative extra samples go to the middle region.';}
  },
  {
    section:5,refs:[],label:'Ablation to compare',min:1,max:4,step:1,value:1,h:225,
    alt:'The full model’s PSNR is compared with an ablation or a smaller set of training views.',
    note:"Exact PSNR from Table 2, with a zero baseline. The 25-view row changes the input evidence, and the other shown ablations change the rendering model.",
    draw(v,g){
      const {text,rect}=g;
      const [title,n]=[['No position encoding',28.77],['No view dependence',27.66],['No hierarchical sampling',30.06],['Only 25 views',27.78]][v-1];
      let out=text(324,32,'Realistic synthetic PSNR',25);
      [[71,'Full model',31.01,'#00796e'],[143,title,n,'#6746ce']].forEach(([y,s,a,c])=>{
        out+=text(245,y+23,s,20,c,650,'end')+rect(260,y,9.3*a,28,c,6)+text(270+9.3*a,y+23,a.toFixed(2),21,c,700,'start');
      });
      return out;
    },
    readout(v){const n=[28.77,27.66,30.06,27.78][v-1];return 'Complete model 31.01 dB. Selected variant '+n.toFixed(2)+' dB, a drop of '+(31.01-n).toFixed(2)+' dB.';}
  },
  {
    section:6,refs:[['1',2]],label:'Novel-view demonstration stage',min:1,max:3,step:1,value:1,h:240,
    alt:'A toy object is seen by several input cameras and then along a ray from a different virtual camera.',
    note:"Tabletop schematic after Figure 1. Move from source poses to a new location and trace the rays used to build its view.",
    draw(v,g){
      const {text,rect,circle,path,line,arrow}=g;
      const [title,sub]=[['Fit from known views','Photos record the object from several angles'],['Query the continuous field','Samples give density and directional color'],['Render the new view','A new camera reads a pixel along each ray']][v-1];
      let out=text(322,32,title,25)+path('M123 140 Q266 220 403 140','#b7a8d7',2.5);
      out+=rect(216,93,112,57,'#ffe1bd',11,'#c34e0e',3)+rect(245,64,60,43,'#c8f2e6',9,'#00796e',3)+circle(243,147,16,'#eef3ff','#285db5',3)+circle(304,147,16,'#eef3ff','#285db5',3);
      [126,268,410].forEach((x,i)=>{
        const y=[147,187,147][i];out+=rect(x-18,y-11,36,23,i===v-1?'#6746ce':'#dcd5ea',4);
        if(i===v-1)out+=arrow(x,y-12,273,104,'#6746ce',3);
      });
      if(v>1)[0,1,2].forEach(i=>{out+=circle(286+i*(v===2?1:28),118+i*7,4,'#00796e');});
      if(v===3)out+=rect(465,106,100,66,'#e6edfa',8,'#285db5',3)+text(515,145,'New view',19,'#285db5');
      return out+text(320,227,sub,22);
    },
    readout(v){return ['Several known cameras constrain the same scene.','Use the fitted function to query positions and camera directions.','Composite color along rays to show the object from a held-out viewpoint.'][v-1];}
  },
  {
    section:6,refs:[['5',11],['6',12],['8',22]],label:'Held-out scene type',min:1,max:3,step:1,value:1,h:259,
    alt:'Select a synthetic rigging, a real fern, or a diffuse pedestal to see schematic comparison details and an exact test-set PSNR.',
    note:"Sketches after Figures 5, 6 and 8. The PSNR comes from the corresponding dataset mean in Table 1.",
    draw(v,g){
      const {text,rect,path,line}=g;
      const [title,feature,psnr]=[['Realistic synthetic','Thin ship rigging','31.01'],['Real forward-facing','Fern leaf edges','26.50'],['Diffuse synthetic','Pedestal outline','40.15']][v-1];
      let out=text(325,34,title,24);
      [174,464].forEach((x,i)=>{
        const c=i?'#00796e':'#285db5';out+=rect(x-119,53,238,136,'#edf5fa',13);
        if(v===1){
          out+=path('M'+(x-68)+' 154 h138 l-30 17 h-75 Z',c,3,'#c8e1f5');
          out+=line(x,76,x,155,c,3)+line(x-38,102,x+48,102,c,2);
          for(let k=-2;k<=2;k++)if(i||k!==1)out+=line(x,x%2?83:78,x+k*28,154,c,1.6);
        }
        if(v===2){
          out+=line(x,172,x+9,71,c,3);
          for(let k=0;k<5;k++){
            const y=90+k*15,j=i?0:4;
            out+=path('M'+x+' '+y+' q-20 -18 -63 '+(-7+j)+' q35 20 63 7 M'+x+' '+y+' q22 -18 60 '+(-13+j)+' q-33 20 -60 13',c,2.5,i?'#c8f2e6':'#dceaff');
          }
        }
        if(v===3)out+=path('M'+(x-62)+' 170 h124 v-14 h-18 l-12 -63 h-64 l-12 63 h-18 Z',c,3,'#dceaff');
        out+=text(x,216,i?'Detail highlighted':'Held-out view',22,c);
      });
      return out+text(320,248,feature+' · '+psnr+' dB',23);
    },
    readout(v){return ['Realistic synthetic: Figure 5 highlights ship rigging and other fine detail. NeRF averages 31.01 dB.','Real scenes: Figure 6 highlights fern edges and occluded details. NeRF averages 26.50 dB.','Diffuse synthetic: Figure 8 shows simple objects with many input views. NeRF averages 40.15 dB.'][v-1];}
  },
  {
    section:3,refs:[],h:277,label:'Position along a rim stripe (%)',min:0,max:100,step:5,value:35,
    alt:'A point slides along the mug rim and selects values on a slow sine feature and a faster sine feature.',
    note:"Equation 4 toy encoding. Compare how far the slow and fast sine components move when the coordinate changes. The complete encoding also supplies cosine components.",
    draw(v,g){
      const {text,line,path,circle}=g;
      let out=text(320,31,'Nearby positions, different wave cues',24);const x=t=>143+4.37*t;
      [[100,1,'Slow','#285db5'],[191,8,'Fast','#6746ce']].forEach(([y,a,label,c])=>{
        out+=text(117,y+6,label,22,c,650,'end')+line(x(0),y,x(100),y,'#ddd4eb',2);
        let d='';
        for(let i=0;i<=100;i++)d+=(i?'L':'M')+x(i)+' '+(y-31*Math.sin(a*Math.PI*i/100));
        out+=path(d,c,3)+line(x(v),y-35,x(v),y+35,'#b4a9c9',2)+circle(x(v),y-31*Math.sin(a*Math.PI*v/100),7,c,'#fff',2);
      });
      return out+text(368,254,'Position along the rim →',22);
    },
    readout(v){const x=v/100;return 'At '+v+'% of the rim segment, the slow feature is '+Math.sin(Math.PI*x).toFixed(2)+' and the faster feature is '+Math.sin(8*Math.PI*x).toFixed(2)+'.';}
  }
];
