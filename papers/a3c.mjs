export default {
  id:'a3c',
  title:'Asynchronous Methods for Deep Reinforcement Learning',
  authors:'Volodymyr Mnih et al.',
  source:'https://arxiv.org/abs/1602.01783v2',
  year:2016,
  intro:"One practice robot sees a shelf from several steps away while another finishes a delivery. Follow their two lessons into a single set of shared instructions for the next attempt.",
  sections:[
    {
      heading:"Which experience reaches the shared model?",
      text:"Run two copies of a warehouse. Each **worker** starts a short trip with a copy of the shared move rule. Record the views, moves and rewards. One worker gets practice around the shelf, the other around a doorway. Each works out a small change to the shared rule using its own recent trip. It sends that change when it is ready, so several streams of new experience can teach the same rule.",
      figure:{
        label:'Worker to follow',min:1,max:3,step:1,value:2,h:232,
        alt:'Three simulated robots each follow a separate route and send feedback to one shared model.',
        draw(v,g){
          let svg=g.text(320,28,'Separate warehouse simulations',24)
          for(let i=0;i<3;i++){
            const x=20+205*i,c=v===i+1?'#00796e':'#6746ce';
            svg+=g.rect(x,49,182,90,v===i+1?'#c8f2e6':'#e6ddff',10)+g.path('M'+(x+16)+' 115h36v-38h105',c,3)
              +g.rect(x+31+38*i,91-12*i,36,23,'#fff',5,c,2)+g.circle(x+41+38*i,116-12*i,5,c)
              +g.text(x+90,165,'Worker '+(i+1),22,c);
            if(v===i+1)svg+=g.flow(x+90,172,320,190,c);
          }
          return svg+g.text(320,219,'One shared model',24);
        },
        readout(v){return 'Worker '+v+' learns from a different sequence of moves.'},
        note:"Each practice room gives a worker its own set of moves to learn from. In the paper, different parts of one processor run several copies of the game at once."
      },
      after:"Parallel interaction provides a more varied sequence of gradients to the shared model."
    },
    {
      heading:"How does the actor choose a turn?",
      text:"The **actor**, the part choosing actions, gives the upper turn 40 chances out of 100 and the lower turn 60. Draw from 1 to 100. Numbers 1–40 choose upper and 41–100 choose lower. Picking 40 or 41 changes the move without changing the rule. The **critic** forecasts how many points the robot can still expect using this move rule. It gives 2 at the fork in our toy, before the robot picks a turn.",
      figure:{
        label: 'Draw from 1 to 100', min: 1, max: 100, step: 1, value: 28, h: 278,
        alt: 'A random draw picks the upper route for the first 40 of 100 equally likely outcomes, or otherwise the lower route. The critic estimate stays at 2.',
        draw: (v,g) => {
          const {text,rect,circle,path,arrow}=g;
          const upper=v<=40,violet='#6141c8',blue='#235cb4',green='#00796e';
          return text(320,31,'Actor: sample an action',24)
            +rect(55,53,212,40,'#e6ddff',8)+rect(267,53,318,40,'#dceaff',8)
            +text(161,81,'Upper 40%',23,violet)+text(426,81,'Lower 60%',23,blue)
            +circle(55+((v-.5)/100)*530,108,8,upper?violet:blue,'white',2)
            +path('M74 176H174Q218 176 291 144H355',upper?violet:'#c6c3d0',upper?6:2.5)
            +path('M174 176Q218 176 291 209H355',upper?'#c6c3d0':blue,upper?2.5:6)
            +circle(74,176,11,violet)+arrow(104,176,155,176,violet)
            +circle(355,upper?144:209,10,upper?violet:blue,'white',2)
            +rect(397,147,191,58,'#c8f2e6',9)+text(492,183,'Critic predicts 2',23,green)
            +text(320,263,'Both predictions start from the same view.',22);
        },
        readout: v => 'Draw '+v+' selects the '+(v<=40?'upper':'lower')+' turn. The estimated return from this view stays at 2.',
        note: "The two turns keep the same chances and the expected points stay at 2. Only the number drawn changes."
      }
    },
    {
      heading:"What return does the upper turn earn?",
      text:"The upper turn pays zero. The next action delivers a parcel for one point and the episode continues. At the end of that short practice trip, or rollout, the critic estimates two more points. With discount 0.9, the drop-off return target is 1 + 0.9 × 2 = 2.8. Work back across the turn to get 0 + 0.9 × 2.8 = 2.52. This beats the initial estimate of 2 by +0.52, an estimate of **advantage**.\nIncrease or decrease the critic estimate after the drop-off and see how much of that change reaches the earlier turn.",
      figure:{
        label:'Critic estimate after drop-off',min:0,max:4,step:.5,value:2,h:253,
        alt:'A two-move warehouse return is worked out backward from the later critic forecast.',
        draw(v,g){
          const n=1+.9*v, first=.9*n;
          return g.text(320,30,'Work backward along the sampled trip',24)+g.tag(106,91,'Turn · 0','#dceaff','#285db5',174)
            +g.tag(320,91,'Drop-off · 1','#dceaff','#285db5',174)+g.tag(533,91,'Critic · '+v.toFixed(1),'#c8f2e6','#00796e',170)
            +g.flow(438,90,415,90,'#00796e')+g.flow(224,90,200,90,'#00796e')
            +g.text(106,161,first.toFixed(2),25,'#6746ce')+g.text(320,161,n.toFixed(2),25,'#6746ce')
            +g.rect(57,175,98,24,'#e6ddff',6)+g.rect(57,175,first*21,24,'#6141c8',6)
            +g.rect(271,175,98,24,'#e6ddff',6)+g.rect(271,175,n*21,24,'#6141c8',6)
            +g.rect(484,175,98,24,'#c8f2e6',6)+g.rect(484,175,v*21,24,'#00796e',6)
            +g.text(320,236,'Add each reward and 0.9 × the number after it',23);
        },
        readout(v){const a=.9*(1+.9*v)-2;return 'Estimated advantage for the turn: '+a.toFixed(2)+'.'},
        note:"Invented rewards and endpoint value. A true terminal transition ends the sum at zero future value."
      },
      aside:{
        title:'Why both outputs learn from the same trip',
        formula:'R ← r + γR     A = R − V(s)',
        body:"The critic reduces its error against R, the return computed backward from the segment endpoint. The actor’s gradient multiplies log action probability by R minus the state value. The paper also adds an entropy term to encourage exploration.",
        ref:'Section 4 and Algorithm S3'
      }
    },
    {
      heading:"Can both workers send gradients from the same starting copy?",
      text:"A worker copies shared weights at the start of a segment. While it acts, another worker can finish and update the shared parameters. The first worker eventually applies its own gradients, calculated from the copy it used, to the latest shared weights. It takes a new copy before the next segment. That gap between its own collection and the global model’s timing is the **asynchronous** part.",
      figure:{
        label:'Worker update event',min:1,max:4,step:1,value:3,h:211,
        alt:'Three differently timed worker rollouts update the shared model without waiting for one another.',
        draw(v,g){
          const endpoints=[250,393,486];
          let svg=g.text(320,26,'Workers finish at different times',24);
          for(let i=0;i<3;i++){
            const x=[154,184,224][i],y=63+i*44,end=endpoints[i];
            svg+=g.text(136,y+8,'Worker '+(i+1),22,'#285db5',600,'end')+g.rect(x,y-7,end-x,17,v>i?'#c8f2e6':'#e6ddff',5)
              +g.circle(end,y+1,8,v>i?'#00796e':'#9e85e7');
            if(v===i+1)svg+=g.flow(end+13,y+1,553,y+1,'#00796e');
          }
          return svg+g.line(570,52,570,159,'#6746ce',3)+g.text(511,197,'Shared weights',22,'#4935a0');
        },
        readout(v){return v===4?'All three updates have arrived.':'Worker '+v+' applies its own update now.'},
        note:"Toy update timing from Algorithm S3. The worker’s local copy can lag changes to the shared weights."
      },
      after:"At deployment the resulting actor can choose moves by itself. Parallel experience was a way to train it."
    },
    {
      heading:"What did the two benchmarks count?",
      text:"Across seven Atari games, Table 2 reports an average 12.5× speedup to a fixed score with 16 A3C workers versus one. At that ratio an invented 125-minute run would take ten minutes. This metric includes the rate of gathering experience and the trajectory of learning from it.\nAcross 57 games, the four-day recurrent A3C model has a higher mean human-normalized score than Prioritized DQN, but a lower median. Each game’s normalized score uses random and human reference results. A few high scores can lift the mean without changing which method succeeds in the middle game.",
      figure:{
        label:'Number of worker settings',min:1,max:5,step:1,value:5,h:206,
        alt:'A3C speedups for 1, 2, 4, 8 and 16 workers, compared with one worker.',
        draw(v,g){
          let svg=g.text(320,30,'A3C time-to-score speedup',25);
          [1,2.1,3.7,6.9,12.5].forEach((n,i)=>{
            const x=104+i*108,ht=n*8.2;
            svg+=g.rect(x-25,155-ht,50,ht,v===i+1?'#00796e':'#a58be9',5)
              +g.text(x,145-ht,n+'×',21)+g.text(x,184,String([1,2,4,8,16][i]),22);
          });
          return svg;
        },
        readout(v){return [1,2,4,8,16][v-1]+(v===1?' worker: ':' workers: ')+[1,2.1,3.7,6.9,12.5][v-1]+'× average speedup.'},
        note:"Reported Table 2 speedups by worker count. The 57-game mean and median measure scores separately in Table 1."
      }
    }
  ],
  takeaway:"Several workers practice different routes and improve the same move rule. Each sends a change when it is ready.",
  check:{question:"Suppose the parcel drop-off ends the episode. The rewards are still zero then one, the discount is 0.9 and the critic at the fork predicts 2. What signal trains the upper turn?",answer:"The drop-off target is 1 with no future value. The turn target is 0 + 0.9 × 1 = 0.9. Its advantage is 0.9 − 2 = −1.1. The actor is pushed to take upper less often even though the trip delivered a parcel."}
};
