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
      text:'Each robot sees a view of its own simulated warehouse, takes an action and earns a **reward**, a number that says how the move went. One robot is near a shelf while another approaches a delivery point. Their experiences help train one shared model. Each **worker** has its own warehouse simulation and holds a temporary copy of the model.',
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
      text:'At one fork, the **actor** gives a chance of taking each possible turn. The robot samples from those chances. The **critic** estimates how much reward it can still earn from that view. The actor can sample the upper route even if it gives that route a smaller chance. The critic’s estimate supplies a point of comparison once the robot sees how the choice turns out.',
      figure:{
        h:198,alt:'At an example fork the actor assigns 40 percent to the upper turn and the critic estimates 2 points in remaining reward.',
        draw(v,g){
          return g.path('M35 108H188L235 65M188 108L235 143','#285db5',7)+g.circle(146,108,11,'#235cb4')
            +g.tag(345,65,'Upper 40%','#e6ddff','#4935a0',170)+g.tag(345,137,'Lower 60%','#e6ddff','#4935a0',170)
            +g.rect(469,54,149,94,'#c8f2e6',11)+g.text(543,86,'Critic',23,'#00796e')+g.text(543,123,'2.0 points',24,'#00796e');
        },
        note:'Toy action chances and value estimate. In A3C one visual network can share its features between the actor and critic.'
      }
    },
    {
      heading:'Compare an actual trip with the prediction',
      text:'The robot takes the upper turn for zero reward, then drops off a parcel for one point while the trip continues. The critic expects two more points from the view after the drop-off. With a discount of 0.9 per move, work back from that view. The second move has target 1 + 0.9 × 2 = 2.8. The turn has target 0 + 0.9 × 2.8 = 2.52. The turn beat the original prediction of 2 by 0.52. That difference is an estimate of its **advantage**.',
      figure:{
        label:'Critic estimate after drop-off',min:0,max:4,step:.5,value:2,h:219,
        alt:'A two-move warehouse return is worked out backward from the later critic forecast.',
        draw(v,g){
          const n=1+.9*v, first=.9*n;
          return g.text(320,30,'Work backward along the sampled trip',24)+g.tag(106,91,'Turn · 0','#dceaff','#285db5',174)
            +g.tag(320,91,'Drop-off · 1','#dceaff','#285db5',174)+g.tag(533,91,'Critic · '+v.toFixed(1),'#c8f2e6','#00796e',170)
            +g.flow(438,90,415,90,'#00796e')+g.flow(224,90,200,90,'#00796e')
            +g.text(106,161,first.toFixed(2),25,'#6746ce')+g.text(320,161,n.toFixed(2),25,'#6746ce')
            +g.text(320,204,'Add each reward and 0.9 × the number after it',23);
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
      text:'The robot adds up its learning signals over the short trip and applies them to the shared weights. It can do so while the other robots are still using earlier copies. That is what **asynchronous** means here. Before collecting its next stretch of experience, the worker copies the latest shared weights. A later worker might already have changed those weights while its current trip was in progress.',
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
      text:'On seven Atari games, 16 A3C workers reached a fixed score in 12.5 times less time on average than one worker. On 57 games, the four-day recurrent A3C model had a higher mean human-normalized score than Prioritized DQN, but its median was lower. Human-normalized scores compare a result with a random agent and an expert human. Means can move a long way when a few games produce unusually high scores.',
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
  check:{question:'At the fork the critic predicts 2. Suppose the drop-off ends the trip and the rewards are still 0 then 1. Does the actor now increase or decrease the upper turn’s chance?',answer:'The turn’s target becomes 0.9 because there is no future value after a terminal drop-off. Its estimated advantage is 0.9 − 2 = −1.1, giving the actor a signal to decrease that turn’s chance.'}
};
