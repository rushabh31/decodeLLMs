export default [
  {
    heading:'The benchmark was built for an audit',
    ref:'§3.1–3.5 · Tables 1–3 · Figure 3',
    page:7,
    text:"A benchmark with five photos in one group changes its group error rate by twenty percentage points when a single new error occurs. With a hundred photos, one error changes it by one point. Buolamwini and Gebru first annotate IJB-A and Adience, then build the Pilot Parliaments Benchmark to obtain substantial counts across the four intersections under study. Official portraits come from Rwanda, Senegal, South Africa, Iceland, Finland and Sweden, chosen in part for relatively high representation of women. These choices support a comparison across groups and leave many other photographic settings out of the sample.\n\nThe definitive Fitzpatrick annotations come from a dermatologist after several annotators work on the photos. Fitzpatrick skin types were defined around responses to sunlight. The audit assigns photo-based estimates and groups types I–III versus IV–VI. The binary gender labels use appearances, names and titles with the categories allowed by the products under test. They describe the audit’s reference procedure. An image alone cannot identify someone’s gender.",
    table:[
      ['Dataset','Darker, as grouped in the paper','Lighter, as grouped in the paper','People tallied'],
      ['IJB-A','20.4%','79.6%','500'],
      ['Adience','13.8%','86.2%','2,194'],
      ['PPB','46.4%','53.6%','1,270']
    ],
    after:"Only 2,194 of Adience’s 2,284 unique participants enter the labeled skin-type comparison."
  },
  {
    heading:'Follow the denominator through the audit',
    ref:'§4.2–4.4 · Table 4 · Supplement Tables 1–2',
    page:9,
    text:"Take IBM’s darker female group in PPB. Of 271 classified outcomes, 94 disagree with the audit reference, giving 94/271 ≈ 34.7% error within the group. The same 94 account for 94/154 ≈ 61.0% of all classification errors in the IBM sample. The first denominator contains the examples at risk of that rate. The second contains the pooled errors. For precision of a returned label, the denominator would instead contain the faces given that label by the product.\nFollow Microsoft’s result for the same study group. The supplemental tables record six undetected images. On the 265 detected faces, 55 classifications disagree, giving 20.8% in Table 4. For a workflow that treats a failure to detect as another failure of service, record 55 + 6 = 61 failures out of 271 attempts, roughly 22.5%. Define the stage and denominator before comparing a count across products. These data come from official photographs submitted to the tested services in April and May 2017.",
    figure:{
      alt:'The same 94 IBM errors divided by either all 271 cases in the darker female group or all 154 classification errors.',
      label:'Denominator view',min:1,max:2,step:1,value:1,h:193,
      readout:v=>v===1?'34.7% of classifications within this group were wrong.':'61.0% of all classification errors came from this group.',
      draw:(v,g)=>{
        const {rect,text}=g;
        const within=v===1, rate=within?34.7:61, base=within?271:154;
        return text(319,36,within?'Error within the group':'Share of all errors',26,'#202238',700)
          +rect(54,55,532,47,'#e6ddff',8)+rect(54,55,532*rate/100,47,'#b52e62',8)
          +text(69,86,'94 errors',23,'#ffffff',700,'start')
          +text(570,86,base+' '+(within?'cases':'errors')+' total',22,'#4935a0',700,'end')
          +text(320,153,'94 ÷ '+base+' = '+rate.toFixed(1)+'%',31,'#b52e62',700);
      },
      note:'IBM PPB counts from supplementary Table 1 and PPB subgroup size. The numerator stays fixed.'
    },
    after:'Check the two denominators. An audit of the classifier starts at 265 images. An audit of the service starts six images earlier.'
  },
  {
    heading:'The three products showed different error patterns',
    ref:'§4.4–4.5 · Table 4',
    page:9,
    text:"Read Face++ within one skin-type partition. The darker female rate is 34.5% and the darker male rate 0.7%, a gap of 33.8 percentage points using each group’s own denominator. Face++ actually does slightly better for darker males than for lighter males. Aggregating by skin type would hide that split. Across all three vendors the darker female group is highest-error, while the order among the other groups varies. Record the API snapshot, categories and detection behavior as well as group counts when interpreting that comparison.",
    table:[
      ['PPB classification error','Microsoft','Face++','IBM'],
      ['Darker female','20.8%','34.5%','34.7%'],
      ['Darker male','6.0%','0.7%','12.0%'],
      ['Lighter female','1.7%','9.8%','7.1%'],
      ['Lighter male','0.0%','0.8%','0.3%'],
      ['Overall','6.3%','10.0%','12.1%']
    ],
    after:"A displayed zero records no classification errors for that group under the test protocol. A finite test can miss errors on a fresh sample, especially if the group has few observations."
  },
  {
    heading:'What did the more consistent photos test?',
    ref:'§4.4, §4.7 · Table 5',
    page:9,
    text:"Imagine the first audit compared one group’s studio portraits to another group’s dim side views. Lighting and pose could contribute to the error gap. The authors examine just the South African photos, which have comparable resolution and more consistent lighting and pose. That subset includes 91 lighter and 346 darker images. The darker female group still has the highest rate for all three services: 23.8% for Microsoft, 36.0% for Face++ and 33.1% for IBM. A simple explanation based entirely on differences between countries’ photo setups becomes less plausible. The restricted photos cannot identify the cause or estimate performance in a new camera setting."
  },
  {
    heading:'What a confidence score could and could not reveal',
    ref:'§4.6–5 · Figure 4',
    page:11,
    text:"IBM was the only audited service to return a confidence number. For the lighter groups, the reported confidence tends to cluster near 1. The darker female group shows a wider spread in Figure 4. To test calibration, pair each confidence score with whether its output agrees with the reference. Across predictions made at about 90% confidence, check whether roughly 90% actually agree. That requires the outcomes as well as a box plot of reported confidence.\n\nThe tested services supply fixed decisions and do not expose a way to change the decision threshold or inspect both category probabilities. A reviewer can count errors at those operating points. Mapping how false positives and false negatives change at a different threshold requires additional model outputs. The authors call for transparent benchmark composition and reporting, and discuss consent and a means for people to contest failures."
  }
];
