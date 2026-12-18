export default [
  {
    heading:'The benchmark was built for an audit',
    ref:'§3.1–3.5 · Tables 1–3 · Figure 3',
    page:7,
    text:'The authors first annotated two widely used face benchmarks, IJB-A and Adience, to check how their examples were distributed. Then they built the Pilot Parliaments Benchmark, or PPB, using official photos from Rwanda, Senegal, South Africa, Iceland, Finland and Sweden. They chose African and European countries with relatively high parliamentary representation of women to obtain substantial coverage in all four groups. The goal was to make comparisons possible. The resulting sample does not estimate how those groups are distributed in the world or among a product’s users.\n\nFor PPB, a dermatologist supplied the definitive Fitzpatrick annotations after multiple annotators worked on the photos. The Fitzpatrick scale was developed around skin response to sunlight. The audit used photo-based assessments grouped as types I–III and IV–VI. The binary labels used names, titles or prefixes and appearance to record perceived gender in the categories supported by the vendors. The paper identifies these labels as a limited operational choice.\nThink of building a benchmark with a table for counts before inspecting any company results. If one intersection has five examples, one incorrect result changes its error rate by twenty points. If it has a hundred examples, one changes it by one point. Broader coverage lets a reviewer inspect each rate with more evidence. The authors chose official portraits and parliamentary settings partly for that comparative purpose, while the resulting data leave out many real camera conditions.\nThe labels are part of the measurement protocol. A dermatologist’s Fitzpatrick assessment supports consistency about the audit’s skin-type variable. The binary output categories were imposed by the products under test and the study’s operational labels, with no broad claim that a photo can identify someone’s gender. When interpreting the tables, state what each grouping meant in that particular evaluation before using the result to motivate a separate study.',
    table:[
      ['Dataset','Darker, as grouped in the paper','Lighter, as grouped in the paper','People tallied'],
      ['IJB-A','20.4%','79.6%','500'],
      ['Adience','13.8%','86.2%','2,194'],
      ['PPB','46.4%','53.6%','1,270']
    ],
    after:'The Adience figure in this table is the count used for the paper’s skin-type comparison in Table 3. Sections 3.2–3.3 explain that Adience had 2,284 unique participants and 2,194 images that could be annotated for the skin-type and gender categories.'
  },
  {
    heading:'Follow the denominator through the audit',
    ref:'§4.2–4.4 · Table 4 · Supplement Tables 1–2',
    page:9,
    text:'The study queried Microsoft, Face++ and IBM commercial facial analysis tools in April and May 2017. Table 4 uses the benchmark’s female or male label as the reference. A group’s **true positive rate** is the fraction of evaluated examples with its reference label that received that label from the system. The error rate shown is one minus that rate. Positive predictive value answers a different question. Of the examples that received a particular label, how many had that reference label? The false positive rate starts from examples with the other reference label.\n\nFor IBM, 94 of the 271 PPB examples in the darker female group disagreed with the reference label, which gives 34.7%. Those 94 errors were also 61.0% of IBM’s 154 classification errors. The two percentages answer different questions. One describes the chance of a miss within that group in this test. The other describes which group accounted for the pooled errors.\nWrite the IBM numbers as three stacked questions. Out of 271 classified examples in the dark female group, 94 disagreed. Out of all IBM classification errors, 94 came from that same group. We could also ask what happens to someone whose photo produces no classification. A system used in practice might reject that picture at a different stage, so a count of classification errors alone will miss their experience.\nFor the Microsoft example, using 55 ÷ 265 reproduces the 20.8% among detected faces. If the workflow treats absence of detection as a failed service, 55 wrong classifications plus six undetected outcomes yields 61 failures out of 271, or about 22.5%. State whether detection is included before comparing product or subgroup percentages.',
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
    after:'The supplement separately reports faces that were undetected. For example, the Microsoft darker female group had six undetected images. Its 55 classification errors among the remaining 265 images yield the 20.8% in Table 4. End-to-end error for a workflow that also counts failures to detect a face would need a different denominator or a separately reported detection rate.'
  },
  {
    heading:'The three products showed different error patterns',
    ref:'§4.4–4.5 · Table 4',
    page:9,
    text:'Breaking out all four groups shows that the gap within the darker-skin partition was substantial. Face++ had 34.5% error for the darker female group and 0.7% for the darker male group. That product did slightly better on darker males than lighter males. The finding was consistent about **which group had the highest error** across the three tools, with room for different rankings in the other groups.\nCompare the darker female and darker male rows for one product before comparing companies. For Face++, subtract .7 from 34.5 to obtain a difference of 33.8 percentage points. Dividing one rate by the other answers a relative question, and a very small denominator rate can make that ratio unstable. The within-product arithmetic already shows why saying “the darker skin-type group performed worse” hides variation inside that group.\nA company comparison depends on running each service against a compatible test and recording any undetected cases. It also should name the API snapshot and its allowable outputs. A table that shows the highest-error group consistently can motivate action. It does not show one universal ordering of all the other groups.',
    table:[
      ['PPB classification error','Microsoft','Face++','IBM'],
      ['Darker female','20.8%','34.5%','34.7%'],
      ['Darker male','6.0%','0.7%','12.0%'],
      ['Lighter female','1.7%','9.8%','7.1%'],
      ['Lighter male','0.0%','0.8%','0.3%'],
      ['Overall','6.3%','10.0%','12.1%']
    ],
    after:'A zero in this table means this finite test recorded no classification errors for that tool and group. It is compatible with some errors on a new sample. Smaller groups give less precise rates.'
  },
  {
    heading:'What did the more consistent photos test?',
    ref:'§4.4, §4.7 · Table 5',
    page:10,
    text:'Different parliaments had different lighting and poses, so one explanation for the error pattern would be that particular groups tended to be photographed under worse conditions. The authors isolated the South African subset, whose images had comparable resolution and more consistent pose and illumination. This subset still included both lighter and darker groups, with 91 and 346 images respectively.\n\nThe darker female group remained the highest-error group for all three tools, with error of 23.8% for Microsoft, 36.0% for Face++ and 33.1% for IBM. This weakens a simple explanation based entirely on differences between countries’ photographs. It leaves open what aspects of the images or training data caused the gaps. The authors describe the original test as relatively favorable because official photos are constrained. Performance in less controlled settings calls for its own measurements.\nSuppose an initial audit mixes polished studio portraits from one group with dim side-angle photos from another. A gap might reflect camera conditions, differences in learned features, or both. Restricting the sample to more comparable pictures reduces one source of variation. In this paper the highest-error intersection stayed the same on the South African subset. The exact percentages did not have to stay the same for that pattern to be evident.\nA subset restriction also changes the sample. It can have fewer observations, be less representative of the target service, and leave some unmeasured image differences. For a deployment review, state which conditions were held more constant, report the remaining group counts, and run a separate test for the real camera environment.'
  },
  {
    heading:'What a confidence score could and could not reveal',
    ref:'§4.6–5 · Figure 4',
    page:11,
    text:'Only IBM returned a confidence number along with the label. Figure 4 plots those numbers by group. Confidence clustered close to 1 for the lighter groups and was more spread out for the darker female group. A classifier’s reported certainty is distinct from the fraction of its labels that agree with the benchmark. Checking calibration would require relating its reported certainty to actual outcomes.\n\nThe tested APIs fixed the output decision. They did not expose probability scores for both categories or give users a threshold control. That means the audit could show one operating point per service and group but could not map how true and false positive rates would change with a different threshold. The paper asks for transparent benchmark composition, subgroup performance reporting and active work to address mismatches, with consent and redress as concerns beyond the audit itself.\nIf a classifier says it is 90% confident on a set of cases, calibration would ask whether about nine in ten of those answers agree with the reference. A box plot of confidence values alone cannot give that fraction. To calculate it, keep the returned score and actual outcome together, then compare accuracy within ranges of scores. You can also compare which groups receive uncertain outputs more often, while keeping that distinct from eventual correctness.\nA decision threshold is a cutoff used to turn a score into a label or review action. If the API reveals one fixed label with no adjustable threshold, the auditor cannot draw the whole trade-off as the threshold moves. Testing that setting can still reveal gaps, which motivates asking for better documentation, targeted follow-up, and a way to contest failures.'
  }
];
