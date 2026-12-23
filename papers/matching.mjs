export default {
  id: 'matching',
  title: 'Matching Networks for One Shot Learning',
  authors: 'Oriol Vinyals et al.',
  source: 'https://arxiv.org/abs/1606.04080v2',
  year: 2016,
  intro: "The curator supplies a labeled tile from each studio and asks about a third. The model learns what similarities matter and then uses the curator’s references to decide which label to borrow.",
  sections: [
    {
      heading: "Where do the possible answers come from?",
      text: "Put the two labeled photos on the table. These reference examples are the **support set**. The unlabeled photo you want to name is the **query**. With one reference for each possible answer, this is called **one-shot classification**. A program called the encoder turns a photo’s details into a row of numbers. Imagine that row as an arrow. Ridge or curl patterns can influence its direction.\nThe program can compare arrows without seeing studio names. Then it uses the reference labels to gather evidence for an answer.",
      after:"The encoder learns its comparison on earlier classification tasks, then reuses it with the current exhibit’s photos and labels.",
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
        readout: v => v===1?'Reed’s example has a curl like the new tile’s.':'Cove’s example has ridges. The studio’s name comes with that example.',
        note: "Invented museum tiles. The reference carries both a visual example and its studio name."
      }
    },
    {
      heading: "How much does each reference get to vote?",
      text: "The toy query points 25° away from Reed and 65° away from Cove. A number called **cosine similarity** compares each angle. It is 1 for arrows pointing the same way and 0 at a right angle. Here the values are about 0.91 and 0.42. To turn them into vote shares, raise a number called e, about 2.72, to each score, then divide each by the total. This rule, called **softmax**, gives about 62% to Reed and 38% to Cove. At 45° they tie. Even pointing straight at Reed gives about 73% to Reed and 27% to Cove.",
      after:"Both long and short arrows pointing the same way have the same cosine score. It is the angle between them that matters.",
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
        note: "Invented vectors in two dimensions. The query rotates while both support directions stay fixed."
      },
      aside: {
        title: 'How do similarities become votes?',
        formula: 'voteᵢ = exp(cos(q, sᵢ)) ÷ Σⱼ exp(cos(q, sⱼ))',
        body: "For each reference, exponentiate its query–support cosine and divide by the sum of all exponentiated cosines. The resulting votes attach to the labels of those support examples.",
        ref: 'Equation 1 and Section 2.1.1'
      }
    },
    {
      heading: "What if two references name the same studio?",
      text: "Add a second Reed tile. Imagine the similarities are 0.60 and 0.40 for Reed and 0.90 for Cove. Use the same softmax rule to give all three references shares. It produces weights of about 31.6%, 25.8% and 42.6%. Cove has the strongest individual example, but Reed collects both of its votes for a total of 57.4% and takes the label.\nRemove the second Reed reference. Cove’s exponentiated score still equals about 2.46, but now the denominator is 1.82 + 2.46. Cove gains a 57.4% share and wins.",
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
        note: "Invented similarities. Adding a reference changes the denominator before the label votes are grouped."
      },
      after: "A closest-tile rule would pick Cove in both cases. Label aggregation is what makes the second Reed reference decisive."
    },
    {
      heading: "How do practice exhibits teach the comparison?",
      text: "In a training **episode**, draw a set of studio labels and supply a few reference images. Keep other photos from those studios to use as queries. If a known Reed query puts only 35% of its vote on Reed, the loss increases. Adjust the comparison model so similar examples of the right label receive more support in later episodes.\nThe paper also tests **full-context embeddings**. The representation of one reference can depend on the other references. If several tiles share a glaze, the context can help the model rely more on a carving that distinguishes their labels.",
      after:"At three references per studio, six separate reference photos are available. Reusing a reference as its own query would give an artificially easy match.",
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
        note: "Invented training episode. Query labels score the predictions, and query images are held apart from the supplied support examples."
      }
    },
    {
      heading: "Can the studio names be replaced after training?",
      text: "Replace Reed and Cove with Elm and Bay, and supply a labeled reference from each. The learned comparison can still score a new query. In the basic test it needs only the provided examples and its frozen weights.\nNow put a Reed tile among the queries. No support example carries Reed, so every group probability goes to one of the labels on display. Detecting a case with no suitable studio requires something beyond the forced-choice rule.",
      after:"The model transfers a comparison across exhibits. It depends on the user supplying examples for every label it must choose.",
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
        note: "Invented change of exhibit. The support examples provide the current class names."
      }
    },
    {
      heading: "When was a single example enough?",
      text: "In Table 1 on Omniglot tests with 20 possible character labels and one example per label, the Matching Network without fine-tuning reaches 93.8%, against 88.0% for Siamese without fine-tuning. Random chance is 5%. The harder five-way dogs-only task in Table 3 gives 58.8% for the Matching Network compared with 59.8% for an Inception-feature baseline. Chance there is 20%.\nCompare each value with its own baseline and number of choices. Fewer labels can still be harder when the distinguishing visual clues are small.",
      after:"The experiment tests the ability to compare new examples. It does not guarantee that a learned comparison transfers to arbitrary kinds of images.",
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
        note: "Reported one-shot tasks from Tables 1 and 3. The baselines and candidate sets change when you switch panels."
      }
    }
  ],
  takeaway: "Each reference gets a share of the vote based on its resemblance to the new example. Add shares for the same label to decide which label wins.",
  check: {
    question: "One Cove example has 48% of the query’s votes. Two Reed examples have 30% and 22%. Who wins the label? What could change if you remove the weaker Reed example and renormalize?",
    answer: "Reed wins 52% to 48%. After removing the weaker Reed example, the surviving shares are proportional to 30 and 48 if we retain the same similarity scores. Cove then wins about 61.5%. With full-context embeddings the similarities could also change when the set changes."
  }
};
