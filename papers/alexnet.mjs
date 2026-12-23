export default {
 id:'alexnet', year:2012, title:'ImageNet Classification with Deep Convolutional Neural Networks',
 authors:'Alex Krizhevsky, Ilya Sutskever and Geoffrey E. Hinton',
 source:'https://papers.nips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf',
 intro:"In our invented example, AlexNet gives jaguar the strongest score for a leopard photo. Leopard still appears in its first five guesses. See how small changes in brightness feed into the clues behind that list.",
 sections:[
  {heading:"Where does a local spot enter the prediction?",
   text:"Each tiny square of a color photo, or **pixel**, holds numbers for red, green and blue. AlexNet first checks small groups of those squares for learned patterns. It writes one grid of results for each kind of pattern. This is a **feature map**, a record of where a clue appears and how strong it is. Later stages can combine separate clues for dark spots and a curved outline. The last stage gives one score for each class in ImageNet, a collection of labeled photos.",
   figure:{h:206,alt:'A spotted drawing becomes maps of local clues, then a ranked prediction.',label:'Stage of the image prediction',min:1,max:3,step:1,value:1,
    draw(v,g){
     const {text,rect,circle,flow,path}=g
     return rect(43,46,149,117,'#ffe1bd',8)+path('M66 128Q71 78 123 86H152L169 105L145 124H107L91 143Z','#c34e0e',3,'#ffc891')
      +[[89,107],[108,98],[110,115],[130,106],[149,101]].map(([x,y])=>circle(x,y,4,'#202238')).join('')
      +(v>=2?flow(200,101,245,101):'')+[0,1,2].map(i=>rect(254+18*i,49+18*i,90,76,v>=2?['#dceaff','#e6ddff','#c8f2e6'][i]:'#f2f0f7',6,'#6746ce',2)).join('')
      +(v>=2?path('M302 93l20 18 25-12M302 122l22-11 26 19','#00796e',3):'')+(v===3?flow(394,102,455,102):'')
      +[0,1,2].map(i=>rect(468,56+32*i,v===3?116-i*23:35,22,v===3&&i===0?'#00796e':'#e6ddff',4)).join('')
      +text(117,192,'Pixels',23)+text(318,192,'Clue maps',23)+text(528,192,'Label scores',23)
    },readout:v=>['The camera records the leopard as rows of colored pixels.','Local filters turn pixel patches into maps of clues.','Later layers combine clues and produce a score for each label.'][v-1],note:"Invented leopard picture and score bars. The original network learned from ImageNet labels."}},
  {heading:"How does the same filter read a second patch?",
   text:"Read a row of two brightness numbers. Multiply the first by −1 and the second by +1, then add. As [1, 1] passes under the check it gives −1 + 1 = 0. Move to [1, 4] and it gives −1 + 4 = 3. At [4, 4] it gives zero again. That little rule is a **filter**. It finds a rise in brightness and does the same calculation at every place. AlexNet’s first layer learned 96 filters, covering 11 × 11 pixels across three colors.",
   figure:{h:230,alt:'A sliding two-cell filter scores three selected pixel pairs and fills the corresponding place on a feature map.',label:'Filter location',min:1,max:3,step:1,value:2,
    draw(v,g){
     const {text,rect,line,arrow}=g, ints=[1,1,4,4], scores=[0,3,0]
     return text(186,36,'Toy pixel values',23)+text(495,36,'ReLU map',23)
      +ints.map((n,i)=>rect(62+62*i,69,57,60,n===1?'#dceaff':'#8eabec',5)+text(90+62*i,108,n,24)).join('')
      +rect(60+62*(v-1),66,122,66,'none',5,'#6746ce',4)+arrow(323,100,375,100)
      +scores.map((n,i)=>rect(386+66*i,69,58,60,i===v-1?'#c8f2e6':'#f2f0f7',5)+text(415+66*i,108,i===v-1?n:'·',24,'#00796e')).join('')
      +text(320,190,'−1 × '+ints[v-1]+' + 1 × '+ints[v]+' = '+scores[v-1],24,'#6746ce')
    },readout(v){return 'At location '+v+', the filter compares left and right. Its response is '+[0,3,0][v-1]+'.'},
    note:"Use the same brightness check at each spot along this row. The full program learns many checks and moves them around the picture."}},
  {heading:"Can a stronger spot move without changing the pool?",
   text:"First apply **ReLU** to an individual score, leaving positive responses and making a negative one zero. Next, some convolutional layers use **max pooling**, the highest remaining response within a neighborhood. In the toy, move a response of 5 from cell one to cell two. The first pool still contains 5. Move it to cell four and the first pool sees only zero.\nThis permits a little movement if it stays within the relevant window. The full model pools over overlapping 3 × 3 windows with stride 2.",
   figure:{h:234,alt:'Moving a positive response into and out of a pool window changes the maximum.',label:'Location of the spot response',min:1,max:4,step:1,value:2,
    draw(v,g){
     const {text,rect,arrow}=g
     return text(198,36,'Feature responses',23)+text(505,36,'Pooled score',23)
      +[1,2,3,4].map((i,j)=>rect(40+76*j,76,66,61,i===v?'#e6ddff':'#dceaff',7)
        +text(73+76*j,113,i===v?'5':'0',27,'#6746ce')).join('')
      +rect(35,70,231,74,'none',7,'#00796e',3)+arrow(363,103,430,103)
      +rect(454,68,104,72,'#c8f2e6',9)+text(506,115,v===4?'0':'5',34,'#00796e')
      +text(320,195,'The window includes positions 1–3',23)
    },readout(v){return v===4?'The strongest response is outside this pool, so the maximum here is 0.':'The response of 5 is inside the pool, so the maximum stays at 5.'},
    note:"Invented one-dimensional pooling demonstration. The strong feature can leave one window even if a nearby window still sees it."},
   aside:{title:'Why does taking a maximum help?',ref:'Sections 3.1 and 3.4',formula:'max(0, z) · max(0, 5, 0) = 5',body:"The max with zero applies to one activation. The max over neighboring locations operates later on several activations. They preserve different properties of the earlier map."}},
  {heading:"Which ranking qualifies as a correct answer?",
   text:"Five stages apply filters to local areas. Three stages after them can combine clues from any location in their inputs. Together they produce the final scores. A rule called **softmax** turns scores into positive amounts and divides each by their total to give shares across the 1,000 labels. In this invented ranked result, jaguar is first and leopard second. That is a **top-1 error**, but a **top-5 success** because the correct label appears in the first five.\nSwitch the metric and leave the scores untouched. The evaluator changes which ranks count, while the network’s output stays the same.",
   figure:{h:249,alt:'The same toy predictions count as a top-one miss or a top-five success depending on the selected cutoff.',label:'Evaluate the first labels',min:1,max:5,step:4,value:1,
    draw(v,g){
     const {text,rect}=g
     return ['Jaguar','Leopard','Cheetah','Cat','Lynx'].map((a,i)=>{
      const y=18+40*i,on=i<v
      return rect(42,y,233,34,on?'#e6ddff':'#f2f0f7',5)+text(57,y+23,(i+1)+'. '+a,21,on?'#6746ce':'#777389',650,'start')
     }).join('')+rect(320,65,285,80,v===5?'#c8f2e6':'#ffdeeb',9)
      +text(463,97,'Correct label: leopard',23)+text(463,126,v===5?'Included':'Outside cutoff',23,v===5?'#00796e':'#b52e62')
    },readout(v){return v===1?'Jaguar ranks first, so this is a top-1 error.':'Leopard ranks second, so the top-five list contains the answer.'},
    note:"Invented leopard ranking. Leopard’s rank remains second under both evaluation settings."}},
  {heading:"What was the measured improvement?",
   text:"On the ILSVRC-2010 held-out test set, Table 1 reports 17.0% top-5 error for the CNN, compared with 25.7% for SIFT and Fisher vectors. That is a gap of 8.7 percentage points. The CNN gives 18.3% without averaging predictions from ten crops.\nThe separate ILSVRC-2012 competition entry combines seven networks, two pretrained on a larger ImageNet release. It scores 15.3% versus 26.2% for the next-best entry. Those results use different years, images and system configurations. The crop control compares choices within the 2010 evaluation.",
   figure:{h:218,alt:'Bars compare the reported 2010 top-five error of SIFT plus Fisher vectors and the CNN. Selecting whether to average crops changes the CNN bar.',
    label:'Use ten-crop prediction averaging',min:0,max:1,step:1,value:1,
    draw(v,g){
     const {text,rect,line}=g
     return [['SIFT + FVs',25.7],['CNN',v?17:18.3]].map(([name,n],i)=>{
       const y=42+i*65
       return text(26,y+26,name,23,'#202238',650,'start')+rect(213,y,n*12.4,37,i?'#00796e':'#dceaff',4)+text(227+n*12.4,y+26,n.toFixed(1)+'%',22,i?'#00796e':'#285db5',650,'start')
     }).join('')+line(212,33,212,147)+text(320,188,'ILSVRC-2010 test · top-5 error',23)
    },
    readout:v=>v?'With ten-crop averaging the CNN has 17.0% top-five test error.':'With no crop averaging the CNN has 18.3% top-five test error.',
    note:"Reported ILSVRC-2010 Table 1 and footnote 5. The slider changes whether outputs from ten image crops are averaged."}}
 ],
 takeaway:"AlexNet learns small checks it can apply all over a picture. It combines their clues into a ranked list of names. To grade that list, you can check the first name alone or allow any of the first five.",
 check:{question:"A filter’s strongest response moves from the second cell to the third. Both lie in the first pooling window. What would change if it were the fourth cell instead?",answer:"Within the window, the feature response changes locations but the pool still returns its maximum. Moving the 5 into the fourth cell leaves the first pool without that response. It can then return a lower value even though a neighboring pool still sees 5."}
}
