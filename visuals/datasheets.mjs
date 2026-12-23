export default [
  {
    section:1,refs:[],
    label:'When staff use the datasheet',min:1,max:3,step:1,value:1,h:221,
    alt:'The trail-camera team uses the datasheet before capture, during preparation and after publishing files.',
    note:"Invented park sequence. Information about why a frame was discarded is easier to capture during collection than after publication.",
    draw:(v,g)=>{
      const {text,rect,circle,line,path}=g;
      const entries=[['Before capture','Log camera-hours'],['During review','Log dim rejects'],['At release','Describe gaps']];
      let art=line(105,83,535,83,'#e6ddff',6)+line(105,83,105+215*(v-1),83,'#6746ce',6);
      for(const [i,[head,detail]] of entries.entries()){
        const x=105+i*215,ink=i<v?'#6746ce':'#a8a1b7';
        art+=text(x,29,head,22,'#202238',700)+circle(x,83,17,i<v?'#c8f2e6':'#f3f1f7',ink,3)
          +rect(x-101,117,202,45,i<v?'#e6ddff':'#f3f1f7',7)+text(x,147,detail,20,i<v?'#4935a0':'#77758b',650);
        if(i<v)art+=path('M'+(x-7)+' 83 l5 5 l9 -10','#00796e',3);
      }
      return art+text(320,202,'Collection choices become usable evidence',23,'#202238',700);
    },
    readout:v=>['Decide how to measure effort before any photo exists.','Track which captured frames failed review and why.','Tell readers what comparisons the released data support.'][v-1]
  },
  {
    section:2,refs:[['2',16]],
    label:'Select a collection filter',min:1,max:3,step:1,value:1,h:215,
    alt:'Trace archival movie reviews through retrieval, extractable ratings and a cap on reviews per author.',
    note:"Appendix Figure 2’s movie-review collection decisions. Track the source, a usable-rating filter and the cap per author. Record dots are illustrative.",
    draw:(v,g)=>{
      const {text,rect,circle,flow}=g;
      const heads=['Archive sample','Rating available','Cap by author'];
      let art='';
      for(const [i,name] of heads.entries()){
        const x=12+i*210,active=i+1<=v;
        art+=text(x+99,32,name,21,'#202238',700)+rect(x,52,195,102,active?'#dceaff':'#f4f2f7',9);
        for(let j=0;j<[12,9,7][i];j++){
          const color=['#285db5','#6746ce','#00796e'][i];
          art+=circle(x+32+26*(j%6),81+39*Math.floor(j/6),8,active?color:'#d6d0e1');
        }
        if(i<2)art+=flow(x+197,104,x+212,104,active?'#6746ce':'#a5a0b3',2);
      }
      return art+text(320,193,['Newsgroup posts retrieved from an archive','Reviews must have a usable star rating','Keep broader authorship coverage'][v-1],22,'#202238',700);
    },
    readout:v=>['The source was IMDb’s archive of a movie-review newsgroup.','The selection rule omits reviews whose stars could not be extracted.','At most 40 reviews per author, with a cap of 20 per label.'][v-1]
  },
  {
    section:3,refs:[['1',15],['3',17]],
    label:'Full star scale',min:4,max:5,step:1,value:5,h:271,
    alt:'A toy negative review becomes a text-and-label example after explicit ratings are removed. Compare the four- and five-star labeling rules.',
    note:"Invented review text with the real star thresholds from Appendix Figures 1 and 3. Switch scales to check where a review falls and which words remain as features.",
    draw:(v,g)=>{
      const {text,rect,flow}=g;
      let art=rect(13,13,264,71,'#e6ddff',8)+text(146,43,'The ending fell flat.',22,'#202238',650)
        +text(146,70,'1 out of '+v+' stars',21,'#4935a0',700)+flow(290,45,338,45);
      art+=rect(351,13,273,71,'#dceaff',8)+text(488,43,'The ending fell flat.',22,'#202238',650)
        +text(488,70,'Label: negative',21,'#285db5',700);
      const start=v===4?82:25;
      for(let i=1;i<=v;i++){
        const x=start+(i-1)*120,neg=i<=(v===4?1:2),pos=i>=(v===4?3:4),color=neg?'#b52e62':pos?'#00796e':'#686982',fill=neg?'#ffdeeb':pos?'#c8f2e6':'#eee8ff';
        art+=rect(x,119,109,56,fill,7)+text(x+54,153,i+' / '+v,23,color,700)
          +text(x+54,209,neg?'Negative':pos?'Positive':'Skip',20,color,700);
      }
      return art+text(320,251,'Recognized stars determine the label',22,'#202238',650);
    },
    readout:v=>v===4?'A rating of one or lower is negative, three or higher positive.':'A rating of two or lower is negative, four or higher positive.'
  },
  {
    section:4,refs:[['4',18]],
    label:'Maintenance question',min:1,max:3,step:1,value:2,h:215,
    alt:'Select a maintenance decision documented for Pang and Lee’s movie-review polarity dataset.',
    note:"Appendix Figure 4 documents a custodian, version history and older releases. Follow those entries to identify how a result can be reproduced.",
    draw:(v,g)=>{
      const {text,rect,line,circle}=g;
      const entries=[['Who helps?','Bo Pang maintains the data.'],['What changed?','Later README and diff files list fixes.'],['Can I reproduce it?','Earlier releases are still kept.']];
      let art='';
      for(const [i,[lab]] of entries.entries()){
        const x=10+208*i,active=i+1===v;
        art+=rect(x,32,203,61,active?'#6746ce':'#eee8ff',8)+text(x+101,69,lab,21,active?'#fff':'#4935a0',700);
        if(active)art+=line(x+101,93,x+101,119,'#6746ce',3)+circle(x+101,118,5,'#6746ce');
      }
      return art+rect(16,128,608,52,'#dceaff',7)+text(320,161,entries[v-1][1],23,'#285db5',700);
    },
    readout:v=>['The appendix lists contact routes for Bo Pang and Lillian Lee.','Version-specific notes document known errors and updates.','Keeping an older release allows a past result to be checked against its original inputs.'][v-1]
  },
  {
    section:5,refs:[],
    label:'Add field records',min:0,max:2,step:1,value:0,h:201,
    alt:'Adding camera operating hours and rejected-frame counts makes a new release more useful for dusk activity surveys.',
    note:"Invented follow-up. Camera operating hours and rejection counts answer different parts of a comparison between evening and daytime coverage.",
    draw:(v,g)=>{
      const {text,rect,circle}=g;
      const entries=[['Released photos','Present'],['Camera-hours',v>=1?'Logged':'Unknown'],['Rejected frames',v>=2?'Logged':'Unknown']];
      let art='';
      for(const [i,[name,status]] of entries.entries()){
        const y=19+57*i,has=i<=v;
        art+=circle(31,y+20,9,has?'#00796e':'#b52e62')+text(52,y+27,name,23,'#202238',700,'start')
          +rect(318,y,295,42,has?'#c8f2e6':'#ffdeeb',7)+text(466,y+28,status,23,has?'#00796e':'#b52e62',700);
      }
      return art;
    },
    readout:v=>['The released folder supports identification within its scope.','Effort is now known, but unequal filtering can still affect rates.','Effort and exclusions are documented. Check comparable triggers and repeat sightings before interpreting the survey.'][v]
  },
{
  label: "Trace the rejected frame through revision",
  min: 1,
  max: 4,
  step: 1,
  value: 2,
  h: 232,
  alt: "One dim frame is captured, excluded, counted in a rejection log, then recovered from a separately kept raw archive in a later version.",
  note: "Invented field record. A rejected dim frame may disappear from the release while its exclusion reason remains essential for assessing what the dataset represents.",
  draw: (v,g)=>{

  const {text,rect,arrow,path,circle}=g;
  const xs=[24,183,342,501], heads=['Capture','Filter','Record','Review'], colors=['#235cb4','#ba3863','#6141c8','#00796e'];
  let art='';
  for(const [i,x] of xs.entries()){
    const a=i<v,ink=a?colors[i]:'#a8a2b6';
    art+=rect(x,31,116,81,a?'#f0edfa':'#f6f5fb',8,ink,2)
      +text(x+58,140,heads[i],21,'#202238',700);
    if(i<3)art+=arrow(x+119,72,x+153,72,i+1<v?'#6141c8':'#d7d2e1',2);
    if(i===0||i===3)art+=path('M'+(x+20)+' 95 l22 -25 l16 13 l12 -9 l25 21 Z',ink,2,v>i&&i===3?'#c8f2e6':'#dceaff');
    if(i===1)art+=path('M'+(x+43)+' 55 l30 31 m0 -31 l-30 31',ink,4);
    if(i===2)for(let j=0;j<3;j++)art+=g.line(x+29,56+j*15,x+86,56+j*15,ink,2.5);
  }
  return art+circle(xs[v-1]+58,165,5,colors[v-1])
    +text(320,212,['Original dim frame','Excluded from release 1','Reason is logged','Re-reviewed for release 2'][v-1],23,'#202238',700);

},
  readout: v=>["The camera captures a dim frame.","Release 1 excludes it because it cannot be labeled reliably.","The rejection log records why this capture is absent.","Staff retain the old record and record a new review in release 2."][v-1],
  section: 4,
  refs: [

]
}
];
