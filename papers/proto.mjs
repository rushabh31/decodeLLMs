export default {
  id: 'proto',
  title: 'Prototypical Networks for Few-shot Learning',
  authors: 'Jake Snell et al.',
  source: 'https://arxiv.org/abs/1703.05175',
  year: 2017,
  intro: 'You have a handful of labeled shells and a new specimen. Can two well-chosen points on a map tell you which label fits?',
  sections: [
    {
      heading: 'Turn each shell into a point',
      text: 'A museum volunteer has a few labeled fan shells and a few labeled spiral shells. These are the **support examples**. A trained neural network turns each image into an **embedding**, a list of numbers that acts like coordinates. Nearby embeddings should represent shells the model can recognize as similar. For each label, average its coordinates to get one representative point. The paper calls that point a **prototype**.',
      figure: {
        alt: 'Labeled fan and spiral shells are mapped to two groups, each with a diamond marking its prototype.',
        h: 249,
        draw: (_,g)=>{
          const {text,path,rect,circle,flow,line}=g;
          const fan=(x,y)=>path('M'+(x-30)+' '+(y-6)+'q29-41 60 0l-25 28h-10Z','#6746ce',3,'#e6ddff')
            +line(x-16,y-10,x-3,y+17,'#6746ce',2)+line(x+16,y-10,x+3,y+17,'#6746ce',2)
            +line(x,y-17,x,y+16,'#6746ce',2);
          const spiral=(x,y)=>circle(x,y,25,'#c8f2e6','#00796e',3)
            +path('M'+(x+24)+' '+y+'q0 28-29 16q-23-13-5-29q19-14 22 5q3 12-9 11q-8 0-8-7','#00796e',3);
          const diamond=(x,y,c)=>path('M'+x+' '+(y-12)+'l12 12-12 12-12-12Z',c,2,c);
          return rect(21,29,196,176,'#f5f3ff',12)+fan(54,87)+fan(118,84)+fan(182,87)
            +spiral(54,156)+spiral(118,157)+spiral(182,156)
            +flow(234,114,306,114)
            +rect(326,29,294,176,'#f6f8fb',12)
            +circle(387,68,7,'#6746ce')+circle(422,97,7,'#6746ce')+circle(386,119,7,'#6746ce')
            +circle(513,102,7,'#00796e')+circle(546,157,7,'#00796e')+circle(570,131,7,'#00796e')
            +diamond(398,95,'#6746ce')+diamond(543,130,'#00796e')
            +text(117,232,'Labeled shells',23)+text(477,232,'Embedding map',23);
        },
        note: 'Toy shell images and embeddings. Each shell becomes one circle. The diamonds mark each group’s average position.'
      }
    },
    {
      heading: 'Find the average position',
      text: 'Imagine the first fan shells land at horizontal positions 0, 2 and 4 on a toy map. Their prototype lands at 2. Add another fan shell at 6 and the center shifts to 3. The prototype has one coordinate for each feature. Averaging every coordinate gives a point that minimizes the total squared distance to its examples. With a single support example, the prototype sits exactly at that example.',
      figure: {
        alt: 'Adding support examples at positions zero, two, four and six shifts their mean from zero to three.',
        label: 'Fan support examples', min: 1, max: 4, step: 1, value: 3, h: 249,
        draw: (v,g)=>{
          const {text,circle,line,rect,path}=g;
          const x=a=>75+81*a;
          const center=x(v-1);
          let svg=text(320,33,'Fan shell coordinates',23)
            +rect(34,55,570,111,'#f3eeff',12)+line(75,133,561,133,'#a9a0bd',2);
          for(let i=0;i<=6;i++) svg+=line(x(i),130,x(i),142,'#686982',2)+text(x(i),198,String(i),21);
          for(let i=0;i<4;i++) svg+=circle(x(i*2),88,12,i<v?'#6746ce':'#ddd5f4');
          return svg+line(center,105,center,155,'#00796e',2)
            +path('M'+center+' 144l13 13-13 13-13-13Z','#00796e',2,'#00796e')
            +text(320,233,'Prototype coordinate   '+(v-1),23,'#00796e');
        },
        readout: v => 'The average coordinate is ' + (v-1) + '.',
        note: 'Toy one-dimensional embedding. Solid circles count toward the mean. The diamond marks that mean.'
      },
      aside: {
        title: 'Why use the mean?',
        formula: 'cₖ = (1 ÷ |Sₖ|) × Σᵢ f(xᵢ)',
        body: 'For label k, Sₖ is the set of support examples carrying that label. The function f gives the coordinates of each example. For squared Euclidean distance, the mean minimizes the sum of squared distances to those points.',
        ref: 'Equation 1 and Section 2.3'
      }
    },
    {
      heading: 'Give the query a label by distance',
      text: 'Now embed the unmarked shell, called the **query**, with the same network. Compare its squared straight-line distance to each prototype. The nearer label gets the higher score. Training practices this process in episodes. It chooses a few classes, builds prototypes from some examples, and checks predictions on different examples from those classes. Errors change the encoder so future prototypes work better with new labeled sets.',
      figure: {
        alt: 'A movable query is compared to prototypes at positions two and five. The nearest prototype determines the predicted label.',
        label: 'Query coordinate', min: 0, max: 7, step: .25, value: 4, h: 233,
        draw: (v,g)=>{
          const {text,circle,line,path}=g;
          const x=a=>68+72*a;
          const fan=(v-2)**2;
          const spiral=(v-5)**2;
          const diamond=(a,c)=>path('M'+x(a)+' 95l13 13-13 13-13-13Z',c,2,c);
          const connector=(a,y,c)=>path('M'+x(a)+' 125 V'+y+' H'+x(v)+' V125',c,2);
          return text(97,30,'Fan center',23,'#6746ce')+text(513,30,'Spiral center',23,'#00796e')
            +line(110,40,x(2),91,'#6746ce',2)+line(505,40,x(5),91,'#00796e',2)
            +line(68,108,572,108,'#c9c8d8',3)+diamond(2,'#6746ce')+diamond(5,'#00796e')
            +connector(2,155,'#6746ce')+connector(5,177,'#00796e')+circle(x(v),108,11,'#202238','#fff',2)
            +text(x(v),80,'Query',23)+text(167,222,'Fan   '+fan.toFixed(2),23,'#6746ce')
            +text(483,222,'Spiral   '+spiral.toFixed(2),23,'#00796e');
        },
        readout: v => v === 3.5 ? 'The query is equally close to both prototypes.' : 'Nearest prototype: ' + (v < 3.5 ? 'fan' : 'spiral') + '.',
        note: 'The two numbers are squared distances. This toy map has one coordinate so you can follow the calculation.'
      }
    },
    {
      heading: 'Compare accuracy when examples are scarce',
      text: 'In Table 2, the authors tested 600 miniImageNet episodes with five possible labels and five support photos per label. Prototypical Networks reached 68.20% accuracy, compared with 55.31% for Matching Networks with full-context embeddings. With one support photo per label the prototype method reached 49.42%. The authors also varied both the distance rule and the number of training classes. A single mean is most natural for a class whose examples form one compact group in the learned space.',
      figure: {
        alt: 'In five-way, five-shot miniImageNet episodes, the prototype model scored 68.20%, Matching Networks scored 55.31%, and chance is 20%.',
        h: 207,
        draw: (_,g)=>{
          const {text,rect}=g;
          let svg=text(20,27,'miniImageNet · 5-way, 5-shot',23,'#202238',650,'start');
          [['Prototypes',68.20,'#6746ce'],['Matching',55.31,'#285db5'],['Chance',20,'#686982']].forEach(([name,score,color],i)=>{
            const y=49+i*50;
            svg+=text(147,y+22,name,22,'#202238',600,'end')+rect(163,y,score*5.4,28,color,5)
              +text(173+score*5.4,y+23,score.toFixed(i===2?0:2)+'%',22,color,650,'start');
          });
          return svg;
        },
        note: 'Selected rows from Table 2 and the calculated 20% chance rate. The matching baseline used full-context embeddings.'
      }
    }
  ],
  check: {
    question: 'If a newly labeled fan shell lands far from the other fan shells, what happens to their prototype?',
    answer: 'The mean moves toward the new point. That changes the distance from every query to the fan prototype and can shift which label wins.'
  }
};
