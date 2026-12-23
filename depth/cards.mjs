export default [
  {
    heading:'Build a card that another team can use',
    ref:'§4.1–4.3, §4.5–4.9 · Figure 1',
    page:3,
    text:"Receiving a parcel-inspection model starts with a practical question. Have we tested anything like our warehouse, and is the supported action a worker review or an automated rejection? Mitchell and colleagues provide nine areas of evidence. Model details identify the version and responsible team. Intended use specifies who will use it and how. Factors lists possible sources of performance variation and those included in testing. Metrics covers the threshold, score definition and uncertainty. Evaluation data explains the reference labels and test selection, while training data describes what shaped the weights. Quantitative analyses uses subgroup results and intersections. Ethical considerations and caveats describe material risks, mitigations and important limits.\n\nFor the parcel model, go from that checklist to names and observations. The evaluation may include multiple warehouses but only one camera type. Say what kind of dents an inspector verified and which photographs the test held out from training. If the action is to route possible damage to a human, tie the results to how that queue actually works. A warehouse with another camera might then see precisely which evidence is missing."
  },
  {
    heading:'The same four cells answer four different questions',
    ref:'§4.4.1 · Classification systems',
    page:5,
    text:"At a threshold of 0.50, the invented warehouse catches four dents and misses one. It flags two intact boxes and clears three. A false negative rate starts with all five dents, so it is 1/5. A false positive rate starts with all five intact boxes, so it is 2/5. Now change the question to “how much of the review queue is unnecessary?” The denominator is the six flagged boxes, giving false discovery 2/6. A person receiving a cleared parcel asks about false omission: one dent among four cleared, or 25%.\nGrouping the same confusion matrix by actual class or model decision changes which question the rate answers. This also matters for comparing groups. Equal opportunity compares false negative rates across groups, equivalently their true positive rates. Equalized odds compares both false negative and false positive rates. The card can give those counts and summarize what each kind of mistake costs people in the workflow.",
    table:[
      ['Error measure','Question','Fictional parcel result'],
      ['False positive rate','Of intact boxes, how many were flagged?','2 ÷ 5 = 40%'],
      ['False negative rate','Of dented boxes, how many were missed?','1 ÷ 5 = 20%'],
      ['False discovery rate','Of flagged boxes, how many were intact?','2 ÷ 6 = 33.3%'],
      ['False omission rate','Of boxes cleared, how many were dented?','1 ÷ 4 = 25%']
    ],
    figure:{
      alt:'Choose whether to read the test by true dents or by parcels flagged, producing different denominators.',
      label:'Read the test by',min:1,max:2,step:1,value:1,h:190,
      readout:v=>v===1?'One dented parcel in five was missed.':'Two of the six flagged parcels were intact.',
      draw:(v,g)=>{
        const {text,rect,circle}=g;
        const flagged=v===2;
        let svg=text(320,35,flagged?'Six parcels flagged':'Five dented parcels',26,'#202238',700);
        for(let i=0;i<(flagged?6:5);i++){
          const x=320-(flagged?174:143)+62*i;
          const correct=i<4;
          svg+=rect(x,56,39,42,correct?'#c8f2e6':'#ffdeeb',5,correct?'#00796e':'#b52e62',2)
              +circle(x+19.5,77,5,correct?'#00796e':'#b52e62');
        }
        return svg+text(320,152,flagged?'2 intact / 6 flagged':'1 missed / 5 dented',26,'#b52e62',700);
      },
      note:'Fictional 50% threshold. Switch from a group defined by the inspector to a group defined by the model.'
    },
    after:'For an inspection team, “How many of our visits were wasted?” starts with parcels flagged for inspection. “How many problems did we miss?” starts with all parcels that actually had a problem.'
  },
  {
    heading:'How much evidence is there for a difference?',
    ref:'§4.4.3, §4.7, §5.1 · Figure 2',
    page:7,
    text:"In the smile example, a false discovery is calculated among predicted smiles and a false negative among images labeled smiling. Switching denominators changes what the result says. On CelebA, the prototype reports older men as having the highest false discovery rate among its age–gender intersections, while men in aggregate have a higher false negative rate than women. The results describe labeled visible expressions rather than a person’s underlying emotions.\n\nA check on five parcels changes twenty percentage points when one prediction changes. At fifty, it changes two points. For a bootstrap interval, sample as many test items as the original sample had, drawing with replacement, and recompute the metric on every resample. A problematic parcel can appear twice in one resample and disappear in another. The resulting distribution estimates the sensitivity of the measured rate to sampling under the test setup. It cannot supply evidence for other warehouses, labels or cameras.",
    table:[
      ['Detail reported in Figure 2','Smile detector prototype'],
      ['Version and date','v1, 2018'],
      ['Training and test examples','CelebA’s respective train and test splits'],
      ['Decision threshold','0.50'],
      ['Reported error-rate range','0.04–0.14, as stated in the card'],
      ['Uncertainty method','95% intervals using bootstrap resampling']
    ],
    after:"The example card documents age and binary gender annotation groups. Its breakdown does not measure race, skin type, camera or environment. Those gaps help the reader decide which claims can be made from the displayed rates."
  },
  {
    heading:'A rating curve can test separation without choosing a threshold',
    ref:'§4.4.2, §5.2 · Figure 3',
    page:8,
    text:"Take a high-scored abusive comment and a lower-scored benign one. This ordering favors the model’s AUC, a metric that integrates the threshold tradeoff between true- and false-positive rates. In pinned AUC, evaluate a subgroup together with the same set of background examples used for other subgroups. The prototype compares versions 1 and 5 on toxic and non-toxic templates whose identity words can be swapped. This tests how the words mentioned in the comments change the rankings. The authors’ identities are outside that observation.\n\nThe newer version scores higher on several of the terms. If both example comments still cross a low removal threshold, the correct ranking would result in both being removed. Choosing a threshold therefore requires error counts at that cutoff and conversational examples beyond the selected templates.",
    after:"The intended role in the model card is to support a human moderator. Changing the action to automatic deletion would require evidence for that use, including how problematic decisions can be reviewed."
  },
  {
    heading:'Make room for missing evidence and ethical questions',
    ref:'§4.3–4.9, §6',
    page:6,
    text:"Suppose a new warehouse uses infrared lighting to inspect for water damage. The current card covers visible dents at threshold 0.50. Document the difference in camera and target, collect labeled examples under normal and difficult conditions, and keep the version and review decision explicit. Overflagging can fill the review queue and delay shipments. Misses can pass damaged goods through. A threshold evaluation needs both error rates for the actual operating conditions.\n\nThe paper asks for the most informative permissible account of training data, with references to dataset documentation when available. For evaluations involving people, describe what the labels represent, where they came from and what privacy limits apply. A cross-tab with a handful of people can expose details. Say why particular details were withheld and which kinds of conclusions the remaining evidence still supports."
  }
];
