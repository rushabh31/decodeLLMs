export default {
  id: 'matching',
  title: 'Matching Networks for One Shot Learning',
  authors: 'Oriol Vinyals et al.',
  source: 'https://arxiv.org/abs/1606.04080',
  year: 2016,
  intro: 'You have one labeled tile from each workshop and one unmarked tile. How can a classifier guess where the new tile came from?',
  sections: [
    {
      heading: 'Let the examples supply the labels',
      text: 'A museum label says one tile came from Studio Reed and another from Studio Cove. It wants to file an unmarked tile under one of those studios. One example per possible label is **one-shot classification**. The labeled references make up the **support set**. The unmarked tile is the **query**.\nThe supplied labels tell a Matching Network what answers it can give. It uses a learned **encoder** to turn every tile photo into a numerical description, called an embedding. Useful embeddings may respond to shapes such as curls or ridges even when two tiles were photographed under different lights.',
      figure: {
        alt: 'Two labeled workshop tiles flank an unlabeled tile whose carved pattern resembles Studio Reed.',
        h: 226,
        draw: (_,g) => {
          const {text,rect,path,circle,arrow} = g;
          const tile=(x,bg,ink,pattern)=>rect(x-56,56,112,108,bg,12,ink,2)
            +rect(x-45,67,90,86,'#fff',9)+pattern(x,ink);
          const reed=(x,ink)=>path('M'+(x-28)+' 134q12-50 24-50t24 50M'+(x-13)+' 134q10-37 20-37t20 37',ink,4);
          const cove=(x,ink)=>circle(x,109,24,'none',ink,3)+circle(x,109,12,'none',ink,3)+circle(x,109,4,ink);
          const query=(x,ink)=>path('M'+(x-29)+' 132q8-45 24-47t24 48M'+(x-11)+' 138q9-35 20-36t20 31',ink,4);
          return text(114,33,'Labeled',23,'#6746ce')+text(320,33,'Unmarked',23)+text(526,33,'Labeled',23,'#00796e')
            +tile(114,'#e6ddff','#6746ce',reed)+tile(320,'#eee8ff','#202238',query)+tile(526,'#c8f2e6','#00796e',cove)
            +arrow(248,112,182,112,'#6746ce',4)+arrow(391,112,457,112,'#00796e',3)
            +text(114,203,'Studio Reed',23)+text(320,203,'Query',23)+text(526,203,'Studio Cove',23);
        },
        note: 'Toy tiles. The arrows represent separate comparisons between the query and each labeled example.'
      }
    },
    {
      heading: 'Give each example a weighted vote',
      text: 'Picture each description as an arrow that starts at the same point. **Cosine similarity** measures how nearly two arrows point in the same direction. The query in the diagram starts 25 degrees from Reed and 65 degrees from Cove. Its similarity to Reed is about 0.91, while Cove gets about 0.42.\nA function called **softmax** gives each support example a vote. It turns the two scores into positive numbers, then divides by their total so the votes make up 100%. Here Reed gets about 62% and Cove gets 38%. When the query points midway between the two, they split the vote evenly.',
      figure: {
        alt: 'A query arrow pivots between two example arrows and shifts their voting weights.',
        label: 'Query angle in degrees', min: 0, max: 90, step: 5, value: 25, h: 253,
        draw: (v,g) => {
          const {text,rect,path,arrow,circle} = g;
          const rad=v*Math.PI/180;
          const reed=Math.exp(Math.cos(rad));
          const cove=Math.exp(Math.sin(rad));
          const vote=reed/(reed+cove);
          return path('M63 202A140 140 0 0 1 203 62','#ded7f1',2)
            +arrow(78,191,78,67,'#00796e',3)+arrow(78,191,203,191,'#6746ce',3)
            +arrow(78,191,78+113*Math.cos(rad),191-113*Math.sin(rad),'#202238',5)
            +circle(78,191,5,'#202238')+text(78,44,'Cove',23,'#00796e')+text(207,227,'Reed',23,'#6746ce')
            +text(312,45,'Query angle '+v+'°',23,'#202238',650,'end')
            +text(354,90,'Reed vote',22,'#6746ce',650,'start')
            +rect(354,105,211,26,'#e6ddff',5)+rect(354,105,211*vote,26,'#6746ce',5)
            +text(577,127,Math.round(vote*100)+'%',22,'#6746ce',650,'start')
            +text(354,174,'Cove vote',22,'#00796e',650,'start')
            +rect(354,188,211,26,'#c8f2e6',5)+rect(354,188,211*(1-vote),26,'#00796e',5)
            +text(577,210,(100-Math.round(vote*100))+'%',22,'#00796e',650,'start');
        },
        readout: v => v === 45 ? 'The votes are equal.' : 'Studio ' + (v < 45 ? 'Reed' : 'Cove') + ' has the larger vote.',
        note: 'Toy two-dimensional embeddings. The black query arrow changes direction and vote shares are rounded.'
      },
      aside: {
        title: 'How do similarities become votes?',
        formula: 'voteᵢ = exp(cos(q, sᵢ)) ÷ Σⱼ exp(cos(q, sⱼ))',
        body: 'The query embedding is q and the embedding of labeled example i is sᵢ. Cosine measures directional alignment. Exponentiating gives positive scores and dividing by their sum makes them add to one. Add the votes carrying each label.',
        ref: 'Equation 1 and Section 2.1.1'
      }
    },
    {
      heading: 'Add votes that carry the same label',
      text: 'Add a second Reed tile. Now suppose the similarities to the query are 0.60 and 0.40 for Reed and 0.90 for Cove. Softmax takes the exponential of each score and divides it by the sum of all three. Rounded, the three voting shares are 32%, 26% and 43%. Cove has the closest individual match. The Reed votes together are worth about 57%, so Reed wins.',
      figure: {
        alt: 'The best individual support match is Cove at about 43 percent. Reed has two votes, about 32 and 26 percent, which sum to about 57 percent before rounding.',
        h: 222,
        draw: (_,g)=>{
          const {text,rect,flow}=g;
          let svg=text(120,29,'Each tile votes',23)+text(491,29,'Votes by studio',23);
          [['Reed 1','31.6%','#e6ddff','#6746ce'],['Reed 2','25.8%','#e6ddff','#6746ce'],['Cove','42.6%','#c8f2e6','#00796e']].forEach(([name,v,bg,ink],i)=>{
            const y=46+i*52;
            svg+=rect(25,y,213,43,bg,7)+text(45,y+28,name,22,ink,600,'start')+text(222,y+28,v,22,ink,650,'end');
          });
          return svg+flow(256,103,370,103)+rect(389,52,211,64,'#e6ddff',9)
            +text(494,91,'Reed 57.4%',24,'#6746ce')+rect(389,133,211,64,'#c8f2e6',9)
            +text(494,173,'Cove 42.6%',24,'#00796e');
        },
        note: 'Toy probabilities rounded separately. Calculate a label’s share from the unrounded votes.'
      },
      after: 'All three tiles still matter. A rule that picked only the closest tile would choose Cove here. The choice changes because the Matching Network lets several similar examples support the same label.'
    },
    {
      heading: 'Train on small classification puzzles',
      text: 'The encoder learns by solving many small puzzles called **episodes**. In one puzzle, show an earlier studio’s labeled tiles and hold back other tiles from the same studio as practice queries. Suppose the network gives an actual Reed query only 35% of the vote. Training changes its encoder to increase the share for the correct label. The next practice episode can use a different set of studios and examples.\nThe paper also tests **full-context embeddings**. Here the encoder takes the other reference tiles into account when it describes one tile. A feature such as a tight spiral may become more useful when other tiles in this particular reference set already share the same glaze.',
      figure: {
        alt: 'Two rows each show support cards from one studio and a fresh query. The slider changes the support count.',
        label: 'Labeled examples per studio', min: 1, max: 3, step: 1, value: 1, h: 263,
        draw: (v,g) => {
          const {text,rect,path,circle,line} = g;
          const left=123+123*v;
          let svg=text(132+(v-1)*51,32,'Support per studio',23,'#6746ce')
            +text((left+626)/2,32,'Query tile',23,'#00796e')
            +rect(27,49,left-36,170,'#f1ebff',12)+rect(left,49,612-left,170,'#e9f9f4',12);
          for(let row=0;row<2;row++) {
            const y=65+75*row;
            for(let i=0;i<v+1;i++) {
              const x=i<v?66+i*123:(left+612)/2-24;
              const ink=row===0?'#6746ce':'#00796e';
              svg+=rect(x,y,48,62,'#fff',6,ink,2);
              if(row===0) svg+=path('M'+(x+7)+' '+(y+46)+'q'+(13+i*2)+'-'+(41+i*2)+' 34 0',ink,3);
              else svg+=circle(x+24,y+30,14,'none',ink,3)+circle(x+24+i,y+30-i,5,ink);
              if(i===v) svg+=line(x-15,y+31,x-6,y+31,ink,2);
            }
          }
          return svg+text(320,245,'Two studio labels in this episode',22);
        },
        readout: v => v + ' support ' + (v === 1 ? 'tile' : 'tiles') + ' per studio, plus two fresh query tiles.',
        note: 'Toy training episode. The instructor knows the query labels and uses them to score the predictions.'
      }
    },
    {
      heading: 'Replace the reference tiles at test time',
      text: 'Imagine an exhibition with two additional studios. A new support set contains one labeled tile from each. Feed those tiles and a query to the trained network. The labels available now come from the new support tiles. The learned comparison works the same way, even though training used different studios. In the basic version, nothing needs to be fitted to the new references before making a prediction.',
      figure: {
        alt: 'Two separate shows provide different sets of studio labels. The same trained comparison uses whichever set is supplied.',
        h: 210,
        draw: (_,g)=>{
          const {text,rect,tag,flow}=g;
          return text(106,30,'Earlier studios',23)+text(529,30,'New studios',23)
            +tag(106,74,'Reed','#e6ddff','#6746ce',150,40,22)+tag(106,128,'Cove','#c8f2e6','#00796e',150,40,22)
            +tag(527,74,'Elm','#dceaff','#285db5',150,40,22)+tag(527,128,'Bay','#ffe1bd','#9a370a',150,40,22)
            +flow(184,99,234,99)+flow(450,99,401,99)
            +rect(239,63,158,73,'#f1ebff',10)+text(319,93,'Same trained',21,'#6746ce')
            +text(319,121,'comparison',21,'#6746ce')+text(320,187,'The support set supplies the label names',22);
        },
        note: 'Toy label swap. The model has learned which tile features to compare during prior training.'
      }
    },
    {
      heading: 'Recognize a new handwritten character',
      text: 'In Table 1, the no-fine-tuning Matching Network reached 93.8% on Omniglot when it had one labeled example for each of 20 possible characters. The Siamese network without fine-tuning scored 88.0%. Both beat the 5% chance rate. The authors also tried one-shot recognition of dog breeds in Table 3. There, their model scored 58.8% and the Inception feature baseline scored 59.8% on the harder dogs-only candidate set.',
      figure: {
        alt: 'In a 20-way one-shot Omniglot task, Matching Networks scored 93.8%, the Siamese network 88%, and chance is 5%.',
        h: 218,
        draw: (_,g) => {
          const {text,rect} = g;
          let svg=text(20,28,'Omniglot · 20-way, 1-shot',23,'#202238',650,'start');
          [['Matching',93.8,'#6746ce'],['Siamese',88,'#285db5'],['Chance',5,'#686982']].forEach(([name,score,color],i)=>{
            const y=52+i*51;
            svg+=text(132,y+23,name,22,'#202238',600,'end')+rect(148,y,score*4.2,28,color,5)
              +text(157+score*4.2,y+23,score+'%',22,color,650,'start');
          });
          return svg;
        },
        note: 'Selected no-fine-tuning rows from Table 1, with the calculated chance rate for 20 labels.'
      }
    }
  ],
  takeaway: 'A Matching Network compares a new item with each supplied example and adds the votes that share a label.',
  check: {
    question: 'A query gives 48% of the vote to one Cove tile and 30% and 22% to two Reed tiles. Which studio does the Matching Network choose, and which would a closest-tile rule choose?',
    answer: 'The Matching Network chooses Reed with 52% in total. A closest-tile rule picks Cove because its one tile has the highest individual score.'
  }
};
