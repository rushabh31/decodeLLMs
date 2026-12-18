export default [
  {
    heading:'Start the questions before collecting the first file',
    ref:'§1–3 · Development process and workflow',
    page:3,
    text:'The paper proposes a human workflow for creators and a decision aid for consumers. Creators read the questions while planning a dataset and answer as collection and other steps finish. A question can change the project. In the trail-camera example, asking how to interpret missing dim frames could lead staff to record each camera’s hours and save filtering counts before release. A mechanically generated inventory might list the remaining files while missing why they look the way they do.\n\nThe authors refined their questions over about two years, trying example sheets for two real datasets and gathering feedback from product teams, researchers, policy makers and lawyers. They moved ethical questions into the stages where the decisions happen and added a section about uses. The questions are adaptable prompts. Where a question applies but the answer cannot be recovered, the movie-review example marks it as unknown to the datasheet authors.\nDraft a possible datasheet while the cameras are still being planned. Suppose the park can either record one photo each time a sensor fires or sample the trail at fixed intervals. The two procedures answer different questions. Writing down the collection question early gives staff a reason to retain trigger settings, camera dates and rejection totals even if those fields will never be features for a bird identifier.\nA reader then uses the same record in reverse. They start with a proposed task, see which labels and observations exist, and decide what additional evidence is needed. This is why the paper’s documentation workflow is meant to influence collection and evaluation, rather than simply producing a metadata summary after the useful information has disappeared.'
  },
  {
    heading:'Design the composition and collection records together',
    ref:'§3.1–3.3 · Motivation, composition and collection',
    page:5,
    text:'Composition describes how many examples exist, what one example contains, what its label means, whether examples are related and what is missing. Collection explains how the examples arrived, what was sampled, who worked on collection and what validation was performed. For the cameras, the stable unit for identifying birds might be an image, while a survey may need the separate unit of a camera-hour. Choosing the wrong denominator would change the conclusion.\n\nIf one camera took 12 photos in four hours and another took six in one hour, the first took more photos in total. The second produced six per hour versus three per hour at the first. Even rates per camera-hour would need comparable triggers, location coverage and a way to account for repeated photos of the same bird. A datasheet can state what was collected and what assumptions a later comparison would need.\nFor each photograph, distinguish the recorded event from the thing you care about. A frame can show one bird several times if the camera triggers in short succession. Another camera may miss birds in dense shade even when the same species visits. A photo count measures images captured and kept. A visitation rate requires estimating encounters over known camera effort under reasonably comparable detection conditions.\nRecord both the concrete label and its source. If a label was assigned by one reviewer, a second person may have classified the same blurry outline differently. A composition section can list uncertain labels and omitted frames, while collection and preparation explain the procedure that produced them. These sections work together because the coordinates of a recorded example do not tell us which examples could never appear in it.',
    after:'For data about people the paper also asks about identifiability and sensitive information, consent and withdrawal, risks to data subjects, review of collection, and compensation of collectors or annotators where applicable. Publishing a dataset is a separate decision from describing it.'
  },
  {
    heading:'Reconstruct the movie-review example',
    ref:'Appendix · Figures 1–3',
    page:17,
    text:'The movie-review data came from an archive of newsgroup posts. The creators extracted usable explicit star ratings, picked reviews with strong positive and negative scores, and capped an author’s contributions at 20 reviews per label. They converted the rating into a label and removed explicit ratings and boilerplate from the text. The decisions limit dominance by prolific reviewers and reduce the chance that a classifier can guess the answer by reading the original star count.\nWork through a three-star review as if you were preparing a training file. First, recognize its rating and the scale used. Then apply the collection rule to decide whether the review enters a positive or negative class. On the five-star rule described here, three sits in the excluded middle. For a five-star review that stays, strip the explicit rating so the model has to find cues in the text.\nA change to those steps changes what a model can learn. Keeping neutral reviews with a separate label would introduce a distinct practice target. Accidentally leaving “five stars” in the input gives the model an easy cue that may not exist in new feedback. A version and a record of the cleaning procedure tell you which comparison is legitimate.',
    table:[
      ['Reported item','Movie-review polarity datasheet'],
      ['Original v1.x size','1,400 examples'],
      ['Version 2.0 size','2,000 examples'],
      ['Author limit','20 reviews per author per label'],
      ['Four-star rule','3 or above positive, 1 or below negative'],
      ['Five-star rule','4 or above positive, 2 or below negative'],
      ['Other ratings','Middle ratings and cases without a recognized rating omitted']
    ],
    after:'Some reviews contained a rating in more than one place. Later versions corrected ratings missed by the filter, unexpected ranges and cases where too much text was removed as boilerplate. In v1.1 the creators also removed non-English reviews. Two experiments using the same dataset name can therefore have different input texts. The appendix records cross-validation tags that help researchers compare results on the same splits.'
  },
  {
    heading:'Distribution and maintenance matter after publication',
    ref:'§3.6–3.7 · Appendix, Figures 3–4',
    page:9,
    text:'Distribution answers practical reuse questions. Where are the files hosted? Which terms apply? Is there a stable identifier? Can someone obtain the original data or the code that changed it? Maintenance records the responsible contact, correction process, announced updates, retention and availability of older versions. These answers let a reader retrace a result and report a problem.\n\nThe movie-review datasheet describes public distribution through the Cornell project page and records no DOI or redundant archive at the time. It also notes that the crawled reviews’ copyright generally belongs to their authors, and the datasheet records a request to cite the paper associated with that dataset. Finding a dataset on a public web page gives access to the files. It leaves the specific permission to reuse or redistribute them as a separate question.\nSuppose a later user reports that two images received reversed labels. A maintainer can confirm the source record, correct it and publish a release note describing which files changed. A paper that used the old release can still be understood if that version or a stable checksum is available. A checksum is a short fingerprint computed from file contents to test whether two copies match.\nA distribution record describes how readers obtained the dataset, what license or terms were communicated, and whom to contact. A maintenance record describes how it changes. Those responsibilities become more important when a dataset is used in several projects, because otherwise an apparently replicated analysis may silently use corrected labels or different examples.',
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
      note:'An illustrated way to cite versions. The crossed tile symbolizes the v1.1 exclusion documented in appendix Figure 3. Tiles do not represent measured counts.'
    },
    after:'The appendix identifies a maintainer and records that older versions were kept for consistency. A similar rule for the park could connect every specimen correction to a release number, so a result written against an older version remains interpretable.'
  },
  {
    heading:'Use unknowns to improve the next release',
    ref:'§3.5, §4 · Impact and challenges',
    page:10,
    text:'The paper asks authors to describe known uses, plausible new uses and applications for which the collection or labels are unsuitable. The movie-review authors could not find some collection details, including the timeframe and how collectors were compensated. Their example warns that movie reviews may not support consequential decisions about people in a different domain. That is a practical conclusion one can draw even with incomplete documentation.\n\nFor the park, a missing camera-hours log means the next survey should gather camera effort and rejected-frame counts. The current dataset can still teach identification within its documented scope. For a frequently changing dataset, recording versioned snapshots and describing when collection or filtering changed would help readers know what to compare. The paper notes that dynamic data is a harder case and maintaining datasheets adds work. Documentation exposes evidence and open questions so future collection and evaluation can address them.\nAn explicit unknown can map directly to a follow-up. If the release lost the hours when each camera ran, keep a versioned operations log in the next collection. If the original labels came from undocumented reviewers, define labeling instructions and check agreement on a small sample before the new publication. Recording that a question does not apply is a distinct choice from recording that its information is missing.\nFor a new use, read from the intended outcome backward. A day-versus-night survey needs comparable opportunity to observe both periods and an account of removed frames. A field guide requires recognizable examples. One folder can be useful for the second purpose while leaving the first unresolved. Documentation says which claim the record can support.'
  }
];
