export default {
  id: 'proto',
  title: 'Prototypical Networks for Few-shot Learning',
  authors: 'Jake Snell et al.',
  source: 'https://arxiv.org/abs/1703.05175v2',
  year: 2017,
  intro: 'You have a handful of labeled shells and a new specimen. Can two well-chosen points on a map tell you which label fits?',
  sections: [
    {
      heading: 'Turn each shell into a point',
      text: 'The museum volunteer has a few labeled fan shells and spiral shells. To label an unfamiliar shell, she might compare it with the typical fan and the typical spiral. A **prototypical network** turns that idea into a calculation. It embeds every example in a map and uses the average position of each labeled group as its prototype.\nAn **embedding** is a list of coordinates predicted by a trained neural network. Those coordinates can place similar shells close together even when the raw photographs differ in brightness or orientation. The labeled examples that build these centers are called the **support set**.',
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
      text: 'Shrink the map to one number for now. Three fan shells land at 0, 2 and 4, so the fan center is (0 + 2 + 4) ÷ 3 = 2. If you add a fan shell at 6, the center moves to 3.\nThe average can fall where there is no actual shell. If the map has more coordinates, average each coordinate separately. If you have only one labeled shell of a class, its own position becomes the prototype.',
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
      text: 'Use the same network to embed the unmarked shell, called the **query**. Suppose its coordinate is 4, the fan prototype is at 2 and the spiral prototype is at 5. The query is 2 units from fan and 1 from spiral. That makes their squared straight-line distances 4 and 1. The smallest distance belongs to spiral, so spiral gets the stronger match.\nTry moving the query to 3.5. It is now 1.5 units from both prototypes. The query did not change either center. It only changed how far it was from them.',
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
      heading: 'Turn distances into class probabilities',
      text: 'Leave the query at 4. Its squared distances are 4 to the fan center at 2 and 1 to the spiral center at 5. Prototypical Networks put a minus sign in front of each distance so closer centers get larger scores.\nThen they use **softmax**. Exponentiate −4 and −1, and divide each result by their sum. This gives the fan class about 5% and the spiral class about 95%. Move the query halfway between the centers and the two scores tie.',
      figure: {
        alt: 'Two bars display class probabilities from a softmax over negative squared distances as the query slides across the embedding map.',
        label: 'Query position for scoring', min: 2, max: 5, step: .25, value: 4, h: 217,
        draw: (v,g)=>{
          const {text,rect}=g;
          const d=[(v-2)**2,(v-5)**2], a=Math.exp(-d[0]), b=Math.exp(-d[1]);
          let svg=text(320,33,'The closer center gets a larger share',23);
          [['Fan',a/(a+b),'#6746ce','#e6ddff'],['Spiral',b/(a+b),'#00796e','#c8f2e6']].forEach(([name,p,c,bg],i)=>{
            const y=61+i*61;
            svg+=text(119,y+25,name,23,c,650,'end')+rect(143,y,346,33,bg,6)
              +rect(143,y,346*p,33,c,6)+text(510,y+25,(p*100).toFixed(1)+'%',23,c,650,'start');
          });
          return svg+text(320,205,'Query coordinate: '+v,22);
        },
        readout: v => 'Fan distance squared ' + ((v-2)**2).toFixed(2) + ' · Spiral distance squared ' + ((v-5)**2).toFixed(2),
        note: 'Toy probabilities from Equation 2. At the default position, exp(−4) is about 0.018 and exp(−1) is about 0.368.'
      },
      after: 'The classifier does one comparison per class. It averages the support coordinates ahead of time, so extra shells of a class change its center instead of adding separate votes.'
    },
    {
      heading: 'Teach the encoder with hidden answers',
      text: 'Where does the embedding map come from? Training picks a few known categories. It uses some labeled photos to make prototypes and saves other labeled photos as practice queries. If a fan query gets only 5% for the fan label, the training error is large. Adjusting the shared encoder can change where both the query and the support examples land. Repeating these small puzzles teaches a map in which support means help predict the labels of fresh examples.',
      figure: {
        alt: 'A known fan query initially falls nearer spirals. A toy improved embedding puts it closer to fan examples.',
        h: 227,
        draw: (_,g)=>{
          const {text,circle,rect,path,flow}=g;
          const diamond=(x,y,c)=>path('M'+x+' '+(y-9)+'l9 9-9 9-9-9Z',c,2,c);
          const panel=(x,queryX)=>rect(x,52,264,113,'#f5f3fb',12)
            +circle(x+40,98,6,'#6746ce')+circle(x+91,122,6,'#6746ce')+diamond(x+66,110,'#6746ce')
            +circle(x+163,99,6,'#00796e')+circle(x+222,121,6,'#00796e')+diamond(x+192,110,'#00796e')
            +circle(x+queryX,132,10,'#202238','#fff',2);
          return text(151,31,'Wrong neighbor',23)+panel(19,176)+flow(292,111,345,111)
            +text(489,31,'Better embedding',23)+panel(357,85)
            +circle(219,198,8,'#202238')+text(235,205,'Known fan query',23,'#202238',600,'start');
        },
        note: 'Toy sketch of a training effect. Both support and query embeddings are recalculated by the updated encoder.'
      },
      after: 'For a new shell collection, keep the trained encoder fixed and compute fresh centers from that collection’s labeled photos. The volunteer can introduce an unseen class by providing examples of it. No permanent classifier weight is needed for that class.'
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
  takeaway: 'A prototypical network learns a map where the nearest class center gives a useful guess for an unfamiliar example.',
  check: {
    question: 'The query sits at 4 and the spiral center is at 5. Fan supports sit at 0, 2 and 4. If a fourth fan support lands at 8, does the predicted class change?',
    answer: 'Yes. The new fan center is (0 + 2 + 4 + 8) ÷ 4 = 3.5. That is half a unit away from the query. The spiral center is still one unit away, so fan wins.'
  }
};
