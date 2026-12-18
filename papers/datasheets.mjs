export default {
  id:'datasheets',
  title:'Datasheets for Datasets',
  authors:'Timnit Gebru et al.',
  source:'https://arxiv.org/abs/1803.09010v8',
  year:2018,
  intro:'A folder of trail-camera photos tells you which birds the camera saw. Where can you find out when the cameras ran, what got removed, and whether the photos suit your project?',
  sections:[
    {
      heading:'Follow a photo into the dataset',
      text:'A park installs cameras along its main trail to make a field guide. A photograph is one **example** in the dataset. A name such as “wren,” added by a reviewer, is its **label**. The released folder contains selected photos and their labels. A **datasheet** gives the folder a record of why, where and how it was made.\n\nMonths later, someone asks whether birds visit the trail more often at dusk. The photos look relevant. To see whether they can answer that question, follow one capture through to the release.\nRead the first image as a record created by a camera in a particular place and time. The label is an interpretation added afterward. A datasheet gives the next reader a way to distinguish those two sources of information.',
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
        note:'Fictional bird-photo dataset. A record of how it was made helps readers interpret the files.',
        readout:v=>['Capture one photograph under a particular trail condition.','Name the bird and record who made that judgment.','Release the selected data with the datasheet that describes its preparation.'][v-1]
      }
    },
    {
      heading:'Document the photos that never made it in',
      text:'Suppose that on one trial the cameras captured six sunny images and four dim ones. The park removes two dim images too blurry to identify the bird confidently. The release now has eight photos, with just two dim scenes. The field guide gains clearer pictures. Someone counting photos of birds at dusk would see half the recorded dim scenes.\n\nThe slider simulates tightening the brightness rule. Count the retained photos and then ask what the folder cannot tell you about the ones that were dropped.\nAt the starting condition, four of ten recorded images are dim. Removing two makes dim images two of eight, or 25% instead of 40%. The reported share changes even if exactly the same birds used the trail.',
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
        note:'Fictional brightness filter. The cross marks a photo excluded from the released folder.',
        readout:v=>(4-v)+' of 4 dim photos remain. All 6 sunny photos remain.'
      }
    },
    {
      heading:'Keep the trail from capture to label',
      text:'One dim frame makes it through the filter. A ranger supports a “wren” label by looking at the bird’s shape. The other dim frames are too faint for an identification. The park leaves out the unidentifiable frames and records that reason. It also records the reviewers’ instructions, who applied the labels and where someone can request a correction. Those details let later users decide whether a label fits their task.\nThe filter decided whether staff would see the frame. The reviewer decided which label to attach once they saw it. Keeping both events in the record helps trace whether an absence arose in collection, filtering, or labeling.',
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
        note:'Fictional record. The label, its source and basic collection context travel with this example.',
        readout:v=>['The original image is one observation.','The release records the time and location beside a species label.','Knowing who checked the label helps a later reader interpret it.'][v-1]
      },
      after:'The time tells us when this picture was taken. To compare activity by time of day, we would also need camera operating hours and the number of unusable frames in each time window. No amount of detail on a single kept photo can restore those counts.'
    },
    {
      heading:'Make the file useful at each stage',
      text:'The park opens the datasheet with its motivation, making a field guide, and describes the composition, the photos and labels it contains. The collection and preparation sections document where and when the cameras ran and how staff filtered and labeled the images. The uses, distribution and maintenance sections cover suitable projects, how to get a copy and how changes will be handled. These are the seven groups of questions in Section 3.\n\nThe park could fill the datasheet out as it works. If it expects a future dusk survey, it can keep camera-hours and rejection counts before they are lost.\nOpen the collection excerpt and look for a date range or a statement of missingness. A location map and a label list answer useful questions, but neither tells a surveyor how long each camera was active.',
      aside:{
        title:'Write down the source of each label',
        body:'Section 3.4 asks about preprocessing, cleaning and labeling, access to raw data, and availability of the software used. A species name checked by a ranger and one copied from an automated tag need different descriptions. A future reader can then judge whether to reuse the labels or check them again.',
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
        note:'Fictional answers. A public datasheet can show practical limits and point readers to the team responsible for updates.',
        readout:v=>['How did the photos get here?','Which proposed uses can these photos support?','Who fixes a wrong label?'][v-1]
      }
    },
    {
      heading:'A record of real selection choices',
      text:'In Appendix Figure 3, the authors document Pang and Lee’s movie-review dataset. A review needed a recognizable star rating. For reviews scored out of five, four or more stars became positive and two or fewer became negative. Middle ratings were dropped, and explicit rating text was removed from the reviews used as inputs. A program then had to infer sentiment from the remaining words.\n\nThe rule matters for reuse. If you need a model to distinguish mixed opinions from strongly positive and negative ones, these labels leave out the very examples needed to practice that decision.\nTry three stars, then one and five. Here a neutral opinion is outside the retained extremes, while a one-star review becomes negative and a five-star review becomes positive. That choice defines the classification task downstream.',
      after:'The datasheet authors could recover the labeling rule from existing documentation. They marked the collection timeframe as unknown to them. These are distinct kinds of evidence. The rule explains a known selection effect, while the unknown timeframe leaves open whether the reviews represent the period your project covers.',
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
        note:'Whole-star examples of the five-star rating rule in Appendix Figure 3. The appendix describes a separate rule for reviews scored out of four.',
        readout:v=>v+' out of 5 stars '+(v<=2?'becomes a negative label.':v===3?'is omitted from this dataset.':'becomes a positive label.')
      }
    }
  ],
  takeaway:'A dataset is fit for a new job only if its documented collection and preparation support the claims you want to make.',
  check:{
    question:'A researcher wants to compare how often birds appear during the day and at night. What should they check in the park’s datasheet?',
    answer:'Check which cameras ran during each period, how long they ran and how many images were removed. If that information is missing, keep using the photos to teach identification and collect additional data to compare activity.\nCompute any activity rate only once you know the observation effort, for example retained bird events per camera-hour in each window. Compare detection conditions and account for repeated frames as well. Counting fewer retained night photos can reflect the brightness filter or fewer operating hours, even if the same number of birds visited.'
  }
};
