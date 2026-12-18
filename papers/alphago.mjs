export default {
  id:'alphago',title:'Mastering the game of Go with deep neural networks and tree search',authors:'David Silver, Aja Huang et al.',
  source:'https://storage.googleapis.com/deepmind-media/alphago/AlphaGoNaturePaper.pdf',year:2016,
  intro:'One move looks promising, but its best reply is hard to see. How can a neural network help decide where to search, and what happens when the search disagrees?',
  sections:[
    {
      heading:'Separate the suggested move from the likely outcome',
      text:'Suppose AlphaGo considers two candidate moves, A and B. A **policy network** gives each legal move a probability. A **value network** estimates how good a position is for the player to move. Those answer different questions. A may look like a move a strong human would choose. Looking ahead may show that B leaves a stronger position after the replies.\nFor a fresh position, think of the policy output as a list of suggestions for where to spend attention. A receives 70 percent and B receives 30 percent in the toy. Those numbers describe moves from the same position. Switch the illustration to the value prediction and notice that it describes the position as a whole. A move’s attractiveness can change once the search reaches the position after an opponent reply.',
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
        readout: v => v===1?'Toy policy: 70% for A, 30% for B. These are move probabilities.':'Toy value: +0.4 on a scale from loss (−1) to win (+1) for the player to move.',
        note: 'Original abstract position with invented outputs. A position value answers a different question from the probability of choosing move A.'
      }
    },
    {
      heading:'Learn promising moves from people and from self-play',
      text:'The authors first trained a policy to predict expert moves from positions in recorded games. Then they made a copy and trained that copy through games against earlier versions of itself to improve its chances of winning. They used self-play by the improved policy to train the value network. A fast, separately trained move predictor supplied cheap choices when the search needed to finish a simulated game.\nThe human examples tell the first policy which action an expert actually took. They offer a practical way to start the search in a game with many legal moves. A self-play result supplies a different signal, whether the whole game ended in a win. The fast predictor stays useful because a full simulated finish requires a large number of inexpensive intermediate decisions.',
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
        note:'Figure 1 training order. The supervised move policy remains the one used for prior probabilities in search.'
      }
    },
    {
      heading:'Search where the evidence is worth collecting',
      text:'At each candidate, keep the prior move probability, average value from earlier simulations and number of visits. A bonus makes a promising candidate worth trying when it has been examined only a few times. In this toy example A has prior 0.7, average 0.40 and nine visits. B has prior 0.3, average 0.35 and one visit. With the bonus included, B can be the next branch examined even though A looks better by either prior or average alone.\nTry moving B’s visit count while holding its prior and estimated value fixed. The bonus falls as the denominator for B grows, so revisiting it becomes less urgent. The score in this figure is a priority for which branch to inspect next. Before a move has much evidence, a prior can have a noticeable influence. Later, the accumulated values and visit counts can tell a different story.',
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
        note:'Invented tree snapshot. Uses the exploration bonus in Methods with a toy coefficient of 1. Real simulations update the averages as well as the counts.'
      },
      aside:{title:'What does a visit buy?',formula:'priority = Q + c × P × √(total visits) ÷ (1 + visits to this move)',body:'Q is the mean outcome estimate for the branch so far. P is the move policy’s stored prior. The bonus shrinks with repeated visits to the same branch, with the total visit count held fixed.',ref:'Methods · Search algorithm'}
    },
    {
      heading:'Mix two forecasts at the leaf and send the result back',
      text:'A simulation follows promising moves until it reaches a **leaf**, a position at the current edge of the search. The value network gives an immediate estimate, which might be 0.4 on a scale from −1 to +1. A cheap simulated finish might end in a loss, worth −1 from the same player’s perspective. At equal weights the combined estimate is −0.3. AlphaGo updates the averages and visit counts along the route that reached the leaf. A switch in player reverses the sign of the estimate.\nThe network estimate and the simulated finish have to describe the same player’s chances before averaging them. Think of a win for the player who began the simulation as a loss for the opponent. Once the signs line up, a new result counts as another observation along the path. An edge with many earlier visits changes its average less per additional result than an edge that has been explored just once.',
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
        note:'Toy leaf score from Figure 3’s evaluation rule. The match version mixed the two estimates equally.'
      },
      after:'Search repeats this process across many possible replies. When it is time to play a move, the original system selects the root move with the most visits. It uses the whole search to reach its decision.'
    },
    {
      heading:'Look at what the 2016 match established',
      text:'Single-machine AlphaGo won 494 of 495 games against other programs in the paper’s tournament. The distributed system won all five formal games against European champion Fan Hui. It won three of the five shorter informal games. Both results come from the system that combines learned move priors, position estimates and search. They do not tell us what one network would have achieved by itself.\nMatch formats specify how long the players can think, and the two protocols differed here. Reading both results keeps the smaller informal set in view when interpreting the 5–0 formal result. That formal sweep demonstrates what the system achieved against a particular strong player under the agreed conditions. A sample of five cannot give a precise chance of winning every future game.',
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
        note:'Extended Data Table 1. The two match conditions used different time controls. AG stands for AlphaGo and FH for Fan Hui.'
      }
    }
  ],
  takeaway:'AlphaGo uses learned suggestions to guide search, then chooses a move from the evidence accumulated across simulations.',
  check:{question:'Move A has a stronger prior than move B, but AlphaGo’s search visits B more often. Which one does it play in the original algorithm?',answer:'It plays B. The move prior helps steer early search, while the final move is the one with the greatest visit count.\nThe higher prior helped A receive attention early. If the search repeatedly chose B after considering replies and its history of evaluations, B eventually collected more visits. Once search ends, the algorithm reads those visits to make its actual move, using the judgments gathered during the allotted computation.'}
};
