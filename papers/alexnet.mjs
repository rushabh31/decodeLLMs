export default {
 id:'alexnet', year:2012, title:'ImageNet Classification with Deep Convolutional Neural Networks',
 authors:'Alex Krizhevsky, Ilya Sutskever and Geoffrey E. Hinton',
 source:'https://papers.nips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf',
 intro:'A leopard fills just one corner of a photograph. How can a network find clues there and combine them into a ranked list of animal names?',
 sections:[
  {heading:'Give the image a route to a prediction',
   text:"Start with a color photograph of a leopard. A camera gives the model rows of colored pixels. The network turns the pixels into small maps of local clues, combines those clues across successive layers, then assigns a score to each of 1,000 labels. The training label tells the network which score should rise. The model is often called AlexNet.\nMove through the stages and watch what changes shape. The pixel grid gives one set of red, green, and blue values at each position. A feature map is another grid, but its entries describe the strength of a learned pattern rather than those original colors. The early maps still keep the clue’s approximate position in the photograph.\n\nLater layers can combine signs that belong together. A spotted patch can lie near the shape of a face and below two rounded ears. The final label scores summarize the photograph as a whole, so a useful clue in one corner can contribute to the decision.",
   figure:{h:206,alt:'A spotted drawing becomes maps of local clues, then a ranked prediction.',label:'Stage of the image prediction',min:1,max:3,step:1,value:1,
    draw(v,g){
     const {text,rect,circle,flow,path}=g
     return rect(43,46,149,117,'#ffe1bd',8)+path('M66 128Q71 78 123 86H152L169 105L145 124H107L91 143Z','#c34e0e',3,'#ffc891')
      +[[89,107],[108,98],[110,115],[130,106],[149,101]].map(([x,y])=>circle(x,y,4,'#202238')).join('')
      +(v>=2?flow(200,101,245,101):'')+[0,1,2].map(i=>rect(254+18*i,49+18*i,90,76,v>=2?['#dceaff','#e6ddff','#c8f2e6'][i]:'#f2f0f7',6,'#6746ce',2)).join('')
      +(v>=2?path('M302 93l20 18 25-12M302 122l22-11 26 19','#00796e',3):'')+(v===3?flow(394,102,455,102):'')
      +[0,1,2].map(i=>rect(468,56+32*i,v===3?116-i*23:35,22,v===3&&i===0?'#00796e':'#e6ddff',4)).join('')
      +text(117,192,'Pixels',23)+text(318,192,'Clue maps',23)+text(528,192,'Label scores',23)
    },readout:v=>['The camera records the leopard as rows of colored pixels.','Local filters turn pixel patches into maps of clues.','Later layers combine clues and produce a score for each label.'][v-1],note:'Invented leopard drawing and score bars. The original model was trained with ImageNet labels.'}},
  {heading:'Slide the same question across the photograph',
   text:"A filter is a small grid of weights. We can build one that gives a large score when a dark spot lies to the left of a bright patch. Place it over one patch, multiply weights by the corresponding pixel values and add. Now slide those same weights to another patch. One filter makes one **feature map**, a grid showing where that clue appeared. AlexNet’s first layer learned 96 filters, each looking at 11 by 11 pixels in three color channels.\nIn the toy row, the left weight is −1, so the calculation subtracts the left pixel from the right one. Equal values in the first position give −1 + 1 = 0. The middle comparison gives −1 + 4 = 3. Two bright values also give zero because the pattern depends on a change in brightness, not brightness alone.\n\nThe same arithmetic is reused at each location. This weight sharing lets a detector for a useful edge work on the left or right side of the photograph. A real filter also adds evidence across three color channels and can learn more complex patches.",
   figure:{h:230,alt:'A sliding two-cell filter scores three selected pixel pairs and fills the corresponding place on a feature map.',label:'Filter location',min:1,max:3,step:1,value:2,
    draw(v,g){
     const {text,rect,line,arrow}=g, ints=[1,1,4,4], scores=[0,3,0]
     return text(186,36,'Toy pixel values',23)+text(495,36,'ReLU map',23)
      +ints.map((n,i)=>rect(62+62*i,69,57,60,n===1?'#dceaff':'#8eabec',5)+text(90+62*i,108,n,24)).join('')
      +rect(60+62*(v-1),66,122,66,'none',5,'#6746ce',4)+arrow(323,100,375,100)
      +scores.map((n,i)=>rect(386+66*i,69,58,60,i===v-1?'#c8f2e6':'#f2f0f7',5)+text(415+66*i,108,i===v-1?n:'·',24,'#00796e')).join('')
      +text(320,190,'−1 × '+ints[v-1]+' + 1 × '+ints[v]+' = '+scores[v-1],24,'#6746ce')
    },readout(v){return 'At location '+v+', the filter compares left and right. Its response is '+[0,3,0][v-1]+'.'},
    note:'Toy one-row filter with weights [−1, +1]. Reusing weights across positions is the key operation.'}},
  {heading:'Keep a positive response and pool nearby clues',
   text:"The filter’s score becomes zero if it is negative, while a positive score passes through unchanged. This **ReLU** helps layers build nonlinear rules. After some convolutional layers, AlexNet also keeps the largest response within a small window, a step called **max pooling**. It preserves a strong nearby clue while giving up its exact position within that window.\nThink of ReLU as a gate for one response. A score of −3 becomes 0, while a score of 5 remains 5. Max pooling happens afterward and compares several such activations in the same neighborhood.\n\nIn the drawing, moving the response from cell one to cell two changes its location in the feature map, but the pool still reads 5. Move it to cell four and the first pool loses the response, giving 0. The method can tolerate a small move when a clue stays in the same neighborhood. It supplies no guarantee that a larger move leaves the pooled result unchanged.",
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
    note:'Invented one-row pooling window. Actual AlexNet pooling used overlapping 3 × 3 windows with stride 2.'},
   aside:{title:'Why does taking a maximum help?',ref:'Sections 3.1 and 3.4',formula:'max(0, z) · max(0, 5, 0) = 5',body:'The two max operations act on different things. ReLU compares one filter score z to zero. Pooling compares several nearby scores in one map. The output of a pool can stay fixed when a feature moves slightly, even though the underlying feature map changes.'}},
  {heading:'Combine maps into ranked animal names',
   text:"Later filters combine several maps rather than reading pixels directly. After five convolutional layers, three fully connected layers combine the remaining clues. The final scores go through **softmax**, which turns them into probabilities that add to one. A trial counts as a top-1 success only if the first label is right. It counts as a top-5 success if the correct label is anywhere in the first five.\nA fully connected layer can use information from all of the entries that feed it. For the leopard it can combine spots in a corner with face-shape clues elsewhere. The last layer assigns the label scores. Softmax makes a larger score correspond to a larger share by exponentiating the scores and dividing by the sum.\n\nKeep the photograph and scores fixed as you switch the evaluation. The correct label, leopard, stays in second place. Counting only the first prediction produces an error. Checking the first five produces a success without changing anything about what the network predicted.",
   figure:{h:249,alt:'The same toy predictions count as a top-one miss or a top-five success depending on the selected cutoff.',label:'Evaluate the first labels',min:1,max:5,step:4,value:1,
    draw(v,g){
     const {text,rect}=g
     return ['Jaguar','Leopard','Cheetah','Cat','Lynx'].map((a,i)=>{
      const y=18+40*i,on=i<v
      return rect(42,y,233,34,on?'#e6ddff':'#f2f0f7',5)+text(57,y+23,(i+1)+'. '+a,21,on?'#6746ce':'#777389',650,'start')
     }).join('')+rect(320,65,285,80,v===5?'#c8f2e6':'#ffdeeb',9)
      +text(463,97,'Correct label: leopard',23)+text(463,126,v===5?'Included':'Outside cutoff',23,v===5?'#00796e':'#b52e62')
    },readout(v){return v===1?'Jaguar ranks first, so this is a top-1 error.':'Leopard ranks second, so the top-five list contains the answer.'},
    note:'Invented ranking. The same image can count differently under the two error definitions.'}},
  {heading:'Check the claim on held-out images',
   text:"On the ILSVRC-2010 test set, the reported CNN had 17.0% top-5 error. The comparison using SIFT descriptors and Fisher vectors had 25.7%. On the separate 2012 test set, the seven-network entry reached 15.3%, while the next-best competition entry reached 26.2%. The 2012 entry combined models, including two pretrained on a larger release of ImageNet. Its score is evidence about the complete system.\nA held-out test uses labeled images excluded from the training examples. The reported error is the fraction of test photos whose reference label falls outside the first five predictions. A difference of 8.7 percentage points between 25.7% and 17.0% means roughly nine fewer misses per hundred test images in that comparison.\n\nFlip the averaging setting. A crop is a cutout of the original image, and combining predictions from several views can help when one cuts off a useful clue. The change from 18.3% to 17.0% measures that choice within the CNN setup. The 2012 comparison is a separate evaluation.",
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
    note:'Reported ILSVRC-2010 results from Table 1 and footnote 5. Averaging combines predictions from several views of the same test image.'}}
 ],
 takeaway:'AlexNet reused local filters, combined their clues through depth, and learned the entire classifier from labeled images.',
 check:{question:'If the strongest spot moves one cell but remains in the same pooling window, what changes in the map and in the pooled result?',answer:"The filter’s strongest response moves to a new map cell. If that response remains the maximum inside the same window, its pooled value stays the same.\nFor example, the high value 5 can move from cell two to cell three while both still belong to positions one through three. Moving it outside that window can lower this pool’s result, even when a neighboring pool would still see the same activation."}
}
