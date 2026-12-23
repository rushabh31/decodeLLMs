export default {
 id:'esl',year:2001,title:'The Elements of Statistical Learning',authors:'Trevor Hastie, Robert Tibshirani and Jerome Friedman',
 source:'https://hastie.su.domains/ElemStatLearn/',
 pdf:'https://drive.google.com/uc?export=download&id=1--Wo5Hcl2y_v3DL-tGgcJHRPdtjiVYjS',
 intro:"Six shop records give us a way to predict tomorrow’s bike rentals. See what each record contributes, then use the forecast to think about how many bikes to set out.",
 sections:[
 {heading:"Which entry in a row is known tomorrow?",text:"Write one row for each dry Saturday. Put temperature in one column and rentals in another. At 14°C the store rented 14 bikes. The first 14 is a measurement the shop can know when it makes a forecast. That is the **feature**. The second 14 is a **response**, the outcome we want to predict. Tomorrow starts with a predicted temperature and a blank rental count.",
 figure:{label:'Saturday',min:1,max:6,value:3,h:252,alt:'Selecting one observation links its row to a point on a graph of rentals versus temperature.',
 draw(v,g){let s=g.text(113,31,'Observed days',22)+g.text(440,31,'Bikes rented ↑',20)+g.line(274,46,274,208)+g.line(274,208,611,208)+g.text(448,238,'Temperature →',20)
 ;[11,16,14,23,21,29].forEach((y,i)=>{
 const on=i===v-1,x=302+i*54,b=202-(y-8)*7
 s+=g.tag(115,58+i*32,(10+i*2)+'°C    '+y+' bikes',on?'#c9f2e1':'#ede8fb',on?'#006b61':'#4a3877',200,29,17)+(on?g.line(219,58+32*i,x,b,'#169f83',2):'')+g.circle(x,b,on?10:7,on?'#00796e':'#9378db')
 });return s},
 readout:v=>'At '+(8+v*2)+'°C the shop rented '+[11,16,14,23,21,29][v-1]+' bikes. Compare the next warmer day. The count need not rise every time.',
 note:"Invented bike-shop data, independent from the book’s examples."},
 after:"A Friday forecast needs Friday-available inputs. Saturday’s cash total would leak information that the real forecast cannot use."},
 {heading:"How many neighboring days should you trust?",text:"At 15°C, the nearest records in temperature are 14°C and 16°C. Their rental counts are 14 and 23. Add them and divide by two to forecast 18.5. Add the next closest pair, 16 and 21 rentals, and the average of the four counts is still 18.5. Include the last two, 11 and 29, and the average becomes 19.\nThe number of neighbors controls how much we rely on just the closest days. Test forecasts on later Saturdays to see which choice works better.",
 figure:{label:'Number of neighbors',min:2,max:6,step:2,value:2,h:239,alt:'A widening window centered on 15 degrees includes two, four or six observations. A green line shows their mean.',
 draw(v,g){const y=[11,16,14,23,21,29],a=3-v/2,b=3+v/2,mean=y.slice(a,b).reduce((s,n)=>s+n,0)/v
 return g.rect(320-v*44,49,88*v,140,'#efe8ff',8)+g.line(320,46,320,195,'#ac9ee1')+g.text(320,31,'Forecast at 15°C',21)+g.line(320-v*44,230-6*mean,320+v*44,230-6*mean,'#008472',4)+y.map((n,i)=>g.circle(100+88*i,230-6*n,10,i>=a&&i<b?'#6343bf':'#b7b3c6')+g.text(100+88*i,222,(10+i*2)+'°',20)).join('')},
 readout:v=>v===2?'The closest pair gives 18.5 bikes.':v===4?'Four days give (16 + 14 + 23 + 21) ÷ 4 = 18.5. The average happened to stay the same.':'All six days give 19 bikes. The rule has stopped being local.',
 note:"Invented ties resolved by including paired temperatures equally far away. The green line shows prediction for 15°C."},
 after:"A shorter window makes the prediction depend on only a few days. Check some days you saved from the comparison before deciding how many to use."},
 {heading:"What do the six points ask of one line?",text:"Fit a straight trend line with an adjustable height. The best line under our squared-miss rule passes through the center of the points: mean temperature 15 and mean rentals 19. Hold that point fixed in the toy and rotate the line. At slope zero, every Saturday receives prediction 19. Tilt it uphill and inspect the vertical residuals at cold and warm temperatures. A four-bike miss has four times the squared cost of a two-bike miss.",
 figure:{label:'Bikes per extra degree',min:0,max:3,value:1.6,step:.1,h:246,alt:'A line turns through the mean point. Six vertical gaps grow and shrink as the slope changes.',
 draw(v,g){let s=g.line(65,217,579,217)+g.line(65,25,65,217)+g.line(90,124+30*v,550,124-30*v,'#6040c5',4)
 ;[11,16,14,23,21,29].forEach((n,i)=>{const x=90+92*i,y=124-6*(n-19)
 s+=g.line(x,y,x,124-6*v*(2*i-5),'#bc3661',5)+g.circle(x,y,7,'#29274d')});return s+g.circle(320,124,6,'#008470')},
 readout:v=>'Sum of squared gaps = '+[11,16,14,23,21,29].reduce((s,n,i)=>s+(n-19-v*(2*i-5))**2,0).toFixed(2)+'. Try moving the line one tick each way.',
 note:"Invented least-squares exercise. Each slope uses the same centered observations and anchor point."},
 aside:{title:'Check the fitted slope',ref:'Chapter 3',formula:'Σ (x − x̄)(y − ȳ) / Σ (x − x̄)²',body:"Centered temperatures are −5, −3, −1, 1, 3 and 5. Their products with centered rental counts sum to 114. Their squared values sum to 70, so the least-squares slope is 114/70 ≈ 1.63 bikes per degree."}},
 {heading:"How much can one unusual Saturday move the estimate?",text:"Imagine an unexpected bus party adds four rentals on the 14°C day. A line joining every observation predicts 15°C halfway between 14 and 16. The changed day raises that interpolated forecast by 2. For the fitted global line, 15°C is still the mean input. The predicted value there equals the new mean response, up 4/6 ≈ 0.67.\nThe flexible local fit reacts more to this observation. A straight line can still miss a consistent bend in the true relationship.",
 figure:{label:'Extra rentals at 14°C',min:0,max:10,value:3,h:233,alt:'A single rental spike bends an interpolating line more strongly than it moves the global straight line.',
 draw(v,g){const a=[11,16,14+v,23,21,29],m=19+v/6,b=114/70-v/70,y=n=>218-6*n
 return g.text(174,30,'Join every dot',20,'#bc3661')+g.text(449,30,'Least squares',20,'#6444c1')+g.path(a.map((n,i)=>(i?'L':'M')+(70+i*100)+' '+y(n)).join(' '),'#bc3661',3)+g.line(70,y(m-5*b),570,y(m+5*b),'#6444c1',4)+a.map((n,i)=>g.circle(70+i*100,y(n),7,i===2?'#b52e62':'#23243e')).join('')},
 readout:v=>'At 15°C the joining line predicts '+(18.5+v/2).toFixed(1)+' bikes. The straight line predicts '+(19+v/6).toFixed(1)+'.',
 note:"Invented sensitivity experiment. Both the straight line and interpolating segments are recalculated after changing the count."},
 after:"Repeated samples can move a fitted rule, which is **variance**. An inflexible rule can systematically miss a real relationship, which is **bias**."},
 {heading:"Where do the unseen days go?",text:"Set aside the last few weeks as the final test. On earlier weeks, train on weeks one through four and predict week five. Once measured, week five can enter the next training window to forecast week six. This repeats the Friday workflow. Use those validation errors to choose the forecast or its neighborhood size, then test the chosen rule once on the reserved final dates.",
 figure:{label:'Last training week',min:2,max:6,value:4,h:197,alt:'A training period grows toward the right. Only the next week is scored. The final two weeks remain sealed.',
 draw(v,g){return g.text(320,32,'Saturdays in time order',22)+Array.from({length:9},(_,i)=>g.tag(48+i*68,92,''+(i+1),i<v?'#c6f2e0':i===v?'#ffda8c':i>=7?'#d2c8fa':'#e8e8ef','#383452',57,62,21)).join('')+g.text(111,165,'Fit',20,'#006a59')+g.text(320,165,'Gold = score next',19)+g.text(529,165,'Final test',20,'#6342be')},
 readout:v=>'Fit on weeks 1–'+v+'. Score week '+(v+1)+'. Keep weeks 8 and 9 out of model selection.',
 note:"Invented forward validation with a nine-week calendar. The final purple weeks stay hidden while comparing rules."},
 after:"A forecast score should also be compared with the practical effect of too much or too little stock. You can use the same candidate predictions in a different decision calculation."},
 {heading:"Why can the stock choice exceed the usual forecast?",
 text:"Assume demand is 14 or 23 with equal chances. Squared-error prediction favors 18.5. For a stocking decision, charge $1 per idle bike and $3 per missed rental. At 19 bikes the quiet day leaves five idle and the busy day misses four, so average cost is ($5 + $12)/2 = $8.50. Adding one raises quiet-day cost by $1 and saves $3 on the busy day, lowering average cost by $1.\nKeep adding through 23. The next bike would be idle either way. Under these assumptions, 23 is the lowest-cost stock even when the best squared-error forecast stays 18.5.",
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
  note:"Invented costs, equal probabilities and two demand levels for Chapter 2’s prediction-versus-decision distinction."
 },
 after:"The follow-up chapters trace choices of features, fitting and validation through all 18 chapters of the corrected second edition, 12th printing, January 2017. The catalog year is the first edition’s 2001. Source page references count PDF sheets from the front matter."}
 ],
 takeaway:"Use past rental counts to estimate demand for a day like tomorrow. Check your rule using days you put aside. To decide how many bikes to stock, weigh the cost of bikes left idle against the cost of turning customers away.",
 check:{question:"The shop expands from dry Saturdays to winter Sundays. A fresh set of dry Saturdays also matches the old average. What does the test still need before the Sunday stocking rule can be assessed?",answer:"The extra Saturdays give more evidence about dry Saturdays. Record Sunday features available when forecasting, check predictions on later winter Sundays and measure the costs of idle bikes and shortages there. Different schedules and customers can shift both demand and the cost of errors."}
}
