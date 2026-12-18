export default {
  id: 'matching',
  title: 'Matching Networks for One Shot Learning',
  authors: 'Oriol Vinyals et al.',
  source: 'https://arxiv.org/abs/1606.04080v2',
  year: 2016,
  intro: 'You have one labeled tile from each workshop and one unmarked tile. How can a classifier guess where the new tile came from?',
  sections: [
    {
      heading: 'Let the examples supply the labels',
      text: 'A museum has one labeled tile from Studio Reed and another from Studio Cove. A curator wants to file an unmarked tile under one of those studios. One example per possible label is **one-shot classification**. The labeled references make up the **support set**. The unmarked tile is the **query**.\nThe supplied labels tell a Matching Network what answers it can give. It uses a learned **encoder** to turn every tile photo into a numerical description, called an embedding. Useful embeddings may respond to shapes such as curls or ridges even when two tiles were photographed under different lights.',
      after:'Cover the two studio names with your hand. You can still see that one carving has a curl like the unmarked tile. Uncover the name below that reference and you can turn a visual resemblance into a studio name. The network separates these two jobs too. It can learn a comparison skill across many earlier exhibits and borrow the current names from the cards.',
      figure: {
        label: 'Reference tile to compare', min: 1, max: 2, step: 1, value: 1, h: 225,
        alt: 'A curly unmarked tile is compared with the Reed tile or the Cove tile in a labeled support set.',
        draw: (v,g) => {
          const {text,rect,path,circle,arrow}=g;
          const curl='M-19 11q-10-27 13-30 24-2 25 17-1 15-17 14-10 0-7-10 3-7 10-4';
          const ridges='M-23-14l15 11 16-11 15 11 M-23-2l15 11 16-11 15 11 M-23 10l15 11 16-11 15 11';
          const tile=(x,y,shape,fill,ink)=>rect(x-49,y-42,98,84,fill,12,ink,2)
            +'<g transform="translate('+x+' '+y+')">'+path(shape,ink,4)+'</g>';
          const x=v===1?171:469,amber='#6141c8';
          return tile(320,61,curl,'#e6ddff',amber)
            +tile(111,133,curl,v===1?'#dceaff':'#f6f5fb','#235cb4')
            +tile(529,133,ridges,v===2?'#c8f2e6':'#f6f5fb','#00796e')
            +arrow(v===1?264:376,76,x,129,amber,5)+circle(320,113,5,amber)
            +text(110,206,'Studio Reed',22,'#235cb4')+text(320,156,'Query',22,amber)+text(528,206,'Studio Cove',22,'#00796e');
        },
        readout: v => v===1?'Reed supplies a curl like the query’s. The trained comparison works on embeddings.':'Cove supplies ridges. The active label comes from the reference tile.',
        note: 'Invented tiles. Follow the arrow to each labeled source in turn and compare the carved patterns.'
      }
    },
    {
      heading: 'Give each example a weighted vote',
      text: 'Picture each description as an arrow that starts at the same point. **Cosine similarity** measures how nearly two arrows point in the same direction. The query in the diagram starts 25 degrees from Reed and 65 degrees from Cove. Its similarity to Reed is about 0.91, while Cove gets about 0.42.\nA function called **softmax** gives each support example a vote. It turns the two scores into positive numbers, then divides by their total so the votes make up 100%. Here Reed gets about 62% and Cove gets 38%. When the query points midway between the two, they split the vote evenly.',
      after:'Move the arrow all the way to Reed. Its cosine score reaches 1. Cove is now at a right angle, giving a cosine of 0. Softmax raises the number e, about 2.718, to each score. The resulting amounts are 2.718 and 1, so even this clear geometric match gives Reed only about 73% of the vote.\nA longer arrow pointing in exactly the same direction would leave the cosine unchanged. This lets us reason about the angle alone in this drawing.',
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
      text: 'Add a second Reed tile. Now suppose the similarities to the query are 0.60 and 0.40 for Reed and 0.90 for Cove. Softmax takes the exponential of each score and divides it by the sum of all three. The three voting shares round to 31.6%, 25.8% and 42.6%. Cove has the closest individual match. Reed gets 57.4% in total, so Reed wins.',
      figure: {
        label: 'Number of Reed reference tiles', min: 1, max: 2, step: 1, value: 2, h: 313,
        alt: 'A second Reed example changes how softmax splits the support votes, giving Reed a class majority even though Cove has the highest individual score.',
        draw: (v,g) => {
          const {text,rect,line}=g;
          const raw=[0.6,0.4,0.9], indices=v===1?[0,2]:[0,1,2];
          const denominator=indices.reduce((s,i)=>s+Math.exp(raw[i]),0);
          const weights=raw.map((score,i)=>indices.includes(i)?Math.exp(score)/denominator:0);
          const reed=weights[0]+weights[1],violet='#6141c8',blue='#235cb4',green='#00796e';
          let svg=text(320,29,'Votes for individual examples',24);
          for(let i=0;i<3;i++){
            const y=49+46*i,color=i===2?green:blue;
            svg+=text(128,y+23,['Reed 1','Reed 2','Cove'][i],22,color,600,'end')
              +rect(144,y,360,29,'#f6f5fb',4)+rect(144,y,360*weights[i],29,color,4)
              +text(520,y+23,indices.includes(i)?(100*weights[i]).toFixed(1)+'%':'Absent',22,color,600,'start');
          }
          return svg+text(320,219,'Add the shares by label',23)+rect(104,235,432*reed,34,blue,4)
            +rect(104+432*reed,235,432*(1-reed),34,green,4)+line(320,231,320,273,'#202238',2)
            +text(320,301,(reed>.5?'Reed wins with ':'Cove wins with ')+(100*Math.max(reed,1-reed)).toFixed(1)+'%',23,violet);
        },
        readout: v => v===1?'Without Reed 2, Cove has 57.4% of the total vote.':'Cove still has the strongest individual match. Together the two Reed examples win with 57.4%.',
        note: 'Toy similarities 0.60 and 0.40 for Reed and 0.90 for Cove. The denominator includes only visible support examples. The bottom tick marks half of the total.'
      },
      after: 'All three tiles still matter. A rule that picked only the closest tile would choose Cove here. The choice changes because the Matching Network lets several similar examples support the same label.\nRemove Reed’s second reference. Now the denominator includes only e raised to 0.60 and e raised to 0.90, about 1.82 + 2.46. Cove takes 2.46 divided by 4.28, about 57.4%. Adding Reed’s second tile changes even Cove’s share because the same individual match now competes with more evidence.'
    },
    {
      heading: 'Train on small classification puzzles',
      text: 'The encoder learns by solving many small puzzles called **episodes**. In one puzzle, show an earlier studio’s labeled tiles and hold back other tiles from the same studio as practice queries.\nIn a practice exhibit like our museum example, suppose a query from Reed gives its own studio just 35% of the vote. Training changes its encoder to increase the share for the correct label. The next practice episode can use a different set of studios and examples.\nThe paper also tests **full-context embeddings**. Here the encoder takes the other reference tiles into account when it describes one tile. A feature such as a tight spiral may become more useful when other tiles in this particular reference set already share the same glaze.',
      after:'Move from one to three references per studio. There are six labeled photographs on the table, and the two query photos are separate. If a reference were also used as its own query, a perfect visual match could make the practice exercise artificially easy.',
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
      after:'Switch to Elm and Bay and ask where a Reed answer could come from. No reference carries that label, so there is nowhere to put a Reed vote. If the museum accidentally supplies a Reed query, the network still picks among the studios on display. Recognizing that none fits would require an extra decision rule.',
      figure: {
        label: 'Support exhibition', min: 1, max: 2, step: 1, value: 2, h: 277,
        alt: 'Changing the supplied reference tiles replaces the available studio labels. The same embedding comparison accepts either support set.',
        draw: (v,g) => {
          const {text,rect,path,arrow}=g;
          const names=v===1?['Reed','Cove']:['Elm','Bay'];
          const shape=['M-13 12q-4-22 11-22t14 15q-2 11-10 7-4-2 0-5','M-16 11l14-24 17 24H-16Z',
            'M-19 0Q-4-26 19 0Q4 26-19 0Z','M-20 10Q-10-8 0 10Q10-8 20 10M-20-4Q-10-22 0-4Q10-22 20-4'];
          let svg=text(129,28,'Labeled support tiles',23)+text(475,28,'Available answers',23);
          for(let i=0;i<2;i++){
            const y=82+97*i,ink=i===0?'#235cb4':'#00796e';
            svg+=rect(36,y-31,185,63,i===0?'#dceaff':'#c8f2e6',9)
              +'<g transform="translate(66 '+y+')">'+path(shape[(v-1)*2+i],ink,3.5)+'</g>'
              +text(139,y+8,names[i],23,ink)+arrow(225,y,278,129,'#6141c8')
              +rect(420,y-25,155,50,i===0?'#dceaff':'#c8f2e6',9)+text(497,y+8,names[i],23,ink)
              +arrow(359,129,412,y,'#6141c8');
          }
          return svg+rect(279,98,80,63,'#e6ddff',10)+text(319,137,'Match',22,'#6141c8')
            +text(320,253,'The same trained comparison sees a fresh support set.',22);
        },
        readout: v => 'Exhibition '+v+' supplies '+(v===1?'Reed and Cove':'Elm and Bay')+'. Their labels become the only choices for this episode.',
        note: 'Toy exhibitions. The support examples supply the label names. The learned comparison rule stays fixed in this basic test setup.'
      }
    },
    {
      heading: 'Recognize a new handwritten character',
      text: 'In Table 1, the no-fine-tuning Matching Network reached 93.8% on Omniglot when it had one labeled example for each of 20 possible characters. The Siamese network without fine-tuning scored 88.0%. Both beat the 5% chance rate. The authors also tried one-shot recognition of dog breeds in Table 3. There, their model scored 58.8% and the Inception feature baseline scored 59.8% on the harder dogs-only candidate set.',
      after:'Check the chance bar when you change tasks. Choosing among five dog breeds gives a 20% chance rate. Choosing among twenty characters gives 5%. Even with fewer candidates the dog task proved difficult. The relevant details might be as subtle as ear shape or the texture of a coat.',
      figure: {
        label: "One-shot benchmark", min: 1, max: 2, step: 1, value: 1, h: 253,
        alt: "Relative accuracy on Omniglot and the dogs-only benchmark changes when changing the selected test.",
        draw: (v,g) => {
          const {text,rect,line}=g;
          const category=["Omniglot · 20 ways", "Dogs only · 5 ways"][v-1], values=[[93.8, 88, 5], [58.8, 59.8, 20]][v-1];
          const names=["Matching", "Baseline", "Chance"], colors=['#6141c8','#235cb4','#00796e'];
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
        readout: v => ["Omniglot: Matching 93.8%, Siamese baseline 88.0%, chance 5%.", "Dogs only: Matching 58.8%, Inception feature baseline 59.8%, chance 20%."][v-1],
        note: "Selected results from Tables 1 and 3 on distinct candidate sets. The baseline is Siamese on Omniglot and Inception features on dogs. All bars use a 0–100% scale."
      }
    }
  ],
  takeaway: 'A Matching Network compares a new item with each supplied example and adds the votes that share a label.',
  check: {
    question: 'A query gives 48% of the vote to one Cove tile and 30% and 22% to two Reed tiles. Which studio does the Matching Network choose, and which would a closest-tile rule choose?',
    answer: 'The Matching Network chooses Reed with 52% in total. A closest-tile rule picks Cove because its one tile has the highest individual score.\nA quick check is that 48 + 30 + 22 = 100. Sorting the three votes picks the most similar item. Grouping them by the names on the cards before sorting picks the studio with the most support. The difference is only four percentage points here, so a small change in the comparisons could change the winner.'
  }
};
