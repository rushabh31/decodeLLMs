export default [
  {
    heading:'Build a card that another team can use',
    ref:'§4.1–4.3, §4.5–4.9 · Figure 1',
    page:3,
    text:'The paper proposes nine sections. **Model details** identifies the developer, date, version, model type, training information and contact. **Intended use** names users, tasks and uses outside scope. **Factors** explains what might change performance, then says which of those factors the evaluation actually measures. **Metrics** names the error measures, thresholds and ways the authors estimate variation. **Evaluation data** describes how the test was chosen and prepared. **Training data** describes the inputs that shaped the model, within disclosure constraints. **Quantitative analyses** shows the measured results, including individual groups and intersections. **Ethical considerations** and **caveats and recommendations** describe foreseeable risks, mitigation choices and gaps in the evidence.\n\nFor the parcels, camera type could be a relevant factor even if both tested warehouses use the same camera. The card should record camera type as relevant and describe the narrow coverage. It should link the specific test data or its documentation, explain how dents were verified, and distinguish that test from the examples used to fit the model.\nImagine you receive the parcel model from another team with one advertised score. You still need to know if the test used the same cameras and whether damage was verified after shipping or before it. A model card connects these questions to evidence. Separate what goes into the model, what counts as a correct outcome, and what action somebody takes at a threshold. You can then reconstruct the result in a new warehouse or identify a gap before spending time on the wrong test.\nThe proposed sections are useful because they show which people can answer which question. Model developers know how the weights were trained. Operators know realistic lighting and review capacity. Dataset records explain how the test labels were made. Write a concrete intended use, such as sending possibly dented boxes to a worker, so a later team can compare its workflow against the one the evidence actually supports.'
  },
  {
    heading:'The same four cells answer four different questions',
    ref:'§4.4.1 · Classification systems',
    page:5,
    text:'Return to the fictional test at the 50% threshold. There are four dented parcels flagged, one dented parcel let through, two intact parcels flagged and three intact parcels let through. False positive and false negative rates start from the inspector’s reference labels. Discovery and omission rates start from the scanner’s decisions. All four rates can be relevant depending on who needs to act.\nUse the confusion matrix, a table of decisions crossed with known outcomes. Start at the four flagged dents. These appear in both the sensitivity calculation and the calculation of how many flags are justified. The difference is where you add up the rest of the denominator. Among confirmed dents, the one let through gives a false negative rate of 1 ÷ 5. Among flags, the two intact parcels give false discovery at 2 ÷ 6. Among cleared boxes, one of four is dented, so false omission is 25%.\nWhen the control groups the same cells differently, the boxes have not changed shape or moved in the world. The panel changes the population named in the question. Reporting “error rate” without that population leaves a review team unable to estimate either the missed damage or its workload.',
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
    after:'The review team can use the discovery rate to estimate the proportion of wasted inspections. The carrier considering cleared parcels cares about the omission rate. Equal opportunity in the paper’s classification discussion compares false negative rates across groups. Equalized odds compares both false positive and false negative rates. A card can provide evidence for these definitions while recording the consequences of each decision.'
  },
  {
    heading:'How much evidence is there for a difference?',
    ref:'§4.4.3, §4.7, §5.1 · Figure 2',
    page:7,
    text:'The smile-classifier prototype uses the CelebA training and test splits. It breaks down four error rates using age and gender annotations, separately and together. The paper notes that older men have a higher false discovery rate than other groups in the prototype, while men in aggregate have a higher false negative rate than women. The first compares incorrect smile predictions among those predicted to smile. The second compares misses among images labeled as smiling.\n\nThe figure reports bootstrap confidence intervals. A bootstrap repeatedly draws a test set of the same size by sampling existing test examples with replacement and recalculates the metric. The spread tells a reader how much the estimate could move under resampling. It does not broaden the set of circumstances covered by the original evaluation.\nLook at a very small subgroup. A single mistaken box out of five changes its error estimate by twenty percentage points. A single mistaken box out of fifty changes it by only two. Even before computing uncertainty, the test sizes explain why two displayed rates with similar heights can offer unequal evidence.\nFor an imagined bootstrap of those five boxes, draw five with replacement. One problematic box can appear twice and one easy box can be absent. Compute the measure for that draw, then repeat many times. The resulting spread reflects variability under resampling that test set, and the paper asks reporters to explain how they obtained it. It cannot turn one lighting setup into a diverse lighting study or make weak reference labels more trustworthy.',
    table:[
      ['Detail reported in Figure 2','Smile detector prototype'],
      ['Version and date','v1, 2018'],
      ['Training and test examples','CelebA’s respective train and test splits'],
      ['Decision threshold','0.50'],
      ['Reported error-rate range','0.04–0.14, as stated in the card'],
      ['Uncertainty method','95% intervals using bootstrap resampling']
    ],
    after:'The card cautions against treating visible smiles as underlying emotion. It also documents that race, skin type, camera details and environment were not included in the breakdown. The legacy age and binary gender annotations are test variables, not comprehensive measures of identity.'
  },
  {
    heading:'A rating curve can test separation without choosing a threshold',
    ref:'§4.4.2, §5.2 · Figure 3',
    page:8,
    text:'The toxicity model returns a score. Instead of choosing one cutoff, the prototype compares versions 1 and 5 using **pinned AUC**. An AUC measures how well scores rank positive and negative examples across possible thresholds. Here it is calculated using the test subgroup together with a shared background of other examples. That comparison can reveal score distributions that look different against the same background. It does not pick a moderation threshold or report the rates at one.\n\nThe authors construct sentences from templates with interchangeable identity terms and include both toxic and non-toxic language. A result by term describes what the model does on comments that mention that term, not the identity of their authors. The plots show poorer performance for some terms in version 1 and higher results in version 5. Templates make a controlled comparison possible and leave real conversational context and many phrasings outside the test.\nPicture two comments from the toy rating task. If a toxic comment reliably gets a higher score than a non-toxic one, their ranking contributes favorably to AUC, the area under a curve comparing how often the classifier flags each kind as its threshold changes. Now mix the subgroup with a common background. This lets the prototype compare distributions for different identity words against the same pool rather than treating each template as an isolated world.\nAsk a second question before using the result to make policy. If both comments exceed a chosen removal threshold, they would both be removed despite being correctly ranked relative to one another. The ranking plot supports a separation claim, while deciding on deletion needs threshold-specific outcome counts, cases beyond templates, and evidence about who reviews or appeals.',
    after:'The card describes supporting a human moderator as intended use. A site planning to delete comments automatically must evaluate that action and its threshold independently, even if the ranking improves on the template set.'
  },
  {
    heading:'Make room for missing evidence and ethical questions',
    ref:'§4.3–4.9, §6',
    page:6,
    text:'A developer can release useful training-data information even when some examples are proprietary or sensitive. The paper asks for the most useful permissible description and references to dataset documentation. It also asks whether evaluation factors can be inferred responsibly, how their annotations were obtained, what privacy steps apply and whether reporting combinations could identify people in small groups. Ethical considerations include foreseeable use in consequential decisions and steps taken to reduce harm.\n\nThe same reporting choice matters for the parcel version upgrade. If the card covers the old warehouse at 0.50, a new warehouse with different lighting needs evidence about its own conditions. Record the version, repeat the test on the usual cases and a deliberately difficult set, and say which failure rates are acceptable for the intended human review. Those statements tell another reader what was measured and what decision it can inform.\nFor a new warehouse, write down the missing decision and the first test that would inform it. For example, record that dim-light performance was evaluated only in one facility and that no infrared water-damage examples were tested. This explicit limitation helps a potential user plan new sampling rather than stretching an available number to justify a new purpose.\nA useful ethical section also names the people who might be affected when an error occurs. Overflagging can overwhelm review staff or delay shipments. A privacy review matters when a model or test uses personally revealing images, especially when a tiny breakdown could expose details about particular individuals. Keep denominators and access arrangements in view alongside the score. Where detailed reporting is legitimately constrained, state what was omitted and why.'
  }
];
