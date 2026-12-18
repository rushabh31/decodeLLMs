export default {
  id:'datasheets',
  title:'Datasheets for Datasets',
  authors:'Timnit Gebru et al.',
  source:'https://arxiv.org/abs/1803.09010',
  year:2018,
  intro:'A folder of trail-camera photos tells you which birds the camera saw. Where can you find out when the cameras ran, what got removed, and whether the photos suit your project?',
  sections:[
    {
      heading:'Follow a photo into the dataset',
      text:'Imagine a park making a bird field guide. Its cameras take pictures at a particular place and time. Someone sorts those pictures, labels species and publishes a folder. Each decision changes what another team can learn from the photos. A **datasheet** records those decisions and travels with the dataset.',
      figure:{
        alt:'A bird photo travels from a trail camera through human labeling to a published photo collection.',
        h:220,
        draw:(v,g)=>{
          const {text,rect,circle,path,line,flow}=g;
          let svg=path('M18 155 Q61 146 102 153 T200 153','#00796e',3);
          svg+=rect(31,40,18,112,'#c34e0e',5)+rect(46,67,56,40,'#202238',7)+circle(81,87,11,'#dceaff')+circle(81,87,4,'#285db5');
          svg+=path('M101 78 L188 53 M101 96 L188 116','#7152dc',2)+path('M145 122 Q133 105 154 97 Q168 69 181 81 Q187 84 184 93 L193 96 L182 100 Q171 123 145 122 L133 128 Z','#00796e',2,'#c8f2e6')+circle(178,88,2.5,'#202238');
          svg+=flow(199,91,244,91);
          svg+=rect(260,43,123,112,'#dceaff',7)+rect(270,53,103,64,'#c8f2e6',4)+path('M282 109 L308 76 L324 95 L346 66 L368 109 Z','#00796e',2,'#00796e');
          svg+=circle(342,67,6,'#ffe1bd')+text(321,143,'Wren',23,'#285db5');
          svg+=flow(402,91,451,91);
          svg+=path('M471 151 L471 60 Q471 52 481 52 H516 L532 65 H607 Q615 65 615 73 V151 Z','#6746ce',2,'#e6ddff');
          svg+=rect(493,80,92,66,'#ffffff',5,'#6746ce',2)+line(506,101,571,101,'#6746ce',3)+line(506,116,565,116,'#6746ce',3)+line(506,130,550,130,'#6746ce',3);
          return svg+text(112,190,'Capture',24)+text(320,190,'Label',24)+text(544,190,'Release',24);
        },
        note:'Fictional bird-photo dataset. A record of how it was made helps readers interpret the files.'
      }
    },
    {
      heading:'Document the photos that never made it in',
      text:'A dataset can only represent what its collection process could see. Suppose the park photographed six sunny scenes and four dim ones. A brightness filter can make the folder easier to browse while leaving out much of the evening activity. Dates, locations and filtering rules help future users tell a gap in the data from a pattern in the world.',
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
      heading:'Make the file useful at each stage',
      text:'Section 3 groups the questions into seven parts, from **motivation** and **composition** through collection, preparation, uses, distribution and maintenance. The park records why it collected the images, which scenes are represented, how staff assigned species labels, who can access files and who handles corrections. Thinking through these questions can change the collection itself. The park might schedule more evening captures before release.',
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
          svg+=circle(110,127,5,'#00796e')+text(128,134,['Collection','Uses','Maintenance'][v-1],23,'#00796e',700,'start');
          const body=[['Cameras face the main trail.','A filter removes very dark photos.'],['Practice identifying trail birds.','Surveying night activity needs more data.'],['Park staff review label corrections.','Each release has a version number.']][v-1];
          svg+=text(110,165,body[0],22,'#202238',600,'start')+text(110,193,body[1],22,'#202238',600,'start');
          return svg;
        },
        note:'Fictional answers. A public datasheet can show practical limits and point readers to the team responsible for updates.',
        readout:v=>['How did the photos get here?','Which proposed uses can these photos support?','Who fixes a wrong label?'][v-1]
      }
    },
    {
      heading:'A record of real selection choices',
      text:'In the paper’s appendix, the authors document Pang and Lee’s movie-review dataset. Reviews needed a recognizable star rating. For reviews scored out of five, at least four stars meant positive, two or fewer meant negative, and middle ratings were dropped. The rating text was then removed from the input. A balanced set of positive and negative reviews still leaves the middle out.',
      after:'The appendix marks several details, such as the collection timeframe, as unknown to its authors. Recording a gap gives future users a concrete question to investigate.',
      figure:{
        alt:'Five-star review scores split into two labeled groups and an omitted middle, following the appendix.',
        h:188,
        draw:(v,g)=>{
          const {text,rect,arrow}=g;
          let svg='';
          const fill=['#ffdeeb','#ffdeeb','#eee8ff','#c8f2e6','#c8f2e6'];
          for(let i=0;i<5;i++){
            const x=20+122*i;
            svg+=rect(x,18,112,61,fill[i],8)+text(x+56,57,(i+1)+' / 5',25);
            svg+=arrow(x+56,90,x+56,113);
          }
          svg+=rect(20,121,234,45,'#ffdeeb',8)+text(137,151,'Negative',23,'#b52e62',700);
          svg+=rect(264,121,112,45,'#eee8ff',8)+text(320,151,'Omit',23,'#4935a0',700);
          return svg+rect(386,121,234,45,'#c8f2e6',8)+text(503,151,'Positive',23,'#00796e',700);
        },
        note:'Whole-star examples of the five-star rating rule in Appendix Figure 3. The appendix describes a separate rule for reviews scored out of four.'
      }
    }
  ],
  check:{
    question:'A researcher wants to compare how often birds appear during the day and at night. What should they check in the park’s datasheet?',
    answer:'Check where and when cameras ran and which images were filtered out. Dark photos may be missing even when birds were active, so counts in the released folder could misrepresent night activity.'
  }
};
