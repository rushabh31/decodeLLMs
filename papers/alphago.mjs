export default {
  id:'alphago',title:'Mastering the game of Go with deep neural networks and tree search',authors:'David Silver, Aja Huang et al.',
  source:'https://storage.googleapis.com/deepmind-media/alphago/AlphaGoNaturePaper.pdf',year:2016,
  intro:"A learned suggestion puts move A first. Partway through looking at replies, AlphaGo chooses B to inspect next. It has yet to make its final move. Follow the numbers that lead the search and the ones it collects along the way.",
  sections:[
    {
      heading:"Which of these numbers describes a move?",
      text:"At one board, the **policy** gives two suggested moves different chances. Our example gives A 70% and B 30%. These numbers are starting hints about where to look first. A separate program called the **value network** looks at an entire board position. It gives a score between −1 for a loss and +1 for a win for the player about to move. A score of +0.4 after an opponent’s reply estimates how that board might turn out. It answers a different question from the original 70% suggested move.",
      figure:{
        label: 'Which prediction to inspect', min: 1, max: 2, step: 1, value: 1, h: 271,
        alt: 'An abstract position can enter a policy network, which suggests moves, or a value network, which rates the current position.',
        draw: (v,g) => {
          const {text,rect,circle,line,arrow}=g;
          const policy=v===1,violet='#6141c8',green='#00796e';
          return rect(25,112,142,57,'#dceaff',10)+text(96,148,'Position',23,'#235cb4')+circle(192,139,7,'#235cb4')
            +line(167,139,192,139,'#235cb4',3)
            +arrow(192,137,261,78,policy?violet:'#a6a1b6',policy?5:2)
            +arrow(192,141,261,202,policy?'#a6a1b6':green,policy?2:5)
            +rect(270,47,177,60,policy?'#e6ddff':'#f6f5fb',9)+text(358,85,'Policy network',22,violet)
            +rect(270,171,177,60,policy?'#f6f5fb':'#c8f2e6',9)+text(358,209,'Value network',22,green)
            +(policy?arrow(456,77,484,77,violet)+text(545,66,'A  70%',23,violet)+text(545,99,'B  30%',23,violet)
              :arrow(456,201,484,201,green)+text(548,189,'Position',21,green)+text(548,222,'value +0.4',22,green))
            +text(320,260,policy?'Which move looks promising?':'How well might this position turn out?',23);
        },
        readout: v => v===1?'The first guess favors move A with 70 chances out of 100. Move B gets the other 30.':'Toy value: +0.4 on a scale from loss (−1) to win (+1) for the player to move.',
        note: "Use the same board to compare two guesses: which move looks promising and who looks likely to win from here."
      }
    },
    {
      heading:"Where did the policy and value learn their roles?",
      text:"The first move suggestion learns from recorded expert games. In each position the played move gives an answer to practice predicting. A copy then plays games against earlier copies and learns which choices help it win. To teach the value program about boards, take positions from those games and show it how the games actually ended.\nSearch uses the expert-trained policy as an opening hint. A separate fast move rule can finish an imagined game cheaply so the system can use the simulated outcome too.",
      figure:{
        label:'Part of training',min:1,max:3,step:1,value:2,h:213,
        alt:'Human examples teach a move policy, self-play improves a copy, and the resulting games teach the value predictor.',
        draw(v,g){
          const a=[['Expert moves','Move policy'],['Games vs past selves','Improved policy'],['Self-play outcomes','Value network']];
          let svg=g.text(320,29,'Training sends different lessons to each model',24);
          a.forEach(([src,dst],i)=>{
            const y=58+48*i,c=v===i+1?'#00796e':'#6746ce';
            svg+=g.text(247,y+14,src,22,'#285db5',600,'end')+g.flow(268,y+7,360,y+7,c)
              +g.rect(376,y-13,220,39,v===i+1?'#c8f2e6':'#e6ddff',7)+g.text(486,y+14,dst,22,c);
          });
          return svg;
        },
        readout(v){return ['Copy expert move patterns.','Train a policy to win games, using the original policy as its starting point.','Train a value predictor from positions and their eventual winners.'][v-1];},
        note:"Follow Figure 1 from human games to practice games against itself. The first program suggests moves to check. The practice games help teach another program to predict who will win."
      }
    },
    {
      heading:"Why try the lower-prior move?",
      text:"At the board where search began, A has a starting hint of 0.7 and has been checked nine times. Its mean outcome so far is 0.40. B starts with a hint of 0.3 and has been checked once, with outcome 0.35. Add an exploration bonus that grows with the starting hint, called the prior, and overall visits and shrinks with visits to that candidate. At this snapshot the toy priority is about 0.62 for A and 0.82 for B. B earns another inspection despite its lower starting statistics.\nRaise B’s visit count without changing its observed value. Its exploration bonus gets smaller and A can regain priority. The score decides which branch to inspect next.",
      figure:{
        label:'Visits already made to B',min:1,max:9,step:1,value:1,h:215,
        alt:'Change the visit count to B. Its exploration bonus changes and so does the preferred branch for further search.',
        draw(v,g){
          const total=9+v, scores=[.4+.7*Math.sqrt(total)/10,.35+.3*Math.sqrt(total)/(1+v)];
          let svg=g.text(320,30,'Simulation priority',24);
          scores.forEach((s,i)=>{
            const y=66+i*57,c=i?'#00796e':'#6746ce';
            svg+=g.text(124,y+24,i?'Move B':'Move A',23,c,650,'end')+g.rect(142,y,s*390,32,c,6)+g.text(611,y+24,s.toFixed(3),23,c,650,'end');
          });
          return svg+g.text(320,201,'Value estimate + exploration bonus',22);
        },
        readout(v){const a=.4+.7*Math.sqrt(9+v)/10,b=.35+.3*Math.sqrt(9+v)/(1+v);return (b>a?'B':'A')+' has the higher simulation priority at this snapshot.';},
        note:"Invented search snapshot for the Methods exploration bonus, using coefficient 1. Actual simulations also update the visit averages."
      },
      aside:{title:'What does a visit buy?',formula:'priority = Q + c × P × √(total visits) ÷ (1 + visits to this move)',body:"With the toy coefficient one, the priority is Q + P√(total visits)/(1 + branch visits). Q is the average value seen on that edge and P is its stored move prior.",ref:'Methods · Search algorithm'}
    },
    {
      heading:"How does a leaf change the branches above it?",
      text:"Follow the selected sequence of moves until you reach a board the search has yet to examine. That next board is called a **leaf**. The value network gives a toy +0.4, and a fast rollout from the same position ends in a loss, −1 from the same player’s view. An even mix yields 0.5 × 0.4 + 0.5 × (−1) = −0.3. Walk back to the root and add that evaluation to the edges visited, flipping sign when the player perspective changes. Each edge adds one visit.\nA branch with nine earlier visits changes its average less per new result than one with only a single previous visit.",
      figure:{
        label:'Weight on the simulated finish (%)',min:0,max:100,step:5,value:50,h:216,
        alt:'A point moves from the value network estimate to the losing rollout outcome as their mixture changes.',
        draw(v,g){
          const n=.4-1.4*v/100,x=494-3.48*v;
          return g.text(320,29,'Two forecasts of one leaf',24)+g.line(146,102,494,102,'#aba1bc',4)
            +g.circle(146,102,9,'#ba3863')+g.circle(494,102,9,'#285db5')+g.circle(x,102,12,'#00796e','white',2)
            +g.text(146,146,'Rollout −1',22,'#ba3863')+g.text(495,146,'Value 0.4',22,'#285db5')
            +g.text(321,194,'Mixed estimate '+n.toFixed(2).replace('-','−'),24,'#00796e');
        },
        readout(v){return 'The mixed estimate is '+(.4-1.4*v/100).toFixed(2)+'.';},
        note:"Invented leaf evaluation based on Figure 3. The match system used equal weights for the network estimate and the rollout."
      },
      after:"When the search budget runs out, the original system plays the root move with most visits. The selection priority, accumulated root counts and move prior are distinct quantities."
    },
    {
      heading:"What did the matches compare?",
      text:"In the program tournament, single-machine AlphaGo won 494 of 495 matches against other programs. The distributed system won all five formal games against European champion Fan Hui and three of the five shorter informal games. Extended Data Table 1 records the match setup.\nThe results evaluate the search, learned priors, position values and rollout policy together under the assigned time controls. Read the informal set alongside the formal result before inferring anything about future match odds.",
      figure:{
        label:'Games to compare',min:1,max:2,step:1,value:1,h:188,
        alt:'Five formal or five informal games are marked by wins for AlphaGo and Fan Hui.',
        draw(v,g){
          const winners=v===1?[1,1,1,1,1]:[0,1,1,1,0];
          let svg=g.text(320,28,v===1?'Formal match':'Informal games',25);
          winners.forEach((w,i)=>{
            const x=101+i*109,c=w?'#00796e':'#b52e62';
            svg+=g.circle(x,88,28,w?'#c8f2e6':'#ffdeeb',c,2)+g.text(x,96,w?'AG':'FH',21,c)+g.text(x,142,String(i+1),22);
          });
          return svg;
        },
        readout(v){return v===1?'AlphaGo won five of five formal games.':'AlphaGo won three of five informal games.';},
        note:"Reported Fan Hui results. Formal and informal games used different time controls."
      }
    }
  ],
  takeaway:"Learned suggestions and estimates guide AlphaGo’s look ahead. Each trial updates the checked paths. The move visited most often becomes the one it plays.",
  check:{question:"A still has the highest prior, while B has the highest visit count at the root. A’s current priority is highest because it has been visited less. Which move would the search inspect if it had another simulation, and which move does it play if time is up?",answer:"Another simulation would follow A at the root because the current priority selects exploration. If the search ends now, B is played because it has more total visits. The prior affects exploration without overriding that final decision rule."}
};
