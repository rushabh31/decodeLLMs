export default {
  heading:'Try spending submissions on distinct behaviors',
  text:"Three clusters contain invented programs that all pass the public example. Within a cluster, programs agree on an additional set of inputs. Spend up to three submission slots taking one program from each cluster, largest first.\nMove from one allowed submission to three and track the cluster labels rather than the number of program dots left in a group. Each new upward arrow consumes one slot and covers one more observed output pattern.",
  figure:{
    label:'Submission slots',min:1,max:3,step:1,value:2,h:246,
    alt:'One program dot rises from each successive output cluster to a submission rail.',
    note:'Cluster membership comes from observed behavior on chosen inputs. It cannot establish correctness on hidden tests.',
    draw(v,g){
      const counts=[5,3,2], centers=[122,320,518], palette=['#7b5bc8','#378fbd','#269680'];
      let svg=g.text(320,33,'Programs grouped by output pattern',24)
         +g.rect(43,64,554,48,'#edf8f5',10);
      counts.forEach((n,i)=>{
        const x=centers[i];
        svg+=g.text(x,145,'Cluster '+String.fromCharCode(65+i),22);
        for(let j=0;j<n;j++){
          const selected=j===0&&i<v;
          if(selected) svg+=g.arrow(x,136,x,105,palette[i],3)+g.circle(x,88,11,palette[i]);
          else svg+=g.circle(x+(j%3-1)*28,175+Math.floor(j/3)*33,9,palette[i]);
        }
      });
      return svg;
    },
    readout(v){
      return ['Slot 1 takes a program from cluster A, which has five members.','Slot 2 takes a program from cluster B, covering two observed behaviors in total.','Slot 3 takes a program from cluster C, so all three behaviors are represented once.'][v-1];
    }
  },
  after:"The first three submissions now explore three behaviors instead of several copies of the most common behavior. AlphaCode uses observed agreement to spend a limited submission budget.\nThe largest cluster can be a reasonable first place to choose because many programs agreed. The remaining slots are an opportunity to hedge that choice. A very small cluster can still contain an answer that handles an important unseen case."
};
