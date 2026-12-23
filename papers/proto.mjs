export default {
  id: 'proto',
  title: 'Prototypical Networks for Few-shot Learning',
  authors: 'Jake Snell et al.',
  source: 'https://arxiv.org/abs/1703.05175v2',
  year: 2017,
  intro: "An unlabeled shell can sit on top of one fan shell in our chart and still be closer to the typical spiral. Follow how the model chooses a group using all the labeled examples.",
  sections: [
    {
      heading: "What does one shell contribute to a class?",
      text: "Turn each shell photograph into a short list of measurements and plot it as a point. The program learns which measurements are useful. The photos that already have labels form the **support set**. Average all the fan points and put a diamond at their center. Do the same for the spirals. A center that stands for a whole group is its **prototype**. Adding another labeled shell can move the center while leaving the earlier photos in place.",
      after:"The encoder learns coordinates on earlier tasks. Given a new set of shells it can reuse the same coordinates and build new centers from those labels.",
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
        readout: v => v===1?'With one support shell per class, the prototype sits on that shell’s point.':'The diamond moves to the center of the '+v+' points for that group.',
        note: "Each dot places a shell photo on the measurement line. Each diamond marks the average position of the dots with that label."
      }
    },
    {
      heading: "Where does the fan prototype land?",
      text: "For this drawing use a different set of made-up measurements for the fan shells. Add 0, 2 and 4 to get 6. Divide by three shells to place the center at 2. Add a shell at 6 and the new average is (0 + 2 + 4 + 6) ÷ 4 = 3. The diamond can mark a spot with no photo there.\nWith several measurements you average each one on its own. If the first two points are [0, 3] and [2, 7], their center is [1, 5].",
      after:"The mean summarizes all these references. A faraway example can move the center even if it has no close neighbor.",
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
        note: "Invented one-dimensional fan support. Count the highlighted points to check the mean."
      },
      aside: {
        title: 'Why use the mean?',
        formula: 'cₖ = (1 ÷ |Sₖ|) × Σᵢ f(xᵢ)',
        body: "For squared Euclidean distance, the prototype mean minimizes the sum of squared distances to all support points of that label.",
        ref: 'Equation 1 and Section 2.3'
      }
    },
    {
      heading: "What happens if a query matches an unusual fan?",
      text: "Encode the query at 4. The fan center is 2 and the spiral center is 5. The squared distances are (4 − 2)² = 4 and (4 − 5)² = 1. Spiral wins. Recall that a labeled fan from the earlier diagram also sits at 4. A nearest-example rule would call the query a fan.\nMove the query to 3.5 to get 1.5 units to either center. Both prototypes stay put and the distances tie.",
      after:"A single mean works well for one compact group. If a label covers very different shapes, its center can sit far from any particular subtype.",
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
        note: "Invented squared distances to the center diamonds. The individual support examples are omitted from this view."
      }
    },
    {
      heading: "How do these distances become label scores?",
      text: "With the query back at 4, give the fan score −4 and the spiral −1. A smaller distance produces a larger score. The **softmax** rule raises e, about 2.72, to each score and divides the two results by their total. The powers are about 0.018 and 0.368. Divide each by 0.386. Spiral gets roughly 95% of the weight. At the midpoint the two equal distances draw 50% each.\nThe denominator has one term per class. Adding another reference of the same class moves its center, whereas introducing a third class adds a term.",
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
        note: "Invented Equation 2 probabilities. Values round after normalization."
      },
      after: "A third center close to the query can reduce spiral’s probability even if spiral remains the closest and none of its references moved."
    },
    {
      heading: "What moves when the encoder learns?",
      text: "Training draws an episode from labeled categories. Some photographs form the centers, while separate photographs become queries with known labels for grading. If a fan query gets 5% for fan, its negative log likelihood is large. Adjust the encoder. Since the support and query both use that encoder, their points can all move, and each prototype is recomputed from those new points.",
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
        note: "Schematic before-and-after training maps. The slider interpolates the maps rather than running an optimizer."
      },
      after: "At test time the encoder is fixed. New reference photos supply their own averages, including categories left out of the training episodes."
    },
    {
      heading: "What changed between one and five examples?",
      text: "In Table 2, 600 miniImageNet test episodes classify among five possible labels. With five support photos per class, Prototypical Networks reaches 68.20% and Matching Networks with full-context embeddings reaches 55.31%. With one support photo per class the prototype result is 49.42%. Fixed five-way classification puts random chance at 20% in both cases.\nAt five shots each prototype averages several images instead of copying one. The reported 18.78-point increase belongs to the paper’s task setups, including choices such as how many classes appear in training episodes and which distance rule is used.",
      after:"In a one-shot task the “mean” gives no extra averaging. The learned embedding and distance are still responsible for the comparison.",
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
        note: "Reported miniImageNet test accuracy from Table 2. FCE means full-context embeddings."
      }
    }
  ],
  takeaway: "Average each labeled group into a center. The learned measurements let a nearby center vote for the label of a new example.",
  check: {
    question: "Fan supports at 0, 2 and 4 have mean 2. The query is at 4 and spiral’s mean is 5. A new fan reference comes in at 8, far from the query. How could it still flip the result?",
    answer: "The fourth point shifts fan’s mean to (0 + 2 + 4 + 8)/4 = 3.5. Fan’s squared distance to the query falls from 4 to 0.25, below spiral’s unchanged distance of 1. The new reference influences the classification through the mean."
  }
};
