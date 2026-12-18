export default [
  {
    heading:'Start the questions before collecting the first file',
    ref:'§1–3 · Development process and workflow',
    page:3,
    text:'The paper proposes a human workflow for creators and a decision aid for consumers. Creators read the questions while planning a dataset and answer as collection and other steps finish. A question can change the project. In the trail-camera example, asking how to interpret missing dim frames could lead staff to record each camera’s hours and save filtering counts before release. A mechanically generated inventory might list the remaining files while missing why they look the way they do.\n\nThe authors refined their questions over about two years, trying example sheets for two real datasets and gathering feedback from product teams, researchers, policy makers and lawyers. They moved ethical questions into the stages where the decisions happen and added a section about uses. The questions are adaptable prompts. Where a question applies but the answer cannot be recovered, the movie-review example marks it as unknown to the datasheet authors.'
  },
  {
    heading:'Design the composition and collection records together',
    ref:'§3.1–3.3 · Motivation, composition and collection',
    page:5,
    text:'Composition describes how many examples exist, what one example contains, what its label means, whether examples are related and what is missing. Collection explains how the examples arrived, what was sampled, who worked on collection and what validation was performed. For the cameras, the stable unit for identifying birds might be an image, while a survey may need the separate unit of a camera-hour. Choosing the wrong denominator would change the conclusion.\n\nIf one camera took 12 photos in four hours and another took six in one hour, the first took more photos in total. The second produced six per hour versus three per hour at the first. Even rates per camera-hour would need comparable triggers, location coverage and a way to account for repeated photos of the same bird. A datasheet can state what was collected and what assumptions a later comparison would need.',
    after:'For data about people the paper also asks about identifiability and sensitive information, consent and withdrawal, risks to data subjects, review of collection, and compensation of collectors or annotators where applicable. Publishing a dataset is a separate decision from describing it.'
  },
  {
    heading:'Reconstruct the movie-review example',
    ref:'Appendix · Figures 1–3',
    page:17,
    text:'The movie-review data came from an archive of newsgroup posts. The creators extracted usable explicit star ratings, picked reviews with strong positive and negative scores, and capped an author’s contributions at 20 reviews per label. They converted the rating into a label and removed explicit ratings and boilerplate from the text. The decisions limit dominance by prolific reviewers and reduce the chance that a classifier can guess the answer by reading the original star count.',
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
    text:'Distribution answers practical reuse questions. Where are the files hosted? Which terms apply? Is there a stable identifier? Can someone obtain the original data or the code that changed it? Maintenance records the responsible contact, correction process, announced updates, retention and availability of older versions. These answers let a reader retrace a result and report a problem.\n\nThe movie-review datasheet describes public distribution through the Cornell project page and records no DOI or redundant archive at the time. It also notes that the crawled reviews’ copyright generally belongs to their authors, and the datasheet records a request to cite the paper associated with that dataset. Finding a dataset on a public web page gives access to the files. It leaves the specific permission to reuse or redistribute them as a separate question.',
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
    text:'The paper asks authors to describe known uses, plausible new uses and applications for which the collection or labels are unsuitable. The movie-review authors could not find some collection details, including the timeframe and how collectors were compensated. Their example warns that movie reviews may not support consequential decisions about people in a different domain. That is a practical conclusion one can draw even with incomplete documentation.\n\nFor the park, a missing camera-hours log means the next survey should gather camera effort and rejected-frame counts. The current dataset can still teach identification within its documented scope. For a frequently changing dataset, recording versioned snapshots and describing when collection or filtering changed would help readers know what to compare. The paper notes that dynamic data is a harder case and maintaining datasheets adds work. Documentation exposes evidence and open questions so future collection and evaluation can address them.'
  }
];
