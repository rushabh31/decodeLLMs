export default [
  {
    heading:'Start the questions before collecting the first file',
    ref:'§1–3 · Development process and workflow',
    page:3,
    text:"Before installing a trail camera, decide whether it takes a picture at fixed intervals or only when a sensor fires. If a reader later asks how often birds appear after dark, those two collection schemes imply different denominators. Reading the datasheet questions while planning gives the crew a reason to retain camera schedules, trigger settings and rejected-frame totals. Answer the questions as each stage finishes, while the people who made the decisions can explain what happened. A file listing after publication can count the photos while losing those decisions.\n\nGebru and colleagues refined the prompts over about two years using two real datasets and discussion with product teams, researchers, lawyers and policy makers. They moved ethical questions alongside the relevant operational steps and added questions on use. The result is adaptable. When the example datasheet’s authors could no longer recover a detail, they state that it is unknown to them. A dataset consumer can read from a proposed use back through the labels and collection procedure to decide what the release can support."
  },
  {
    heading:'Design the composition and collection records together',
    ref:'§3.1–3.3 · Motivation, composition and collection',
    page:5,
    text:"One park camera provides 12 images over four hours and another provides six images in one hour. A folder count gives the first camera twice as many images. An exposure-normalized count gives it 3 images per camera-hour while the second gives 6. That is still a rate of captured images. A bird can trigger the camera several times in one visit and a dim camera can miss birds entirely. A visitation claim would need a visit-counting rule and sufficiently comparable operation, triggers and lighting.\nIn the composition section, record the unit of an example, repeated images, label definitions and omissions. In collection, explain where cameras ran, for how long and which staff helped gather and check results. Preserve reviewer agreement or uncertainty if those labels could change at a dim outline. When data concerns people, the authors ask about sensitive or identifying information, consent and withdrawal, risks, oversight and how collection and labeling were compensated where applicable. That record helps someone decide whether and how to distribute or reuse a particular release.",
    after:'Record the release decision separately. A complete description of why certain images are sensitive might be a good reason to keep those images private.'
  },
  {
    heading:'Reconstruct the movie-review example',
    ref:'Appendix · Figures 1–3',
    page:17,
    text:"Take a newsgroup review reading “The ending fell flat. One out of five stars.” The creators of the movie-review dataset first extracted a rating and identified its scale. On a five-star scale, ratings at most two became negative and at least four positive, leaving three out of the binary dataset. The review stays as a negative example but its extracted rating is removed from the input text. On a four-star scale the cutoffs were at most one and at least three. They also capped an author at 20 reviews per label, so one prolific voice could not supply most positive and negative examples.\n\nRemoving explicit stars and boilerplate makes the model look for evidence that might be present in other reviews. Residual mentions such as “one star out of five” would let it recover part of the label generation rule. Excluding middle ratings also means a neutral review from a later collection is outside the labeling scheme used to produce this particular dataset.",
    table:[
      ['Reported item','Movie-review polarity datasheet'],
      ['Original v1.x size','1,400 examples'],
      ['Version 2.0 size','2,000 examples'],
      ['Author limit','20 reviews per author per label'],
      ['Four-star rule','3 or above positive, 1 or below negative'],
      ['Five-star rule','4 or above positive, 2 or below negative'],
      ['Other ratings','Middle ratings and cases without a recognized rating omitted']
    ],
    after:"Later versions fixed repeat ratings missed by the filter, unexpected scales and cases where boilerplate removal deleted useful text. V1.1 removed non-English reviews. The appendix’s cross-validation tags allow another experiment to reuse the same splits. A version identifies which text and filtering rules went into that comparison."
  },
  {
    heading:'Distribution and maintenance matter after publication',
    ref:'§3.6–3.7 · Appendix, Figures 3–4',
    page:9,
    text:"A user reports that the park released two reversed labels. A maintainer can check the field record, correct the labels and identify which files changed in a new release. A report using an earlier release still needs an older copy or a stable way to identify it. Distribution questions specify where a copy came from, its identifier, any terms and how to reach the owner. Maintenance questions cover who makes corrections, how readers learn about new versions and whether old releases stay accessible.\n\nThe movie-review example lists Cornell’s project page as the distribution point and records no DOI or redundant archive at the time. Its datasheet also records the request to cite the associated paper and notes that copyright in individual reviews generally belongs to the authors. A future reader needs the documented terms as well as access to the files.",
    figure:{
      alt:'Two versioned dataset releases remain traceable through the corresponding benchmark runs and datasheets.',
      label:'Release',min:1,max:2,step:1,value:1,h:200,
      readout:v=>v===1?'Version 1.0 records the original set of reviews.':'Version 1.1 removes non-English reviews. Use that same version when repeating the run.',
      draw:(v,g)=>{
        const {rect,text,line,flow,path}=g;
        const current=v===1?'v1.0':'v1.1';
        let svg=path('M20 127 V57 H85 L103 72 H186 V127 Z','#6746ce',2,'#e6ddff');
        svg+=text(103,107,current,25,'#4935a0',700)+flow(202,94,274,94);
        for(let i=0;i<4;i++)svg+=rect(32+27*i,112,15,8,v===2&&i===3?'#ffdeeb':'#6141c8',2);
        if(v===2)svg+=path('M111 109 l10 12 m0 -12 l-10 12','#ba3863',2);
        svg+=rect(294,53,157,77,'#c8f2e6',9,'#00796e',2)+text(372,86,'Datasheet',23,'#00796e',700)+text(372,116,current,22,'#00796e',700);
        svg+=flow(462,94,496,94)+rect(511,53,111,77,'#dceaff',9,'#285db5',2)+text(566,87,'Run',23,'#285db5',700)+text(566,116,current,22,'#285db5',700);
        return svg+text(320,174,v===1?'Earlier archived snapshot':'Non-English reviews removed',24,'#202238',700);
      },
      note:"Invented release tiles. The crossed tile represents the kind of deletion documented for v1.1 in Appendix Figure 3. It stands for a revision rather than a measured deletion count."
    },
    after:"The appendix identifies a contact and says the authors kept older versions for consistency. For the park, a release log linking the reversed-label correction to a version would preserve the meaning of results reported before the fix."
  },
  {
    heading:'Use unknowns to improve the next release',
    ref:'§3.5, §4 · Impact and challenges',
    page:10,
    text:"A day-versus-dusk survey needs to know when cameras could observe the trail and which frames the filter removed. A field guide only needs a representative image of a visible bird of each species it covers. The same park release can supply examples for one application and leave the other unanswerable. Missing camera-hours records suggest a concrete change for the next release. Log the collection effort and contrast rejected frames with accepted ones, then tie the logs to a dataset version.\n\nThe movie-review datasheet records unknown collection details, including the timeframe and how collectors were compensated. It also describes applications that the review labels are poorly suited to support. In work with frequently changing data, a snapshot and a short record of how sampling changed can keep later evaluations comparable. The paper recognizes the maintenance burden and separates questions that do not apply from ones whose answers are still unknown."
  }
];
