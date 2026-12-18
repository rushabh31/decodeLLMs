export default {
  id:'a3c',
  title:'Asynchronous Methods for Deep Reinforcement Learning',
  authors:'Volodymyr Mnih et al.',
  source:'https://arxiv.org/abs/1602.01783v2',
  year:2016,
  intro:'Three delivery robots practice in separate warehouse simulations. One finds a useful turn while the others are elsewhere. How can they teach the same model without waiting for one another?',
  sections:[
    {
      heading:'Let several robots practice at once',
      text:'Each robot sees a view of its own simulated warehouse, takes an action and earns a **reward**, a number that says how the move went. One robot is near a shelf while another approaches a delivery point. Their experiences help train one shared model. Each **worker** has its own warehouse simulation and holds a temporary copy of the model.\nFollow two robots for a moment. The first moves one step closer to a shelf, then sees almost the same shelf again. The second passes a doorway and sees a parcel. Learning from both trips gives the shared network a chance to adjust to different views between repetitions of any one scene. The robots share what they learn as changes to the model’s numerical weights.',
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
        note:'Toy warehouses. The paper ran parallel copies of the environment on one multi-core CPU.'
      },
      after:'Consecutive frames from one robot often look nearly identical. The shared model now gets signals from several parts of the task. The authors use this to train directly on recent interactions.'
    },
    {
      heading:'Ask the actor to choose and the critic to predict',
      text:'At one fork, the **actor** gives a chance of taking each possible turn. The robot samples from those chances. The **critic** estimates how much reward it can still earn from that view. The actor can sample the upper route even if it gives that route a smaller chance. The critic’s estimate supplies a point of comparison once the robot sees how the choice turns out.\nThink of the actor as drawing one ticket from a stack numbered 1 through 100. Tickets 1 through 40 select the upper turn, and the remaining tickets choose the lower one. Move the draw past 40 and watch the selected path switch. The critic still predicts two points for starting at this fork because it estimates the reward the current policy tends to get from here, averaging over the choices that policy makes.',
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
        note: 'Toy sampling with two legal actions. A draw near 40 can switch the move without changing either probability or the critic’s estimate.'
      }
    },
    {
      heading:'Compare an actual trip with the prediction',
      text:'The robot takes the upper turn for zero reward, then drops off a parcel for one point while the trip continues. The critic expects two more points from the view after the drop-off. With a discount of 0.9 per move, work back from that view. The second move has target 1 + 0.9 × 2 = 2.8. The turn has target 0 + 0.9 × 2.8 = 2.52. The turn beat the original prediction of 2 by 0.52. That difference is an estimate of its **advantage**.\nWork backward because the last observation supplies the first available estimate. Multiply its two predicted points by 0.9 to get 1.8, then add the actual one-point drop-off reward. Moving back across the upper turn discounts that combined 2.8 again. The reward immediately after the turn was zero, but the useful outcome happened later. Comparing the final 2.52 with the old prediction tells the actor how to adjust the chance of this particular choice.',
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
        note:'Toy rewards at discount 0.9. If the trip ends at the drop-off, start the backward calculation from zero instead of a forecast.'
      },
      aside:{
        title:'Why both outputs learn from the same trip',
        formula:'R ← r + γR     A = R − V(s)',
        body:'Run backward from the end of the worker’s short segment. The actor uses A to change the probability of the sampled action. The critic reduces its squared error against R. The actor uses the difference to judge the move rather than treating every positive reward as a reason to repeat it.',
        ref:'Section 4 and Algorithm S3'
      }
    },
    {
      heading:'Send the update while the others keep working',
      text:'The robot adds up its learning signals over the short trip and applies them to the shared weights. It can do so while the other robots are still using earlier copies. That is what **asynchronous** means here. Before collecting its next stretch of experience, the worker copies the latest shared weights. A later worker might already have changed those weights while its current trip was in progress.\nMove through the update events and track the gaps between worker visits. A worker can finish its short trip and apply an update while another is still acting with an earlier copy in the toy timeline. The second worker keeps that copy to finish the trip, then sends a correction calculated from it. The correction adds to the current shared weights without resetting their starting value.',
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
        note:'Toy timing. Algorithm S3 uses short rollouts and applies each set of gradients to the shared weights as a worker completes its segment.'
      },
      after:'The next copy may give a better turn a higher chance. At deployment a single trained actor can choose actions. The parallel workers are how the paper trained it.'
    },
    {
      heading:'Measure time and score separately',
      text:'On seven Atari games, 16 A3C workers reached a fixed score in 12.5 times less time on average than one worker. On 57 games, the four-day recurrent A3C model had a higher mean human-normalized score than Prioritized DQN, but its median was lower. Human-normalized scores compare a result with a random agent and an expert human. Means can move a long way when a few games produce unusually high scores.\nA 12.5× speedup would turn a toy 125-minute training run to the same target score into a 10-minute run. Some of that gain could come from gathering warehouse experience simultaneously, and some could come from what the resulting mixture of experience teaches. A separate comparison against total environment steps can help distinguish the two. For scores across games, the median describes the middle game, which can stay modest even when extreme successes lift the mean.',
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
        readout(v){return [1,2,4,8,16][v-1]+' workers: '+[1,2.1,3.7,6.9,12.5][v-1]+'× average speedup.'},
        note:'Exact Table 2 values. Speedup measures time to a reference score, so behavior is part of the comparison.'
      }
    }
  ],
  takeaway:'A3C learns one policy from many short trips that workers collect and update independently.',
  check:{question:'At the fork the critic predicts 2. Suppose the drop-off ends the trip and the rewards are still 0 then 1. Does the actor now increase or decrease the upper turn’s chance?',answer:'The turn’s target becomes 0.9 because there is no future value after a terminal drop-off. Its estimated advantage is 0.9 − 2 = −1.1, giving the actor a signal to decrease that turn’s chance.\nStart from zero after the drop-off. The last move gets 1 + 0.9 × 0 = 1, and the earlier turn gets 0 + 0.9 × 1 = 0.9. This is still a positive reward estimate. The negative learning signal comes from how far below the expected two points it lands.'}
};
