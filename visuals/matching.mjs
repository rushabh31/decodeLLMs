export default [
  {
    section:1,refs:[['1',2]],label:'Example to follow',min:1,max:3,step:1,value:1,h:244,
    alt:'A query is compared with three support images. The highlighted example’s attention weight flows to its studio label.',
    note:'Figure 1 traced an unlabeled image to weighted support labels. The tiles and weights here are illustrative.',
    draw:(v,g)=>{
      const {text,rect,path,circle,flow}=g;
      const rows=[['Reed A','0.30'],['Reed B','0.25'],['Cove A','0.45']];
      let svg=text(121,29,'Query',25)+text(329,29,'Support votes',24)+text(540,29,'Class total',24);
      svg+=rect(65,73,110,110,'#f1ecff',9)+path('M81 150q22-60 40 0m-1 0q17-40 39 0','#6746ce',4);
      rows.forEach(([name,w],i)=>{
        const y=62+i*62,chosen=v===i+1,c=i<2?'#6746ce':'#00796e';
        svg+=rect(248,y,161,48,chosen?'#e6ddff':'#f2eff7',9)
          +text(263,y+31,name,22,c,600,'start')+text(396,y+31,w,21,c,650,'end');
        if(chosen)svg+=flow(185,128,235,y+24,c)+flow(421,y+24,465,i<2?92:158,c);
      });
      return svg+text(541,101,'Reed 0.55',24,'#6746ce')+text(541,166,'Cove 0.45',24,'#00796e');
    },
    readout:v=>v===3?'Cove has the largest individual vote.':'This weight is added to the other Reed vote.'
  },
  {
    section:2,refs:[],label:'Context read',min:1,max:3,step:1,value:2,h:232,
    alt:'Three successive query states are linked to a support row, highlighting that each read revises the next state.',
    note:'Original schematic of Appendix A. The read emphasis illustrates a possible sequence and is not measured attention.',
    draw:(v,g)=>{
      const {text,rect,flow,path,circle}=g;
      let svg=text(320,26,'A query revisits its references',24);
      for(let i=0;i<3;i++){
        const x=113+207*i,active=v===i+1;
        svg+=rect(x-73,50,146,43,active?'#c8f2e6':'#eee8ff',7)+text(x,78,'Query state '+(i+1),22,active?'#00796e':'#4935a0');
        if(i<2)svg+=flow(x+78,72,x+122,72);
        svg+=circle(x,166,25,i===v-1?'#6746ce':'#ddd5f5')+text(x,174,['A','B','C'][i],23,i===v-1?'#fff':'#4935a0');
      }
      const x=113+207*(v-1),target=113+207*Math.floor(v/2);
      return svg+path('M'+x+' 103Q'+x+' 127 '+target+' 136','#00796e',3)+text(320,217,'Support features remain available',23);
    },
    readout:v=>['Start with the query image features.','Use a weighted read from the support features.','The refined state supplies the final comparison.'][v-1]
  },
  {
    section:3,refs:[],label:'Vote for the correct label (%)',min:5,max:95,step:5,value:25,h:210,
    alt:'A support-based prediction earns a larger log loss when its probability for the correct label is small.',
    note:'Toy values for the negative of Equation 2. A higher vote for the correct label decreases its negative log probability.',
    draw:(v,g)=>{
      const {text,rect,line}=g;
      const loss=-Math.log(v/100);
      return text(320,28,'How well did this practice query go?',24)
        +text(148,76,'Correct label',23,'#00796e')+rect(244,54,326,25,'#e1f0eb',6)+rect(244,54,3.26*v,25,'#00796e',6)
        +text(148,128,'Log loss',23,'#6746ce')+rect(244,106,326,25,'#eee8ff',6)+rect(244,106,108.7*loss,25,'#6746ce',6)
        +text(320,186,v+'% correct-label vote → '+loss.toFixed(2)+' loss',23);
    },
    readout:v=>'Negative log probability: '+(-Math.log(v/100)).toFixed(2)
  },
  {
    section:4,refs:[['2',6]],label:'Held-out image example',min:1,max:2,step:1,value:1,h:237,
    alt:'In a five-choice comparison, arrows show that Matching Networks and Inception can select different support images.',
    note:'Schematic of the two selected examples in Figure 2. The colored cards stand for support images, and preserve the original positions of the chosen references. Both examples use classes held out from training.',
    draw:(v,g)=>{
      const {text,rect,path,circle,flow}=g;
      const winner=v===1?4:0, baseline=v===1?1:3;
      const start=[135,210,285,360,435][winner];
      const other=[135,210,285,360,435][baseline];
      let svg=text(320,27,v===1?'Example 1 · select a reference':'Example 2 · select a reference',24)
        +rect(260,42,119,44,'#eee8ff',7)+text(319,71,'Query',23,'#6746ce');
      for(let i=0;i<5;i++){
        const x=135+75*i,bg=['#dceaff','#ffe1bd','#c8f2e6','#ffdeeb','#eee8ff'][i];
        svg+=rect(x-28,133,56,48,bg,7)+text(x,164,String(i+1),22);
      }
      return svg+flow(320,90,start,129,'#6746ce',3)+flow(320,90,other,129,'#b52e62',3)
        +text(175,219,'Matching Networks',22,'#6746ce')+text(474,219,'Inception baseline',22,'#b52e62');
    },
    readout:v=>v===1?'Matching Networks selects item 5. Inception selects item 2.':'Matching Networks selects item 1. Inception selects item 4.'
  },
  {
    section:4,refs:[],label:'ImageNet evaluation split',min:1,max:2,step:1,value:1,h:221,
    alt:'Switch between random held-out ImageNet categories and held-out dog breeds to see matching and Inception accuracies.',
    note:'Table 3 gives the held-out evaluations for the larger ImageNet study. Compare the measured split results behind the selected examples.',
    draw:(v,g)=>{
      const {text,rect}=g;
      const scores=v===1?[93.2,87.6]:[58.8,59.8];
      let svg=text(320,30,v===1?'Random held-out labels':'Held-out dog breeds',25);
      ['Matching','Inception'].forEach((name,i)=>{
        const y=65+55*i,c=i===0?'#6746ce':'#285db5';
        svg+=text(134,y+24,name,22,c,650,'end')+rect(151,y,350,29,'#efebf7',6)
          +rect(151,y,scores[i]*3.5,29,c,6)+text(615,y+24,scores[i]+'%',23,c,650,'end');
      });
      return svg+text(320,205,'Five-way, one-shot test accuracy',22);
    },
    readout:v=>v===1?'The matching model leads by 5.6 percentage points.':'The Inception features lead by 1.0 percentage point.'
  },
  {
    section:5,refs:[],label:'Support sentences per word',min:1,max:3,step:1,value:2,h:214,
    alt:'A blank in a toy query sentence is linked to daily contexts, with measured accuracy shown for one, two or three support examples.',
    note:'Original query sentence for the Penn Treebank task described in Section 4.1.3. The accuracy beneath it is the measured five-way result.',
    draw:(v,g)=>{
      const {text,rect,circle}=g;
      const score=[32.4,36.1,38.2][v-1];
      let svg=rect(36,38,568,58,'#eee8ff',9)+text(318,74,'The baker kneaded the ____',26,'#4935a0')
        +text(142,140,'Support examples',23,'#00796e');
      for(let i=0;i<3;i++)svg+=circle(295+54*i,131,14,i<v?'#00796e':'#c8f2e6');
      return svg+text(320,196,'Measured accuracy '+score+'%',25);
    },
    readout:v=>'Accuracy was '+[32.4,36.1,38.2][v-1]+'% across the paper’s test examples.'
  },
  {
    section:2,refs:[],label:'Attention weight on Reed’s feature (%)',min:0,max:100,step:5,value:75,h:277,
    alt:'Two reference feature vectors are scaled by complementary read weights, then added to form a query-context vector.',
    note:'Toy context read with reference features Reed [1, 0] and Cove [0, 1]. Both weights sum to one. This intermediate weighted sum refines the query; the classifier votes on labels afterward.',
    draw:(v,g)=>{
      const {text,rect,line,circle,arrow}=g;
      const x=438+v*.95,y=207-(100-v)*1.34;
      return text(320,30,'Read features from the support set',24)
        +text(130,88,'Reed [1, 0]',22,'#235cb4')+text(130,177,'Cove [0, 1]',22,'#00796e')
        +rect(47,101,165,26,'#dceaff',5)+rect(47,101,165*v/100,26,'#235cb4',5)
        +rect(47,190,165,26,'#c8f2e6',5)+rect(47,190,165*(100-v)/100,26,'#00796e',5)
        +arrow(226,120,333,139,'#235cb4')+arrow(226,199,333,145,'#00796e')
        +text(382,145,'Add',24,'#6141c8')+line(438,207,552,207,'#235cb4',2)+line(438,207,438,52,'#00796e',2)
        +line(438,207,x,y,'#6141c8',3)+circle(x,y,11,'#6141c8','white',2)
        +text(515,251,'Context vector',22,'#6141c8');
    },
    readout:v=>'Reed contributes ['+(v/100).toFixed(2)+', 0] and Cove contributes [0, '+(1-v/100).toFixed(2)+']. Their sum is the new context feature.'
  }
];
