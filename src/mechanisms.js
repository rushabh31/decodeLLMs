// Close-up views in the 640 × 280 canvas. Keys are collection number and
// section, never positions in the library. The reader supplies a zero-based step.
;(()=>{
 const {rect:R,circle:C,text:T,path:P,line:L,arrow:A}=PI
 const ink='#202437',muted='#555F75',violet='#4F40B8',paper='#FFFFFF'
 const blue='#DCEBFF',model='#E6E1FF',op='#FFEBB8',result='#C9F1E6',removed='#FFD8CF',quiet='#F1F3F8'
 const times=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
 const cell=(x,y,w,h,value,color=paper,focus=false,size=21)=>
   R(x,y,w,h,color,5,focus?violet:ink,focus?3:1.65)+T(x+w/2,y+h/2+size*.34,value,size,ink,700)
 const note=(s,y=260)=>T(320,y,s,21,ink,600)
 const matrix=(rows,selected,x=26,w=588,dy=56,y=20)=>rows.map((row,i)=>row.map((value,j)=>{
   const width=w/row.length
   return cell(x+j*width,y+i*dy,width-6,dy-7,value,i===selected?op:j?paper:blue,i===selected,20)
 }).join('')).join('')
 const strip=(items,y,which=-1,w=600,x=20,h=54)=>items.map((v,i)=>
   cell(x+i*w/items.length,y,w/items.length-5,h,v,i===which?op:blue,i===which)).join('')
 const drafts=(rows,s)=>times(s+1,i=>cell(32,17+i*86,180,68,rows[i][0],blue)+
   A(212,51+i*86,262,51+i*86)+cell(264,17+i*86,345,68,rows[i][1],i===s?op:result,i===s))
 const views={
  '8-4':s=>{
   const labels=['Six failures, four passes','15 pairs contain two failures','30 of 45 pairs have a pass']
   return T(320,36,labels[s],24)+times(10,i=>cell(22+i*60,54,54,50,i<6?'F':'P',i<6?removed:result))+
    (s===0?note('Choose two different draws',181):
     matrix([['All pairs','Two failures','Has a pass'],['10 × 9 ÷ 2','6 × 5 ÷ 2',s===2?'45 − 15':'?']],1,38,570,48,123)+
     note(s===1?'15 of 45 pairs fail':'30 ÷ 45 ≈ 66.7%'))
  },
  '9-4':s=>strip(['A','B','C'],24)+T(320,116,'One ranking · A above B above C',23)+
    (s?strip(['A > B','A > C','B > C'],151,s===2?0:-1):'')+
    (s===2?note('A vs B · sigmoid(2 − 1) ≈ 0.73'):''),
  '11-3':s=>strip(s?['User request']:['User request','Policy excerpt'],32,s?0:1)+
    T(320,129,s?'Student input':'Teacher input',22)+
    (s===2?A(320,146,320,179)+cell(64,182,512,65,'Target · reasoning and reply',result,true):''),
  '14-1':s=>drafts([['Example 1','9 + 4 = 13'],['Example 2','12 + 6 = 18'],['New prompt','13 + 8 = ?']],s),
  '15-2':s=>{
   const count=2*s+1
   return note('Independent guesses · ½ per digit',47)+times(count,i=>cell(36+i*116,87,104,70,'½',model))+
    note(['1 ÷ 2 = 50%','1 ÷ 8 = 12.5%','1 ÷ 32 ≈ 3.1%'][s],222)
  },
  '17-3':s=>drafts([['Toy example 1','Year?  →  1890'],['Toy example 2','Town?  →  Millford'],['New question','River source?  →  …']],s),
  '18-5':s=>strip(['Turn 1','Later turn','Last turn'],24,s)+
    strip(['One sentence',s?'—':'One sentence',s?'—':'One sentence'],98,s)+
    (s===2?A(518,152,518,187)+cell(110,189,492,67,'Training target · one-sentence reply',result,true):note(s?'Only the first turn keeps the rule':'Teacher sees the repeated rule',226)),
  '19-2':s=>note(['Early context · about 8K','Check each extension','Final context · 128K'][s],44)+
    times(16,i=>R(24+37*i,88,32,82,i===0?blue:s===2?result:quiet,4,ink,1.5))+
    (s===1?A(59,128,560,128,violet,3):'')+note(['One block ≈ 8K tokens','Recover short scores and test recall','16 × 8K positions'][s],232),
  '20-2':s=>times(3,r=>{
    const y=194-90*r
    return T(22,y+32,['Input','Layer 1','Layer 2'][r],21,ink,700,'start')+
     times(5,j=>cell(130+100*j,y,88,54,String(j),r<=s&&j===2*r?op:quiet,r===s&&j===2*r))+
     (r&&r<=s?A(174+200*(r-1),y+90,174+200*r,y+55,violet,2.5):'')
   }),
  '21-4':s=>note('Toy router · eight scores',38)+
    times(8,i=>cell(18+i*76,63,70,53,String([0,3,1,0,2,0,1,1][i]),!s?blue:i===1||i===4?op:quiet,s&&[1,4].includes(i)))+
    (s?A(129,117,129,167)+A(357,117,357,167)+cell(47,168,164,53,s===2?'73.1%':'Expert 2',model)+cell(275,168,164,53,s===2?'26.9%':'Expert 5',model):'')+
    (s===2?note('softmax(3, 2) · shares sum to one'):''),
  '22-1':s=>note('Content path · schematic dimensions',37)+
    times(8,i=>R(32+i%2*42,52+Math.floor(i/2)*39,36,35,blue,4,ink,1.65))+
    (s?A(112,128,244,128)+cell(246,90,124,75,'Latent',model,true):'')+
    (s===2?P('M370 128H416V83M416 128V175',ink,2)+C(416,128,4,ink)+
      times(2,i=>A(416,83+92*i,458,83+92*i)+cell(460,57+92*i,152,52,'Head '+(i+1),result)):'')+
    note(['Old token','Cache the shared code','Expand into content views'][s]),
  '23-2':s=>strip(['the','red',s?'train':'…',s===2?'arrives':'…'],41,s+1)+
    (s?A(s===1?392:542,96,s===1?392:542,168)+cell(72,170,502,64,s===1?'Base target after red · train':'Extra target after train · arrives',result,true):note('Read the prefix',182)),
  '24-2':s=>matrix([['Reply','A','B','C'],['Reward','1','1','0'],...(s?[['Centered','+⅓','+⅓','−⅔']]:[])],s?2:1,28,590,61,22)+
    note(['Group mean = 2 ÷ 3','Subtract ⅔ from every reward','Population SD · divide by 0.471 → [0.71, 0.71, −1.41]'][s],244),
  '25-2':s=>note('Thinking allowance · schematic',41)+
   times(12,i=>R(26+49*i,74,44,55,i<(s?12:4)?model:quiet,4,ink,1.65))+
   (s?L(615,55,615,151,violet,4)+T(615,180,'Stop thinking',21,violet,700,'end'):'')+
   (s===2?cell(26,191,589,60,'Request + completed work → reply',result,true):''),
  '26-2':s=>matrix([['Time','Noon','Nine','Ten'],['Teacher','0.65','0.25','0.10'],...(s?[['Student','0.50','0.40','0.10']]:[])],s?2:1,24,598,62,16)+
    note(['Target probabilities','Student probabilities','Noon term · −0.65 × ln(0.50) ≈ 0.451'][s],244),
  '27-2':s=>matrix([['Values','Sum','Weight total'],['2 and 6','8','2'],...(s?[['Add 10','+10','+1']]:[])],s?2:1,24,598,60,17)+
   note(['Running average · 8 ÷ 2 = 4','Combine contributions · 18 and 3','Combined average · 18 ÷ 3 = 6'][s],240),
  '28-3':s=>matrix([['Tile','Numerator','Denominator'],['First','8','2'],...(s?[['Next','+10','+1'],['Total','18','3']]:[])],s===2?3:s===1?2:1,24,598,51,15)+
    note(['Keep both sums','Add at the same scale','Divide once · 18 ÷ 3 = 6'][s]),
  '29-4':s=>{
   const groups=[8,2,1][s]
   return note('Eight query heads',31)+times(8,i=>{
    const x=57+i*75,target=20+(Math.floor(i*groups/8)+.5)*600/groups
    return cell(x-33,48,66,48,'Q'+(i+1),blue)+P('M'+x+' 96V132H'+target,ink,1.8)
   })+times(groups,i=>{
    const w=600/groups,x=20+(i+.5)*w
    return C(x,132,3.5,ink)+L(x,132,x,164,ink,1.8)+cell(x-w/2+3,164,w-6,50,'KV '+(i+1),model,false,19)
   })+note(['MHA · one stream per query','GQA · four queries per stream','MQA · one shared stream'][s])
  },
  '30-1':s=>L(67,192,309,192,muted,2)+L(138,253,138,26,muted,2)+
   A(138,192,273,192,s?muted:ink,3)+(s?P('M242 192A104 104 0 0 0 138 88',violet,2)+A(138,192,138,57,violet,4):'')+
   cell(344,62,250,60,'Input · [1, 0]',blue)+
   (s?cell(344,154,250,60,s===1?'Turn +90°':'Output · [0, 1]',s===1?op:result,true):''),
  '31-2':s=>cell(25,106,148,68,'State 7',blue)+
   (s?P('M173 140H213V70',ink,2)+A(213,70,250,70)+cell(253,39,360,62,'Filler · 0.9 × 7 + 0 = 6.3',op):'')+
   (s===2?C(213,140,4,ink)+L(213,140,213,208,ink,2)+A(213,208,250,208)+cell(253,177,360,62,'New gate · write more',result,true):''),
  '32-1':s=>times(3,i=>{
   const y=18+i*86,k='ABC'[i]
   return cell(17,y,133,64,'Device '+k,blue)+cell(167,y,105,64,'Q'+k,model)+
    (s?cell(282,y,117,64,'KV'+k,op):'')+
    (s===2?A(399,y+32,441,y+32)+cell(444,y,177,64,'Partial '+k,result):'')
  }),
  '33-1':s=>strip(['replace','the','[MASK]','if the','valve jams'],41,2)+
    (s?P('M190 95V146H317M555 95V146H317',ink,2)+C(317,146,4,ink)+A(317,146,317,96):'')+
    (s===2?cell(85,185,470,58,'Toy prediction · seal',result,true):note(s?'Use both sides of the gap':'Which part is missing?',221)),
  '33-3':s=>times(2,i=>times(6,j=>{
    const blank=i===0&&j>3
    if(s&&blank)return ''
    const k=i*6+j-(s&&i?2:0)
    const x=s?22+k*60:82+j*80,y=s?95:42+i*80
    return cell(x,y,s?54:74,54,blank?'—':(i?'B':'A')+(j+1),blank?quiet:i&&s===2?model:blue)
  }))+(s===2?L(259,69,259,175,violet,4):'')+note(['Two rows · two padding slots','Ten real tokens','Separate attention spans · 4 and 6'][s],242),
  '34-1':s=>cell(60,21,520,56,'When and where is the meeting?',blue)+
   (s?P('M320 77V113H163M320 113H477',ink,2)+C(320,113,4,ink)+A(163,113,163,144)+A(477,113,477,144)+
    cell(16,146,294,65,'Time + venue',s===2?result:model,s===2)+cell(330,146,294,65,'Time only',model):'')+
   (s===2?T(163,254,'Preferred for help',21,violet,700):''),
  '35-5':s=>note(['Raw preference for A','Clamp to 40–60%','Soft preference target'][s],38)+
    R(40,91,560,50,quiet,4,ink,2)+R(264,91,112,50,op,0,ink,2)+
    times(2,i=>T(264+112*i,176,i?'60%':'40%',20))+
    A(s?376:578,54,s?376:578,90,violet,3)+
    (s===2?strip(['A · 60%','B · 40%'],205,0):note(s?'96% → 60%':'A · 96%',232)),
  '37-1':s=>cell(147,16,346,53,'Area · 8 × 5 = ?',blue)+
   (s?matrix([['Reply','13','35','40','40'],['Reward','0','0','1','1']],s-1,22,600,57,91):'')+
   (s===2?note('Group mean · (0 + 0 + 1 + 1) ÷ 4 = 0.5',245):''),
  '38-4':s=>matrix([['Reply','Old','New','Ratio'],['Saved','0.10','0.20','2'],...(s?[['Sample','0.10','0.10','1']]:[])],s===0?1:2,24,600,59)+
   note(['Saved reply · 0.20 ÷ 0.10 = 2','Rival · 0.10 ÷ 0.10 = 1','Margin · ln 2 − ln 1 ≈ 0.69'][s],240),
  '39-1':s=>note('Grades · 1 right, 0 wrong',33)+times(s+1,i=>
    cell(36,52+75*i,230,58,['1   1   1   1','0   0   0   0','1   1   0   0'][i],blue)+
    A(267,81+75*i,321,81+75*i)+cell(324,52+75*i,285,58,i===2?'Keep · mixed':'Skip · zero spread',i===2?result:quiet,i===s)),
  '40-2':s=>cell(36,23,566,54,'Three packs · four stickers each',blue)+
    cell(36,99,332,58,'3 × 4 = 13',s?removed:paper,s>0)+
    (s?A(368,128,406,128)+cell(408,99,194,58,'Negative',removed):'')+
    cell(36,178,332,58,'13 − 5 = 7',quiet)+
    (s?cell(408,178,194,58,'Unlabeled',quiet):'')+
    (s===2?note('Predict a grade at each step boundary',269):''),
  '42-2':s=>drafts([['Packs','3 × 4 = 12'],['Use five','12 − 5 = 7'],['Answer','7 labels']],s),
  '43-3':s=>cell(30,30,254,71,'9 + 3 = 12',model,s===0)+cell(356,30,254,71,s?'4 − 2 = 2':'4 and 2',s?model:blue,s===1)+
   (s===2?P('M157 101V145H483V101',ink,2)+C(320,145,4,ink)+A(320,145,320,180)+cell(124,182,392,68,'12 × 2 = 24',result,true):''),
  '44-3':s=>strip(['13','15','15','21','15'].map((x,i)=>i<=s*2?x:'…'),15)+
    times(s+1,i=>cell(35+i*197,121,179,58,['13 · 1 vote','15 · '+(s===1?'2':'3')+' votes','21 · 1 vote'][i],i===1?result:model,i===1))+
    note(['One answer · 13','Three attempts · 15 leads','Most frequent ending · 15 apples'][s],240),
  '47-2':s=>matrix([['Draft','Toy score'],['A',s?'0.61':'…'],['B',s?'0.93':'…'],['C',s?'0.79':'…']],s===2?2:-1,24,600,50,12)+
    note(['Three independent drafts','One verifier scores all three','Return B · highest score'][s]),
  '46-1':s=>cell(22,19,596,60,'Return one label · Facilities or Borrowing',blue)+
    cell(22,101,596,59,s?'Ticket · the ramp door is stuck':'Ticket · …',op,s===1)+
    (s===2?A(320,161,320,193)+cell(156,195,328,59,'Facilities',result,true):''),
  '48-3':s=>drafts([['Attempt','27 + 36 = 53 (wrong)'],['Repair input','27 + 36 · hint 63'],['Training pair','27 + 36 → steps and 63']],s),
  '50-1':s=>drafts([['Block scale 2','1.20 ÷ 2 = 0.60'],['4 bits','Nearest of 16 values'],['Restore scale','Decoded value × 2']],s),
  '51-1':s=>L(40,227,271,227,muted,1.7)+L(40,227,40,22,muted,1.7)+
    P('M160 227V67H40',muted,1.5)+A(40,227,160,67,ink,3)+T(100,255,'3',21)+T(21,152,'4',21)+
    (s?T(129,157,'5',23,violet,700):'')+(s===2?A(40,227,64,195,violet,4):'')+
    times(s+1,i=>cell(270,17+86*i,348,66,['Column · [3, 4]','Length · √(9 + 16) = 5','Unit direction · [0.6, 0.8]'][i],i===s?op:blue,i===s)),
  '52-2':s=>cell(18,19,195,61,'Prefix',s===2?result:model,s===2)+A(214,49,270,49)+
    cell(272,19,346,61,'Language model · fixed',blue)+
    (s?A(445,80,445,129)+cell(272,131,346,63,'Loss · “serves noodles”',op):'')+
    (s===2?P('M272 162H115',ink,2)+A(115,162,115,81)+note('Use the loss to update only the prefix',246):''),
  '53-5':s=>R(29,29,176,176,blue,5,ink,1.8)+T(117,111,'1,000 × 1,000',20)+T(117,142,'Full update',19)+
    (s?T(253,130,'≈',30)+R(305,29,24,176,model,4,ink,1.8)+T(367,129,'×',25)+R(404,105,176,24,model,4,ink,1.8)+
     T(492,82,'8 × 1,000',20)+T(385,187,'1,000 × 8',19,ink,600,'start')+L(331,178,375,178,ink,1.6):'')+
    note(['One million entries','Inner dimension · 8 (schematic)','8,000 + 8,000 = 16,000 parameters'][s]),
  '54-5':s=>cell(30,20,580,62,'Ticket · What time does the library open?',blue)+
    (s?P('M320 82V118H162',ink,2)+A(162,118,162,154)+cell(18,155,288,63,'Chosen · “Nine”',result):'')+
    (s===2?C(320,118,4,ink)+L(320,118,478,118,ink,2)+A(478,118,478,154)+cell(334,155,288,63,'Rejected · “Early”',removed):'')+
    (s===2?note('Illustrative pair · identical conversation'):''),
  '56-6':s=>matrix([['Encoder','English STS','Retrieval'],['SimCSE-BERT','79.12',s?'21.82':'…'],['Contriever','76.51',s?'41.88':'…'],...(s===2?[['ST5-XXL','82.63','42.24']]:[])],s+1,25,598,51,16)+
    note(['SimCSE leads on similarity','Contriever leads on retrieval','Compare scores within each column'][s]),
  '57-2':s=>matrix([['Query clue','Best match','Similarity'],...[
    ['waterproof','sealed','0.8'],['hiking','trail','0.7'],['boots','boots','0.9']].slice(0,s+1)],s+1,24,598,50,14)+
    note(['Keep the best score in each row','Passage words can win again','Sum · 0.8 + 0.7 + 0.9 = 2.4'][s],255),
  '58-1':s=>cell(23,22,283,54,'Park closure',blue)+cell(334,22,283,54,'Bus detour',blue)+
    (s<2?(s===1?times(2,i=>L(165+i*311,77,165+i*311,159,ink,2)+cell(23+i*311,159,283,55,'Bridge',model)):''):
      P('M165 76V124H476V76M320 124V159',ink,2)+C(320,124,4,ink)+cell(203,159,234,55,'Bridge',result,true))+
    note(['Two separate notes','Two mentions of a bridge','Join only after checking identity'][s]),
  '59-1':s=>cell(40,13,560,48,'Notice · the ramp opens at nine',blue)+
    (s===0?cell(40,107,560,63,'Reply · opens at nine and parking is free',model):
     matrix([['Ramp at nine',s===2?'Supported':'?'],['Free parking',s===2?'Unresolved':'?']],s===2?0:-1,33,580,58,85))+
    (s===2?note('Faithfulness · 1 of 2 claims = 0.50',243):''),
  '60-1':s=>drafts([['Prefix','Last holiday ferry …'],['Decision','Retrieve a timetable'],['Evidence','Holiday page · six']],s),
  '61-1':s=>drafts([['Claim','Archive opened in 1910'],['Context','No opening date given'],['Outside record','Check the visitor register']],s),
  '62-2':s=>cell(25,17,590,52,'Each of 18 bins holds 27 tickets. Total …',blue)+
    (s?cell(25,101,355,57,'calculator(18 × 27)',model,true)+A(380,129,424,129)+cell(426,101,189,57,'486',op):'')+
    (s===2?A(521,158,521,199):'')+
    cell(25,201,590,58,'Known suffix · 486 tickets',result,s===2),
  '63-2':s=>cell(26,18,269,67,'Try the recipe',model,s===0)+
    (s?A(295,52,341,52)+cell(344,18,270,67,'Missing planks',removed,s===1):'')+
    (s===2?A(479,85,479,149)+cell(344,152,270,67,'Gather wood',blue,true)+
     A(344,186,296,186)+cell(26,152,269,67,'Make planks',op)+A(160,152,160,87)+note('Retry with the missing ingredient'):''),
  '64-4':s=>T(320,34,'Visible prompt',23)+strip(['Instructions','Working facts','Recent turns'],50)+
    (s?cell(340,185,278,65,'Recall · older turns',blue,s===1):'')+
    (s===2?cell(20,185,278,65,'Archive · notes',op,true)+P('M156 185V150H478V185',ink,2)+C(478,150,4,ink)+A(478,150,478,106)+T(310,137,'Read by tool',21):''),
  '65-2':s=>matrix([['Test','Base','With patch'],['Empty data','Fails',s?'Passes':'?'],...(s===2?[['Real values','Passes','Passes']]:[])],s===2?2:1,25,596,60,24)+
    note(['Reproduce the failure','Check the intended fix','Check for regressions too'][s],249),
  '31-5':s=>cell(24,22,271,60,'0.5h + 2',blue,s===0)+
    (s?A(295,52,342,52)+cell(345,22,271,60,'0.25 × input + 1',model,s===1)+
     note('0.25 × (0.5h + 2) + 1',131):'')+
    (s===2?A(320,145,320,186)+cell(128,188,384,66,'0.125h + 1.5',result,true):''),
  '43-4':s=>cell(135,12,370,54,'Make 24 with 9, 4, 2, 3',blue,s===0)+
    (s?A(320,66,320,96)+cell(135,98,370,54,'9 + 3 leaves 12, 4, 2',model,s===1):'')+
    (s===2?P('M320 152V182H167M320 182H473',ink,2)+C(320,182,4,ink)+
     times(2,i=>A(167+i*306,182,167+i*306,210)+cell(22+i*306,212,290,52,['4 − 2 leaves 12, 2','12 × 2 leaves 24, 4'][i],op,true)):''),
  '47-3':s=>strip(['2w + 2h','w × h','2w − 2h'],22,s===0?-1:0)+
    (s?P('M117 76V106H215M117 106H66',ink,2)+C(117,106,4,ink)+
      times(2,i=>A(66+149*i,106,66+149*i,143)+cell(11+149*i,145,110,52,['Try A','Try B'][i],model))+
      A(317,76,317,143)+cell(274,145,96,52,'Try C',model)+A(519,76,519,134)+cell(436,136,169,65,'Stop here',removed):'')+
    (s===2?note('Compare the completed solutions',248):''),
  '53-4':s=>matrix([['Method','What can change?'],...[
      ['Additive','New adapters'],['Selective','Existing biases'],['Reparameterized','LoRA factors']].slice(0,s+1)],s+1,25,596,57,23),
  '66-3':s=>cell(22,21,267,60,'Try an edit',blue,s===0)+
    (s?A(289,51,351,51)+cell(354,21,263,60,'Bad indentation',removed,s===1)+
      A(485,81,485,139)+cell(354,142,263,60,'Restore original',model):'')+
    (s===2?A(354,172,291,172)+cell(22,142,267,60,'Retry · lint passes',result,true)+
     note('Next, test the behavior',253):''),
  '67-2':s=>cell(19,99,166,82,'Bookstore',blue,s===0)+
    (s?P('M185 140H221V64H238M221 140V216H238',ink,2)+C(221,140,4,ink)+
     times(2,i=>A(238,64+152*i,267,64+152*i)+cell(270,35+i*152,335,58,['Refund → policy','Reserve → stock'][i],model,s===1)):'')+
    (s===2?A(438,93,438,118)+cell(270,120,335,46,'Check order number',op,true):''),
  '68-2':s=>matrix([['Note','Recency','Relevance','Importance'],['Chair','Newer',s?'Low':'…',s?'Low':'…'],['Invitation','Older',s?'High':'…',s?'High':'…']],s===2?2:s===1?1:-1,18,610,60,22)+
    note(['Which did I see more recently?','Toy ratings · which helps with tonight?','The older invitation can win'][s],248),
  '69-4':s=>cell(24,16,182,58,'Prefix',blue)+cell(222,16,394,58,'def clean_value(…):',blue,s===0)+
    (s?cell(24,109,182,58,'Suffix',blue)+cell(222,109,394,58,'return clean_key',blue,s===1):'')+
    (s===2?cell(24,202,182,58,'Middle',op)+cell(222,202,394,58,'clean_key = …',result,true):''),
  '70-1':s=>cell(25,15,590,54,'File A · helper takes cents',blue,s===0)+
    (s?A(320,69,320,108)+cell(25,110,590,54,'File B · invoice starts in dollars',model,s===1):'')+
    (s===2?A(320,164,320,203)+cell(25,205,590,54,'Caller · convert to cents before the call',result,true):''),
  '71-3':s=>matrix([['Program','Shared test','New input'],['A','Pass',s?'0':'?'],['B','Pass',s?'0':'?'],['C','Pass',s?'1':'?']],s===2?3:-1,25,593,50,11)+
    note(['Toy outputs · test another input','A and B behave alike on these cases','Try A and C to cover both behaviors'][s],250),
  '72-4':s=>drafts([['File stage','8,192 positions'],['Repository','32,768 positions'],['Post-training','Learn from instructions']],s),
  '73-3':s=>matrix([['Input','Expected','Length',s===2?'Distinct':'Repair'],['123','3','3',s===2?'3':'…'],...(s?[['112','2','3',s===2?'2':'…']]:[])],s===2?1:s+1,21,605,59,23)+
    note(['All three digits are different','The new test exposes a repeated 1','Recheck 123 as well as 112'][s],251),
  '75-4':s=>matrix([['Stage','CLIP','Projection','Vicuna'],['Alignment','Frozen','Update','Frozen'],...(s?[['Dialogue','Frozen','Update','Update']]:[])],s===0?1:2,16,614,61,21)+
    (s===2?cell(54,218,530,47,'Chatbot · about 158,000 instruction examples',result,true,19):note(s?'The language model starts adapting':'595,000 filtered image–caption pairs',249)),
  '75-5':s=>cell(22,20,595,52,'Image · bike beside the café window',blue,s===0)+
    (s?cell(22,96,595,52,'User · Where is the bike?',blue,s===1):'')+
    (s===2?cell(22,172,452,52,'Assistant · By the window.',op,true)+cell(490,172,127,52,'Stop',op,true)+
      note('Compute loss on the last row',260):note('Visible context',256)),
  '76-1':s=>cell(20,19,600,52,'Positive direction',blue,s===0)+A(450,45,580,45)+
    (s?R(332,125,156,62,model,5,ink,2)+C(360,194,15,ink)+C(460,194,15,ink)+
       L(115,211,534,211,ink,2)+A(331,153,127,153,violet,4)+T(230,134,'Force',22):'')+
    (s===2?note('Leftward force · negative sign',256):''),
  '27-5':s=>cell(19,18,287,56,'Saved row statistics',blue,s===0)+
    (s?cell(334,18,287,56,'Reload Q, K and V',blue,s===1)+
     A(477,74,477,114)+cell(334,116,287,56,'Recompute scores',model,s===1):'')+
    (s===2?A(162,74,162,114)+A(334,144,308,144)+cell(19,116,287,56,'Rebuild probabilities',op,true)+
     A(162,172,162,207)+cell(19,209,287,53,'Use in backward pass',result):''),
  '63-4':s=>drafts([['Curriculum','Choose a feasible goal'],['Executor','Run the program'],['Verifier','Does the inventory match?']],s),
  '64-1':s=>cell(29,15,582,59,'Visible prompt · Which tea do I like?',model,s===0)+
    (s?cell(29,195,582,59,'Recall · earlier message about jasmine',blue,s===1):'')+
    (s===2?A(155,74,155,193)+A(487,195,487,76)+T(79,142,'Search',20)+T(354,142,'Matching excerpt',20):''),
  '77-4':s=>cell(177,18,143,48,'Label',blue)+cell(328,18,143,48,'Heading',blue)+
    times(s?2:1,i=>cell(25,79+i*65,144,54,['Travel','2024'][i],blue)+
      times(2,j=>cell(177+j*151,79+i*65,143,54,[[0.8,0.2],[0.4,0.6]][i][j],j===i?op:paper,j===i))+
      A(471,106+i*65,505,106+i*65)+cell(508,79+i*65,105,54,[0.8,0.6][i],result))+
    (s===2?note('Page score · 0.8 + 0.6 = 1.4',252):''),
  '78-2':s=>times(s===2?2:1,i=>times(6,j=>cell(18+j*74,26+i*89,66,63,i*6+j+1,blue))+
    (s?cell(465,26+i*89,156,63,i?'End':'Break',i?result:op,true):''))+
    note(['A chart with six patches per row','Signal that another row follows','12 patches + 1 break + 1 end = 14'][s],238),
  '79-3':s=>{
   const targets=[0,3,5,7,8]
   const shelf=times(10,i=>{
    const x=67+(i%5)*105,y=15+Math.floor(i/5)*100,red=targets.includes(i)
    return R(x,y,83,83,red?'#AD2F34':paper,5,ink,1.7)+L(x+5,y+12,x+78,y+12,red?paper:ink,1.6)+
      (s&&red?C(x+42,y+40,8,op,ink,2):'')+
      (s===2&&red?T(x+42,y+73,targets.indexOf(i)+1,21,paper,700):'')
   })
   return shelf+note(['Find the red cartons','Place a point on each red carton','5 marks on 5 different cartons'][s],247)
  },
  '80-2':s=>matrix([['Distance','Raw','Subtract','Adjusted'],['0','2','0',s===2?'2':'…'],...(s?[['3','2','0.5 × 3',s===2?'0.5':'…']]:[])],s===0?1:2,19,608,60,18)+
    note(['No penalty at the current position','Three positions cost 1.5','Same raw score · nearer key leads'][s],247),
  '81-5':s=>cell(26,14,285,53,'Query · [2, 0]',blue)+cell(329,14,285,53,'Key · [1, 1]',blue)+
    times(Math.min(2,s+1),i=>A(169+303*i,67,169+303*i,111)+cell(26+303*i,113,285,55,
     ['2 × Q = [4, 0]','2 × K = [2, 2]'][i],model,s===i))+
    (s===2?cell(58,202,524,55,'New dot product · 8 = 2² × 2',result,true):
     note('Toy multiplier a = 2 · original dot product 2',241)),
  '82-2':s=>strip(['$25','$20','$5','$0'],20,s===2?1:-1)+
    (s?cell(32,106,264,51,'Day trip',blue)+A(296,132,341,132)+cell(344,106,264,51,'$20 cap',op,s===1):'')+
    (s===2?cell(85,197,470,58,'Pay min($25, $20) = $20',result,true):''),
  '19-5':s=>matrix([['Parallelism','What gets divided?'],['Tensor','One layer’s operations'],...(s?[['Context','Positions in a sequence']]:[]),...(s===2?[['Pipeline','Consecutive layers'],['Data','Training examples']]:[])],s===2?4:s+1,28,590,51,15),
  '21-5':s=>T(73,42,'Token',21)+times(8,i=>T(176+i*60,42,String.fromCharCode(65+i),20))+
    times(s?2:1,i=>T(73,94+i*60,i?'Next':'First',21)+times(8,j=>{
     const selected=(i?[1,4]:[1,6]).includes(j)
     return cell(150+j*60,64+i*60,53,45,selected?'✓':'',selected?op:quiet,j===1&&s===2)
    }))+note(['Toy routing · two of eight','B appears in both selections','One shared · random mean 2 × 2/8 = 0.5'][s],238),
  '44-6':s=>matrix([['Task','Greedy','Vote','Gain (pp)'],...[
    ['GSM8K','56.5%','74.4%','+17.9'],['MAWPS','79.0%','86.6%','+7.6'],['MultiArith','94.7%','99.3%','+4.6']].slice(0,s+1)],s+1,17,612,50,14)+
    note('PaLM-540B · gain in percentage points',252),
  '83-3':s=>cell(19,99,198,82,'Five chunks',blue,s===0)+
    (s?P('M217 140H249V60H281',ink,2)+A(281,60,308,60)+cell(310,27,310,66,'Time · 5:10 pm',result,s===1):'')+
    (s===2?P('M249 140V211H281',ink,2)+C(249,140,4,ink)+A(281,211,308,211)+
      T(463,147,'or',22,violet)+cell(310,178,310,66,'Reason · read full file',op,true):''),
  '84-1':s=>matrix([['Train requests','Form','Poem order'],['Turn A','Poem',s?'1':'…'],['Turn B','Riddle',s?'Omit':'…'],['Turn C','Poem',s?'2':'…']],s===2?3:s===1?2:-1,21,605,51,15)+
    note(['Three requests share the topic','Two ask for poems','Copy the reply to turn C'][s],253),
  '85-1':s=>matrix([['Calendar','Tuesday',s===2?'Wednesday':'Next'],['First','Free',s===2?'Check again':'…'],['Second','Free',s===2?'Check again':'…'],['Third',s?'Busy':'?',s===2?'Check again':'…']],s?3:-1,18,610,51,12)+
    note(['Two matches · one calendar left','Tuesday fails the third check','Check Wednesday against all three'][s],249),
  '86-3':s=>matrix([['Branch','Early score','Final score'],['A','0.90',s===2?'0.20':'?'],['B','0.70',s===2?'0.95':'?']],s===2?2:s===1?1:-1,23,598,57,19)+
    note(['Two invented partial estimates','One slot would keep only A','Keeping both lets B win'][s],247),
  '95-2':s=>cell(14,101,144,68,'the blue',blue,s===0)+
    (s?P('M158 135H198V83H220',ink,2)+A(220,83,243,83)+cell(245,54,139,58,'shirt',model,s===1)+
     P('M384 83H427V41H466M427 83V125H466',ink,2)+C(427,83,4,ink)+
     times(2,i=>A(466,41+i*84,487,41+i*84)+cell(489,14+i*84,137,54,i?'costs':'fits',result)):'')+
    (s===2?P('M198 135V219H220',ink,2)+C(198,135,4,ink)+A(220,219,243,219)+cell(245,190,139,58,'bag',model,true)+A(384,219,487,219)+cell(489,192,137,54,'costs',result):''),
  '96-3':s=>matrix([['Snapshot','Before','Keep'],['January','2 guide URLs',s===2?'1 copy':'?'],...(s?[['March','1 guide URL',s===2?'1 copy':'?']]:[])],s===2?-1:s+1,17,612,62,18)+
    note(['One guide appears twice in January','March contains the guide again','Two copies survive across two snapshots'][s],242),
  '87-2':s=>drafts([['Stop attempt','Route A · bridge unchecked'],['Keep prefix','Suppress stop · insert Wait'],['Continue','Check the bridge closure']],s),
  '88-3':s=>cell(26,28,274,57,'Saved prefix',blue,s===0)+
    (s?A(163,85,163,135)+cell(26,137,274,57,'Same prefix',blue)+cell(303,137,308,57,'New continuation',model,s===1):'')+
    (s===2?A(457,137,457,87)+cell(303,28,308,57,'Check final value',result,true):'')+
    note(['Generation paused at the limit','Resume with the current policy','Score the completed answer'][s],248),
  '89-4':s=>matrix([['Problem','4 short tries','32 strong tries'],['A',s?'1 right · drop':'?',s?'Skipped':'?'],['B',s?'0 right':'?',s===2?'2 right · keep':'?'],['C',s?'0 right':'?',s===2?'4 right · drop':'?']],s===2?2:s===1?1:-1,22,602,51,12)+
    note(['Three illustrative candidates','Any early success rules a problem out','Keep one to three successes in 32 tries'][s],250),
  '90-3':s=>matrix([['Answer',s?'Short':'Length',s?'Long':'Length'],['Correct',s===2?'More credit':'?',s===2?'Less credit':'?'],['Wrong',s===2?'Larger penalty':'?',s===2?'Smaller penalty':'?']],s===0?1:s===1?0:-1,12,622,62,20)+
    note(['First check the submitted answer','Compare lengths within one window','The reward depends on both checks'][s],248),
  '97-1':s=>cell(21,21,596,62,'Physics question · Answer:',blue,s===0)+
    (s?strip(['A · 0.07','B · 0.20','C · 0.14','D · 0.09'],112,s===2?1:-1):'')+
    (s===2?A(241,166,241,199)+cell(181,201,278,59,'B matches the key',result,true):
     note(s?'Toy scores · other tokens take 0.50':'Which object accelerates?',228)),
  '99-3':s=>matrix([['Reply','Check 1','Check 2','Full pass'],['A',s?'Yes':'?',s?'Yes':'?',s===2?'Yes':'?'],['B',s?'Yes':'?',s?'No':'?',s===2?'No':'?']],s===2?1:-1,22,602,57,20)+
    note(['Two checks per reply','3 of 4 instructions pass · 75%','1 of 2 replies passes both · 50%'][s],238),
  '91-2':s=>matrix([['Weights','First','Second','Output'],['Original','1.4','0.6','2.0'],['Round','1.0','0.6','1.6'],...(s?[['Adjust','1.0','1.0',s===2?'2.0':'?']]:[])],s?3:2,23,600,51,12)+
    note(['Both inputs are 1 · loss of 0.4','Raise the second weight by 0.4','Output restored for these inputs'][s],249),
  '92-1':s=>matrix([['Weight error','Input','Output change'],['+0.1',s?'1':'?',s===2?'+0.1':'?'],['+0.1',s?'10':'?',s===2?'+1.0':'?']],s===2?2:-1,23,600,60,24)+
    note(['Same error on two channels','Multiply each error by its input','Ten times the input gives ten times the change'][s],246),
  '93-4':s=>cell(21,18,282,55,'Token 5 · four per block',blue,s===0)+A(303,45,348,45)+cell(350,18,269,55,'Block 1 · offset 1',model,s===0)+
    (s?A(484,73,484,106)+cell(350,108,269,57,'GPU block 7',op,s===1)+cell(21,108,282,57,'Table entry 1 → 7',blue)+A(303,136,348,136):'')+
    (s===2?P('M484 165V186H244V196',ink,2)+A(244,196,244,206)+strip(['Slot 0','Slot 1 · KV','Slot 2','Slot 3'],208,1):''),
  '94-4':s=>times(s+1,i=>{
    const y=14+i*78,w=i?264:352
    return T(79,y+35,['Draft','Keep A','Correct'][i],21,ink,700)+cell(150,y,w,54,i?'A · 0.60':'A · 0.80',blue,i===s&&s<2)+
      (i===1?cell(414,y,88,54,'0.20',removed,true,19):'')+
      cell(i===2?414:502,y,i===2?176:102,54,i===2?'B · 0.40':'B · 0.20',result,i===2,19)
   })+note(['Draft probabilities','Keep 75% of A · reject 0.20 in total','Give the rejected 0.20 to B'][s],262)

 }
 PI.mechanism=(slide,s)=>views[slide]?.(s)
})()
