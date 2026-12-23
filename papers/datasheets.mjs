export default {
  id:'datasheets',
  title:'Datasheets for Datasets',
  authors:'Timnit Gebru et al.',
  source:'https://arxiv.org/abs/1803.09010v8',
  year:2018,
  intro:"A park releases a good collection of photos for identifying birds. A second study wants to count visits by time of day. The park’s notes about the camera and rejected photos can matter more for that study than the labels on the kept photos.",
  sections:[
    {
      heading:"What does a released bird photo represent?",
      text:"Follow a public wren photo back to its camera. The camera produced a picture at a time and place. A reviewer chose the label “wren,” decided how sure they were and kept the image. A **datasheet** records how those decisions happened. It can explain, for example, that the camera only worked during daylight. For a count of visits, the label makes sense alongside the time when a visit could have been observed.",
      figure:{
        alt:'A bird photo travels from a trail camera through human labeling to a published photo collection.',
        label:'Record stage',min:1,max:3,step:1,value:1,
        h:220,
        draw:(v,g)=>{
          const {text,rect,circle,path,line,flow}=g;
          const active=[112,320,544][v-1];
          let svg=path('M18 155 Q61 146 102 153 T200 153','#00796e',3);
          svg+=rect(31,40,18,112,'#c34e0e',5)+rect(46,67,56,40,'#202238',7)+circle(81,87,11,'#dceaff')+circle(81,87,4,'#285db5');
          svg+=path('M101 78 L188 53 M101 96 L188 116','#7152dc',2)+path('M145 122 Q133 105 154 97 Q168 69 181 81 Q187 84 184 93 L193 96 L182 100 Q171 123 145 122 L133 128 Z','#00796e',2,'#c8f2e6')+circle(178,88,2.5,'#202238');
          svg+=flow(199,91,244,91);
          svg+=rect(260,43,123,112,'#dceaff',7)+rect(270,53,103,64,'#c8f2e6',4)+path('M282 109 L308 76 L324 95 L346 66 L368 109 Z','#00796e',2,'#00796e');
          svg+=circle(342,67,6,'#ffe1bd')+text(321,143,'Wren',23,'#285db5');
          svg+=flow(402,91,451,91);
          svg+=path('M471 151 L471 60 Q471 52 481 52 H516 L532 65 H607 Q615 65 615 73 V151 Z','#6746ce',2,'#e6ddff');
          svg+=rect(493,80,92,66,'#ffffff',5,'#6746ce',2)+line(506,101,571,101,'#6746ce',3)+line(506,116,565,116,'#6746ce',3)+line(506,130,550,130,'#6746ce',3);
          return svg+line(active-58,201,active+58,201,'#6141c8',5)+text(112,190,'Capture',24)+text(320,190,'Label',24)+text(544,190,'Release',24);
        },
        note:"Follow one trail photo from camera to shared folder. Check when someone adds its label.",
        readout:v=>['Capture one photograph under a particular trail condition.','Name the bird and record who made that judgment.','Release the selected data with the datasheet that describes its preparation.'][v-1]
      }
    },
    {
      heading:"Which photos disappeared before publication?",
      text:"Start with ten pictures, six bright and four dim. Remove two dim ones because the bird species could not be identified in them. The release now has eight pictures, of which two are dim. The original four out of ten made 40%; the released two out of eight make 25%.\nMove the filter and compare both the dim count and the total. The count of visits on the trail did not change. To study those visits, keep track of camera operating hours and how many photos were skipped.",
      figure:{
        alt:'Ten bird-photo thumbnails, with dim photos removed as the brightness requirement grows.',
        label:'Dim photos removed',min:0,max:4,step:1,value:2,h:197,
        draw:(v,g)=>{
          const {text,rect,circle,path,line}=g;
          let svg=text(191,31,'Sunny photos',23,'#c34e0e',700)+text(505,31,'Dim photos',23,'#285db5',700);
          for(let i=0;i<10;i++){
            const x=18+i*61+(i>=6?9:0),dim=i>=6,removed=dim&&i-6<v;
            svg+=rect(x,57,54,77,removed?'#f7f7fa':dim?'#dceaff':'#ffe1bd',6,removed?'#c3c1d1':'none',2);
            if(removed){
              svg+=line(x+12,81,x+42,111,'#686982',3)+line(x+42,81,x+12,111,'#686982',3);
            }else{
              svg+=circle(x+42,72,6,dim?'#285db5':'#c34e0e')+path('M'+(x+8)+' 111 q 7 -18 20 -16 q 1 -14 10 -10 l 6 7 l -5 4 q -6 20 -30 15 z','#202238',1.6,'#202238');
              svg+=line(x+5,115,x+48,115,dim?'#285db5':'#c34e0e',2);
            }
          }
          return svg+text(320,176,(10-v)+' photos kept · '+(4-v)+' from dim scenes',25,'#202238',700);
        },
        note:"Invented brightness filter. Crossed frames stay in the illustrated capture log and disappear from the release.",
        readout:v=>(4-v)+' of 4 dim photos remain. All 6 sunny photos remain.'
      }
    },
    {
      heading:"Who attached the “wren” label?",
      text:"Follow a dim image that was sharp enough to keep. A ranger calls the bird a wren after comparing its shape. The original image and timestamp come from the camera. The species name comes from a reviewer. Store who assigned labels, which rule they used and where a later user can ask for a correction.\nIn the rejected set, retain the reason for removal even if the frames are not released. Otherwise a later reader can’t distinguish a day with no captures from a day when every capture failed the filter.",
      figure:{
        alt:'A dim trail camera image becomes a labeled wren record, with capture time and who identified the bird.',
        label:'Information revealed',min:1,max:3,step:1,value:3,
        h:216,
        draw:(v,g)=>{
          const {rect,text,path,circle,line,flow}=g;
          let svg=rect(24,30,182,126,'#dceaff',10)+circle(161,58,12,'#285db5');
          svg+=path('M44 135 Q57 96 91 105 Q99 75 122 84 L141 97 L126 107 Q111 136 44 135 Z','#202238',2,'#202238');
          svg+=line(40,140,187,140,'#285db5',3)+text(115,187,'Original frame',23,'#285db5',700);
          svg+=flow(222,95,312,95)+text(267,72,'Review',21,'#4935a0',700)+rect(332,29,282,140,'#f6f2ff',10,'#6746ce',2);
          if(v>=2)svg+=text(351,63,'20:18 · Main trail',23,'#4935a0',700,'start')+line(352,77,589,77,'#e6ddff',2);
          if(v>=2)svg+=text(352,108,'Species: wren',23,'#202238',650,'start');
          if(v===3)svg+=rect(342,115,252,33,'#c8f2e6',5)+text(352,138,'Checked by ranger',22,'#00796e',650,'start');
          return svg+text(473,198,v===1?'Record still empty':'Released record',23,'#4935a0',700);
        },
        note:"Invented record with separate fields for capture, review and label.",
        readout:v=>['The original image is one observation.','The release records the time and location beside a species label.','Knowing who checked the label helps a later reader interpret it.'][v-1]
      },
      after:"To compare activity by time, you need observation effort and counts of unusable frames in each window. One label record supplies evidence about its own image only."
    },
    {
      heading:"Which questions belong in the datasheet?",
      text:"Write down that the goal is an identification field guide, then describe the composition: photos, labels and known exclusions. In the collection and preparation records, document hours, locations, filters and how each label was assigned. In uses, distribution and maintenance, say which tasks the data can support, how to get the release and how to report a problem or find a new version. These are the seven groups of proposed questions in §3.\nLook for the collection hours in the excerpt. If they weren’t saved, mark them unknown. The next team can now collect that record deliberately.",
      aside:{
        title:'Write down the source of each label',
        body:"Section 3.4 asks about preprocessing, cleaning, labeling, software and access to raw data. A ranger judgment and an automatically copied tag need different provenance because they support different reliability checks.",
        ref:'Section 3.4'
      },
      figure:{
        alt:'Three trail-camera datasheet excerpts, for collection, intended use and maintenance.',
        label:'Datasheet excerpt',min:1,max:3,step:1,value:1,h:234,
        draw:(v,g)=>{
          const {text,rect,path,line,circle}=g;
          let svg=path('M80 206 V42 Q80 29 93 29 H518 L553 63 V206 Z','#6746ce',2,'#f6f2ff');
          svg+=path('M518 29 V63 H553','#6746ce',2,'#e6ddff');
          svg+=line(109,100,522,100,'#c5afea',2);
          svg+=text(111,82,'Trail-camera photos',25,'#4935a0',700,'start');
          const stamps=['M464 63 h25 v18 h-25 z M469 61 l4 -5 h9 l4 5','M463 59 l12 3 l12 -3 v20 l-12 3 l-12 -3 z M475 62 v20','M463 70 q8 -13 19 -4 l4 4 m0 -9 v9 h-9 m-14 2 q8 13 19 4'];
          svg+=path(stamps[v-1],'#00796e',2.5);
          svg+=circle(110,127,5,'#00796e')+text(128,134,['Collection','Uses','Maintenance'][v-1],23,'#00796e',700,'start');
          const body=[['Main trail cameras only.','Two of four dim photos were removed.'],['Practice identifying trail birds.','No test for dusk activity.'],['Park staff review label corrections.','Cite the version used in your study.']][v-1];
          svg+=text(110,165,body[0],22,'#202238',600,'start')+text(110,193,body[1],22,'#202238',600,'start');
          return svg;
        },
        note:"Invented datasheet excerpts. A reader can distinguish an available record from an unanswered question.",
        readout:v=>['How did the photos get here?','Which proposed uses can these photos support?','Who fixes a wrong label?'][v-1]
      }
    },
    {
      heading:"What did the authors recover about movie reviews?",
      text:"Appendix Figure 3 reconstructs the Pang and Lee movie-review dataset. For reviews rated out of five, at least four stars give a positive label and two or fewer give a negative label. Midrange reviews are dropped. Explicit rating text is also removed so a reader or model uses the review text rather than copying the star rating.\nTry three stars. The resulting dataset offers no training example for this case, which could matter when a new task needs to recognize mixed opinions.",
      after:"The authors documented the rating rule and recorded the collection timeframe as unknown to them. The first supports a concrete finding about selection. The second marks missing evidence a user would need for period-specific claims.",
      figure:{
        alt:'Five-star review scores split into two labeled groups and an omitted middle, following the appendix.',
        label:'Stars in an incoming review',min:1,max:5,step:1,value:3,
        h:188,
        draw:(v,g)=>{
          const {text,rect,arrow}=g;
          let svg='';
          const fill=['#ffdeeb','#ffdeeb','#eee8ff','#c8f2e6','#c8f2e6'];
          for(let i=0;i<5;i++){
            const x=20+122*i;
            if(i===v-1)svg+=rect(x-4,14,120,69,'none',9,'#6141c8',3);
            svg+=rect(x,18,112,61,fill[i],8)+text(x+56,57,(i+1)+' / 5',25);
            svg+=arrow(x+56,90,x+56,113,i===v-1?'#6141c8':'#b5afc3',i===v-1?4:2);
          }
          svg+=rect(20,121,234,45,'#ffdeeb',8)+text(137,151,'Negative',23,'#b52e62',700);
          svg+=rect(264,121,112,45,'#eee8ff',8)+text(320,151,'Omit',23,'#4935a0',700);
          return svg+rect(386,121,234,45,'#c8f2e6',8)+text(503,151,'Positive',23,'#00796e',700);
        },
        note:"Source rule from Appendix Figure 3, illustrated for whole-star reviews on a five-star scale. The four-star scale has its own rule.",
        readout:v=>v+' out of 5 stars '+(v<=2?'becomes a negative label.':v===3?'is omitted from this dataset.':'becomes a positive label.')
      }
    }
  ],
  takeaway:"A datasheet tells readers why the files were collected, how they were picked and labeled, and who looks after them. A new reader can check whether the files answer their question.",
  check:{
    question:"One camera logged 30 retained bird photos in ten day hours and four in two night hours. What do those counts let you compare, and what would you need to ask about filtering?",
    answer:"The retained capture rates are three per camera-hour by day and two at night. Compare rejection counts and detection conditions by time of day before inferring bird activity. If repeated frames show the same visit, use an event-counting rule as well. The datasheet should record the pipeline needed to reconstruct those denominators."
  }
};
