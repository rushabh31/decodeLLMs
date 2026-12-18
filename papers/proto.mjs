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
      after:'Follow a single fan shell from its photo to its dot. The encoder is the part of the network that supplies the coordinates. A diamond marks the center computed from dots sharing a label. With one shell per class the dot and diamond coincide. Add more shells and the diamond can move even though the first shell has stayed put.',
      figure: {
        label: 'Shells to embed per class', min: 1, max: 3, step: 1, value: 3, h: 260,
        alt: 'Each labeled shell becomes a point. As more images enter each class, its diamond moves to the average of its visible points.',
        draw: (v,g) => {
          const {text,rect,circle,path,arrow}=g;
          const groups=[[[320,101],[344,166],[386,107]],[[504,91],[545,134],[480,158]]];
          const fan='M-20 10Q-38-12 0-20Q38-12 20 10L0 20Z M0 17l-17-23 M0 17l0-30 M0 17l17-23';
          const spiral='M-19 11q-10-27 13-30 24-2 25 17-1 15-17 14-10 0-7-10 3-7 10-4';
          let svg=text(101,27,'Support photos',23)+text(434,27,'Learned embedding',23)
            +rect(267,42,342,147,'#f6f5fb',9)+arrow(215,115,258,115,'#6141c8');
          groups.forEach((points,i)=>{
            const x=59+111*i,color=i===0?'#235cb4':'#6141c8';
            svg+=rect(x-44,66,88,79,i===0?'#dceaff':'#e6ddff',9)
              +'<g transform="translate('+x+' 106)">'+path(i===0?fan:spiral,color,3)+'</g>'
              +text(x,180,i===0?'Fan':'Spiral',23,color);
            const shown=points.slice(0,v);
            const [a,b]=shown.reduce(([a,b],[x,y])=>[a+x/v,b+y/v],[0,0]);
            shown.forEach(([x,y])=>{svg+=circle(x,y,9,color,'white',2);});
            svg+=path('M'+a+' '+(b-14)+'l14 14-14 14-14-14Z','#00796e',3,'none');
          });
          return svg+text(320,237,'Prototype = average point for one label',24,'#00796e');
        },
        readout: v => v===1?'With one support shell per class, the prototype sits on that shell’s point.':'The diamond moves to the average of the '+v+' points for its class.',
        note: 'Toy shell embeddings. Change the number of labeled examples. Circles mark shell embeddings and diamonds mark class means.'
      }
    },
    {
      heading: 'Find the average position',
      text: 'Shrink the map to one number for now. Three fan shells land at 0, 2 and 4, so the fan center is (0 + 2 + 4) ÷ 3 = 2. If you add a fan shell at 6, the center moves to 3.\nThe average can fall where there is no actual shell. If the map has more coordinates, average each coordinate separately. If you have only one labeled shell of a class, its own position becomes the prototype.',
      after:'Try the two-shell setting. The points at 0 and 2 average to 1, exactly between them. Now imagine those same shells also have a second coordinate, 3 and 7. That coordinate averages to 5, so the center on the wider map would be [1, 5]. We never had to choose one photograph as the ideal example.',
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
      after:'Notice the fan support at 4. It occupies the very same position as the query, yet the network picks spiral. The method asks how well the query matches each class center. If one unusual fan sits a long way from most of its relatives, that unusual example can lose out even on its own patch of the map.',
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
      after: 'The classifier does one comparison per class. It averages the support coordinates ahead of time, so extra shells of a class change its center instead of adding separate votes.\nUsing the rounded numbers in the picture, the spiral share is 0.368 ÷ (0.368 + 0.018), about 0.95. The denominator contains both candidates. If the volunteer adds a third class with a nearby prototype, the spiral share can shrink even though the spiral center and query stay exactly where they were.'
    },
    {
      heading: 'Teach the encoder with hidden answers',
      text: 'Where does the embedding map come from? Training picks a few known categories. It uses some labeled photos to make prototypes and saves other labeled photos as practice queries. If a fan query gets only 5% for the fan label, the training error is large.\nAdjusting the shared encoder can change where both the query and the support examples land. Repeating these small puzzles teaches a map in which support means help predict the labels of fresh examples.',
      figure: {
        label: 'Encoder adjustment (%)', min: 0, max: 100, step: 5, value: 100, h: 274,
        alt: 'A labeled fan query moves away from the spiral prototype as the toy shared encoder changes. The class means move as support points change too.',
        draw: (v,g) => {
          const {text,rect,circle,path,line}=g;
          const s=v/100, query=420-238*s,fan=170-14*s,spiral=464+16*s;
          return text(320,30,'Same photos, different embedding map',24)
            +rect(41,49,558,155,'#f6f5fb',10)
            +line(fan,148,query,97,'#235cb4',3)+line(spiral,148,query,97,'#6141c8',3)
            +circle(fan-22,150,8,'#235cb4')+circle(fan+22,150,8,'#235cb4')
            +circle(spiral-22,150,8,'#6141c8')+circle(spiral+22,150,8,'#6141c8')
            +path('M'+fan+' 137l13 13-13 13-13-13Z','#235cb4',2,'#dceaff')
            +path('M'+spiral+' 137l13 13-13 13-13-13Z','#6141c8',2,'#e6ddff')
            +circle(query,97,13,'#00796e','white',3)+text(query,76,'Known fan query',22,'#00796e')
            +text(160,242,'Fan prototype',22,'#235cb4')+text(481,242,'Spiral prototype',22,'#6141c8');
        },
        readout: v => (v<44?'The fan query is closer to the spiral mean.':'The fan query is closer to the fan mean.')+' Both class means come from the newly embedded support.',
        note: 'Schematic training change. The slider interpolates two maps to expose which points are recomputed. The actual network learns by reducing query classification loss.'
      },
      after: 'For a new shell collection, keep the trained encoder fixed and compute fresh centers from that collection’s labeled photos. The volunteer can introduce an unseen class by providing examples of it. No permanent classifier weight is needed for that class.\nWatch which objects move during the adjustment. The fan query and the two clusters all pass through the same encoder. Changing it can shift every dot. The diamonds follow because they are averages. Simply dragging the fan diamond toward the query would skip the important step of learning how to place future photographs.'
    },
    {
      heading: 'Compare accuracy when examples are scarce',
      text: 'In Table 2, the authors tested 600 miniImageNet episodes with five possible labels and five support photos per label. Prototypical Networks reached 68.20% accuracy, compared with 55.31% for Matching Networks with full-context embeddings. With one support photo per label the prototype method reached 49.42%.\nThe authors also varied both the distance rule and the number of training classes. A single mean is most natural for a class whose examples form one compact group in the learned space.',
      after:'Five examples for each of five labels means 25 labeled photographs per puzzle. In the one-example setting there are only five. For the prototype method that increase in support comes with an accuracy gain of 68.20 − 49.42 = 18.78 percentage points. More observations give the center a chance to reflect several views of the same class.',
      figure: {
        label: "Examples per class", min: 1, max: 5, step: 4, value: 1, h: 253,
        alt: "In five-way miniImageNet episodes, prototype and Matching methods both score higher with five support photos per class than with one.",
        draw: (v,g) => {
          const {text,rect,line}=g;
          const category=["miniImageNet · 1 shot", "miniImageNet · 5 shots"][v===1?0:1], values=[[49.42, 43.56, 20], [68.2, 55.31, 20]][v===1?0:1];
          const names=["Prototypes", "Matching FCE", "Chance"], colors=['#6141c8','#235cb4','#00796e'];
          const scale=330/100;
          let svg=text(320,26,category,24)+line(190,46,190,206,'#686982',2);
          values.forEach((n,i)=>{
            const y=55+i*50;
            svg+=text(175,y+24,names[i],21,'#202238',600,'end')
              +rect(190,y,n*scale,31,colors[i],5)
              +text(200+n*scale,y+24,n.toLocaleString('en-US')+"%",21,colors[i],650,'start');
          });
          return svg+text(190,226,'0',21,'#61667a');
        },
        readout: v => ["With 1 example per class: Prototypes 49.42%, Matching FCE 43.56%.", "With 5 examples per class: Prototypes 68.20%, Matching FCE 55.31%."][v===1?0:1],
        note: "Selected rows from Table 2. FCE is full-context embeddings. Chance is 20% on either five-way test."
      }
    }
  ],
  takeaway: 'A prototypical network learns a map where the nearest class center gives a useful guess for an unfamiliar example.',
  check: {
    question: 'The query sits at 4 and the spiral center is at 5. Fan supports sit at 0, 2 and 4. If a fourth fan support lands at 8, does the predicted class change?',
    answer: 'Yes. The new fan center is (0 + 2 + 4 + 8) ÷ 4 = 3.5. That is half a unit away from the query. The spiral center is still one unit away, so fan wins.\nBefore the addition the squared distances were 4 to fan and 1 to spiral. Afterwards they are 0.25 and 1. The incoming example is four units from the query, yet it changes the answer by moving the average. Its effect depends on where it sits relative to the previous center.'
  }
};
