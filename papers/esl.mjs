export default {
 id:'esl',year:2001,title:'The Elements of Statistical Learning',authors:'Trevor Hastie, Robert Tibshirani and Jerome Friedman',
 source:'https://hastie.su.domains/ElemStatLearn/',
 pdf:'https://drive.google.com/uc?export=download&id=1--Wo5Hcl2y_v3DL-tGgcJHRPdtjiVYjS',
 intro:'A bike shop needs to know how many rentals to expect tomorrow. A smooth trend and the closest past weekend give different answers. How could we tell which rule is more likely to work?',
 sections:[
 {heading:'Write down one day at a time',text:'Suppose we have six dry Saturdays. Each row records the temperature and the number of bikes rented. Temperature is a **feature**, something known when we make a prediction. The rental count is the **response**, the number we want to predict. We are going to pretend we already know tomorrow’s temperature.\n\nSelect the day at 14°C. Its highlighted row tells you both things measured on that date. The dot goes at 14 across the graph and 14 bikes up it. The first fourteen is an input and the second is a result. That distinction matters when we pretend tomorrow’s row already has its weather entry while leaving its rentals entry blank.',
 figure:{label:'Saturday',min:1,max:6,value:3,h:252,alt:'Selecting one observation links its row to a point on a graph of rentals versus temperature.',
 draw(v,g){let s=g.text(113,31,'Observed days',22)+g.text(440,31,'Bikes rented ↑',20)+g.line(274,46,274,208)+g.line(274,208,611,208)+g.text(448,238,'Temperature →',20)
 ;[11,16,14,23,21,29].forEach((y,i)=>{
 const on=i===v-1,x=302+i*54,b=202-(y-8)*7
 s+=g.tag(115,58+i*32,(10+i*2)+'°C    '+y+' bikes',on?'#c9f2e1':'#ede8fb',on?'#006b61':'#4a3877',200,29,17)+(on?g.line(219,58+32*i,x,b,'#169f83',2):'')+g.circle(x,b,on?10:7,on?'#00796e':'#9378db')
 });return s},
 readout:v=>'At '+(8+v*2)+'°C the shop rented '+[11,16,14,23,21,29][v-1]+' bikes. Compare the next warmer day. The count need not rise every time.',
 note:'Invented shop data. Each circle is one observed pair. The opening example is separate from the book’s datasets.'},
 after:'A forecast made on Friday must use information available on Friday. Including Saturday’s final cash total could make a stunningly accurate model that the shop could never actually use.'},
 {heading:'Try the nearest days first',text:'Tomorrow’s forecast is 15°C. At 14°C the shop rented 14 bikes. At 16°C it rented 23. A two-neighbor prediction averages the two counts, giving 18.5. For staffing, the owner can round later. The fraction is a prediction of the average demand.\n\nWiden the shaded window to four days. The extra counts, 16 and 21, also average 18.5, so the green line stays where it was even though the rule now uses more evidence. Widen again and the colder 11-rental day and warmer 29-rental day raise it slightly. A flatter sequence of estimates in this sample gives one clue about stability. Later days supply the test of which window best predicts new demand.',
 figure:{label:'Number of neighbors',min:2,max:6,step:2,value:2,h:239,alt:'A widening window centered on 15 degrees includes two, four or six observations. A green line shows their mean.',
 draw(v,g){const y=[11,16,14,23,21,29],a=3-v/2,b=3+v/2,mean=y.slice(a,b).reduce((s,n)=>s+n,0)/v
 return g.rect(320-v*44,49,88*v,140,'#efe8ff',8)+g.line(320,46,320,195,'#ac9ee1')+g.text(320,31,'Forecast at 15°C',21)+g.line(320-v*44,230-6*mean,320+v*44,230-6*mean,'#008472',4)+y.map((n,i)=>g.circle(100+88*i,230-6*n,10,i>=a&&i<b?'#6343bf':'#b7b3c6')+g.text(100+88*i,222,(10+i*2)+'°',20)).join('')},
 readout:v=>v===2?'The closest pair gives 18.5 bikes.':v===4?'Four days give (16 + 14 + 23 + 21) ÷ 4 = 18.5. The average happened to stay the same.':'All six days give 19 bikes. The rule has stopped being local.',
 note:'An even number keeps equidistant days together. The horizontal segment is the estimate for this one query.'},
 after:'The neighborhood size controls how much we trust local evidence. There is no reason to believe that just two Saturdays give the best answer for the next one.'},
 {heading:'Make one line answer every question',text:'A linear rule uses every observation. Set its prediction at 15°C to 19 bikes, the average of the six observed counts. Then turn the line around that point. Each vertical segment is the gap between the prediction and an observation. Squaring the gaps makes a miss of four cost four times as much as a miss of two.\n\nAt zero slope the rule predicts 19 at every temperature. Turn the line upward and it predicts fewer bikes on the colder days and more on the warmer ones. You can see which errors shrink and which grow. Read the total of all the squared gaps to see how the line balances the fit across all six points.',
 figure:{label:'Bikes per extra degree',min:0,max:3,value:1.6,step:.1,h:246,alt:'A line turns through the mean point. Six vertical gaps grow and shrink as the slope changes.',
 draw(v,g){let s=g.line(65,217,579,217)+g.line(65,25,65,217)+g.line(90,124+30*v,550,124-30*v,'#6040c5',4)
 ;[11,16,14,23,21,29].forEach((n,i)=>{const x=90+92*i,y=124-6*(n-19)
 s+=g.line(x,y,x,124-6*v*(2*i-5),'#bc3661',5)+g.circle(x,y,7,'#29274d')});return s+g.circle(320,124,6,'#008470')},
 readout:v=>'Sum of squared gaps = '+[11,16,14,23,21,29].reduce((s,n,i)=>s+(n-19-v*(2*i-5))**2,0).toFixed(2)+'. Try moving the line one tick each way.',
 note:'The line passes through the means for every slope. For ordinary least squares with an intercept, the fitted line must pass through this point.'},
 aside:{title:'Check the fitted slope',ref:'Chapter 3',formula:'Σ (x − x̄)(y − ȳ) / Σ (x − x̄)²',body:'The centered temperatures are −5, −3, −1, 1, 3 and 5. Multiply each by its centered rental count and add. The sum is 114. Divide by 70 to obtain about 1.63 bikes per degree.'}},
 {heading:'What if we fit every bump?',text:'A zigzag can pass through all six points. Now imagine the shop had rented more bikes on just one day because a group arrived by bus. Change that single observation. A local rule can move sharply nearby. The best straight line spreads the effect over more days.\n\nAdd four rentals to the 14°C day. The joining line’s estimate at 15°C moves up by two because that warm estimate sits halfway to the next point. The global line rises by about four sixths there. See how fitting every observation gives a nearby unusual day more influence than a rule that tries to explain all six together.',
 figure:{label:'Extra rentals at 14°C',min:0,max:10,value:3,h:233,alt:'A single rental spike bends an interpolating line more strongly than it moves the global straight line.',
 draw(v,g){const a=[11,16,14+v,23,21,29],m=19+v/6,b=114/70-v/70,y=n=>218-6*n
 return g.text(174,30,'Join every dot',20,'#bc3661')+g.text(449,30,'Least squares',20,'#6444c1')+g.path(a.map((n,i)=>(i?'L':'M')+(70+i*100)+' '+y(n)).join(' '),'#bc3661',3)+g.line(70,y(m-5*b),570,y(m+5*b),'#6444c1',4)+a.map((n,i)=>g.circle(70+i*100,y(n),7,i===2?'#b52e62':'#23243e')).join('')},
 readout:v=>'At 15°C the joining line predicts '+(18.5+v/2).toFixed(1)+' bikes. The straight line predicts '+(19+v/6).toFixed(1)+'.',
 note:'A sensitivity experiment. Straight segments interpolate the observations. Both lines are refitted to the changed sample.'},
 after:'This is a glimpse of **variance**, the movement we would see if we repeatedly collected new training sets. A straight line can also miss a real bend every time. That persistent error is **bias**.'},
 {heading:'Hide tomorrow before choosing a rule',text:'Set aside a final stretch of dates. On earlier data, choose a trial forecast date. Train only on what came before, predict the hidden count and record the error. Then move the cutoff forward. This is a way to imitate how the shop will actually forecast.\n\nAt a cutoff of four, fit with weeks one through four and predict week five. Advance the cutoff and let week five join the records only after scoring its forecast. The purple test weeks remain untouched during those decisions. This makes their errors more useful as evidence on the choice you finally make.',
 figure:{label:'Last training week',min:2,max:6,value:4,h:197,alt:'A training period grows toward the right. Only the next week is scored. The final two weeks remain sealed.',
 draw(v,g){return g.text(320,32,'Saturdays in time order',22)+Array.from({length:9},(_,i)=>g.tag(48+i*68,92,''+(i+1),i<v?'#c6f2e0':i===v?'#ffda8c':i>=7?'#d2c8fa':'#e8e8ef','#383452',57,62,21)).join('')+g.text(111,165,'Fit',20,'#006a59')+g.text(320,165,'Gold = score next',19)+g.text(529,165,'Final test',20,'#6342be')},
 readout:v=>'Fit on weeks 1–'+v+'. Score week '+(v+1)+'. Keep weeks 8 and 9 out of model selection.',
 note:'A separate nine-week calendar illustrates forward validation. A random split would answer a different question when nearby weeks resemble each other.'},
 after:'For this business, too few bikes may cost more than a few idle ones. An average squared error is a useful starting measure. A final decision should reflect the actual cost of shortages.'},
 {heading:'How many bikes should the shop set out?',
 text:'Suppose tomorrow is equally likely to resemble either of the two nearest Saturdays. Demand would be 14 or 23 bikes. Squared error favors their mean of 18.5. Does that mean the shop should prepare 19 bikes?\nGive an idle bike a cost of one dollar and a missed rental a cost of three dollars. At 19 bikes, the quiet day leaves five idle. The busy day turns away four customers. Average the two costs, then try adding one bike.\n\nRead the dollar costs separately by row. Increasing stock from 19 to 20 changes the quiet day from five idle bikes to six, while the busy day changes from four missed rentals to three. Since the exercise gives both days equal probability, the one-dollar increase and three-dollar decrease average to a one-dollar saving. The recommended stock can change if the two days have different probabilities or if missed rentals become cheaper.',
 figure:{
  label:'Bikes ready to rent',min:12,max:25,step:1,value:19,h:341,
  alt:'Two rows of bike spaces compare demand of 14 and 23 with the same stock. Filled spaces are rented, hollow spaces are idle, and crosses mark customers turned away.',
  draw(v,g){
   const {text,rect,line,path,circle}=g
   const pitch=23,x=i=>43+pitch*i
   let s=circle(46,25,8,'#00796e')+text(110,33,'Rented',22)
    +circle(233,25,8,'#fff','#6141c8',3)+text(278,33,'Idle',22)
    +path('M377 18l14 14m0-14l-14 14','#b52e62',4)+text(494,33,'Missed rental',22)
   let total=0
   for(const [j,n] of [14,23].entries()){
     const y=116+105*j,short=Math.max(0,n-v),idle=Math.max(0,v-n),cost=short*3+idle
     total+=cost
     s+=text(31,y-26,'Demand · '+n+' bikes',23,'#235cb4',600,'start')
       +text(609,y-26,(short?short+' missed × $3':idle+' idle × $1')+' = $'+cost,22,short?'#ad2656':'#4935a0',600,'end')
     for(let i=0;i<25;i++){
       const left=x(i)
       if(i<Math.min(n,v)) s+=circle(left,y+6,8,'#00796e')
       else if(i<v)s+=circle(left,y+6,8,'#fff','#6141c8',3)
       else if(i<n)s+=path('M'+(left-6)+' '+y+'l12 12m0-12l-12 12','#b52e62',3)
       else s+=circle(left,y+6,3,'#d8d8e8')
     }
     s+=line(x(0)-9,y+29,x(v-1)+9,y+29,'#6141c8',3)+line(x(v-1)+9,y+21,x(v-1)+9,y+29,'#6141c8',3)
   }
   return s+rect(62,276,516,54,'#eee8ff',8)+text(320,312,'Average cost  $'+(total/2).toFixed(2),25,'#4935a0')
  },
  readout(v){
    const cost=n=>Math.max(0,v-n)+3*Math.max(0,n-v)
    return '($'+cost(14)+' + $'+cost(23)+') ÷ 2 = $'+((cost(14)+cost(23))/2).toFixed(2)+'. '+(v<23?'One more bike lowers average cost.':v===23?'This is the lowest average cost.':'Both days now leave bikes idle.')
  },
  note:'A decision exercise inspired by Chapter 2. Each underline counts the prepared bikes. The two possible days, their equal probabilities and both costs are assumptions for this exercise.'
 },
 after:'At 19 bikes the mean cost is $8.50. From 14 through 22 bikes, adding one costs a dollar on the quiet day and saves three on the busy day. That lowers average cost by one dollar. At 23 the next bike would sit idle either way. The same observations support a forecast of 18.5 and an action of 23.\nThe chapters below ask how to choose features, fit rules, measure errors and check whether those decisions carry over to new examples. The catalog uses the book’s first publication year, 2001. This reading guide follows all 18 chapters of the authors’ corrected second edition, 12th printing, January 2017. The linked PDF is a large download. Its sheet numbers include the front matter. The drawings group related figures into experiments and mark synthetic examples explicitly.'}
 ],
 takeaway:'Choose a rule by how it behaves on examples it has not seen. Then check whether those examples resemble the decision you will actually face.',
 check:{question:'The shop expands to winter Sundays, but every test so far used dry Saturdays. Would another random sample of dry Saturdays settle how well the rule works?',answer:'No. That sample can improve the dry-Saturday estimate. Test on later winter Sundays, record conditions known at forecast time and compare against a simple seasonal rule. The population and the cost of errors may both have changed.\n\nWinter Sundays could have shorter hours, fewer tourists or a different response to sunshine. These changes can alter the average counts and the relationship between weather and rentals. Measure errors on Sundays as the weeks go by and record shortage costs as well as average prediction errors.'}
}
