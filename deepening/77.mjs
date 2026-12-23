export default {
  reading:{
    title:'ColPali: Efficient Document Retrieval with Vision Language Models',
    url:'https://huggingface.co/blog/manu/colpali',
    lesson:'Compare the indexing pipeline with the visual patch matching examples. The page heatmaps show where a term can match, and the worked loss here explains how the match scores change during training.'
  },
  sections:[
    {
      heading:'Find the competing page that drives a training update',page:6,ref:'§4.1 · Equation 2',
      text:"Hold the correct page score at 2.0 and a decoy at 0.7. Vary the second decoy. The loss is ln(1 + exp(max(0.7, decoy) − 2.0)). Below 0.7, the decoy you move is not the one used. When it beats 0.7, the margin to the correct page shrinks.",
      figure:{
        label:'Competitor score × 10',min:0,max:40,step:5,value:20,h:258,
        alt:'The bar for one competing page changes length, and a dot marks whichever nonmatching page has the higher score.',
        note:"The page scores are invented. Equation 2 supplies the ranking loss.",
        draw(v,g){
          const values=[2,.7,v/10], winner=v/10>.7?2:1;
          let s=g.text(320,28,'Query: 2024 travel budget',25);
          ['True page','Other A','Other B'].forEach((n,i)=>{
            const y=54+i*60;
            s+=g.text(161,y+31,n,22,'#202238',600,'end')+g.rect(177,y,332,44,'#f1ebf8',6)
              +g.rect(177,y,83*values[i],44,i===0?'#85cdbc':i===winner?'#e99e63':'#bda3e5',6)
              +g.text(552,y+31,values[i].toFixed(1),23);
            if(i===winner)s+=g.circle(587,y+22,8,'#a96529');
          });
          return s;
        },
        readout(v){
          const b=v/10,h=Math.max(.7,b),loss=Math.log1p(Math.exp(h-2));
          return 'Other B scores '+b.toFixed(1)+'. '+(b>.7?'B':'A')+' is the hard negative at '+h.toFixed(1)+'. The loss for this query is '+loss.toFixed(2)+'.';
        }
      },
      after:"The change at 0.7 comes from choosing a different hard negative. It does not require replacing the ground truth or changing any other score."
    },
    {
      heading:'Add detail only after measuring index size',page:18,ref:'Appendix B.3 · Table 4',
      text:"Table 4 reports 8.60 KB per page for BGE-M3, 3.00 KB for the dense BM25 representation, and 257.5 KB for ColPali float16 embeddings. Under those rates a million pages require about 8.6 GB, 3 GB, and 257.5 GB of raw stored representations using decimal units.\n\nIndex metadata, compression and the mixture of pages change deployment totals. The measured per-page representation gives one input to that estimate.",
      figure:{
        label:'Storage figures',kind:'bars',names:['BGE-M3','BM25 dense','ColPali'],
        frames:[[8.6,0,0],[8.6,3,0],[8.6,3,257.5]],
        "captions": [
          "BGE-M3 uses 8.60 KB per page.",
          "Dense BM25 uses 3.00 KB per page.",
          "ColPali float16 uses 257.5 KB per page."
        ],
        note:"The per-page costs are reported. Million-page totals are simple projections."
      }
    },
    {
      heading:'Time indexing separately from searching',page:19,ref:'Appendix B.4 · Table 5',
      text:"For the Unstructured setup the reported per-page stages include 0.81 s for layout, 2.67 s for OCR, 3.71 s for captioning, and 0.03 s for encoding. Those sum to 7.22 s. SigLIP and ColPali encode the rendered page without those preprocessing stages in the reported comparison.\n\nIndexing happens before search. A faster index build says little on its own about response time for a query over a much larger archive.",
      figure:{
        label:'Index pipeline timing',kind:'bars',names:['Layout','OCR','Captioning','Encoding'],
        frames:[[.81,2.67,3.71,.03],[0,0,0,.12],[0,0,0,.39]],
        "captions": [
          "Unstructured takes 7.22 s per page in total.",
          "SigLIP encodes a page in 0.12 s.",
          "ColPali encodes a page in 0.39 s."
        ],
        note:"Table 5 times indexing stages under its given hardware and batch settings."
      }
    },
    {
      heading:'See how ranking position affects the metric',page:4,ref:'§3.1 · ViDoRe benchmark',
      text:"With one relevant page, the ideal rank is 1. Within the top five, divide one by log₂(rank + 1), so second gives about 0.631, third 0.500, and fifth 0.387. When the page is sixth, the cutoff gives it zero.\n\nA rank metric can fall while retrieval still returns the right page somewhere in the list. Multiple graded relevant pages require the full normalized gain calculation.",
      figure:{
        label:'Relevant page rank',kind:'trace',names:['1','2','3','4','5','6'],
        frames:[[1,.631,null,null,null,null],[1,.631,.5,.431,.387,null],[1,.631,.5,.431,.387,0]],
        "captions": [
          "Rank one gives 1. Rank two gives about 0.631.",
          "Ranks three through five receive smaller positive values.",
          "Rank six is beyond the cutoff and receives zero."
        ],
        note:"The plot is the one-relevant-page special case of nDCG@5."
      }
    },
    {
      heading:'Use a heatmap to inspect a plausible false match',page:9,ref:'§5.3 · Figure 3',
      text:"A visual match can be inspectable and still misleading. In the ‘hourly output’ example, hourly selects the axis at 0.90 while output selects a footnote at 0.80. Raise the footnote similarity to 0.95 and the invented page score rises from 1.70 to 1.85 despite the clue still referring to the wrong quantity.\n\nUse the heatmap to locate the apparent evidence, then read the actual chart and its units to check the proposed answer.",
      figure:{
        label:'Patch score view',kind:'grid',rows:['Hourly','Output'],names:['Axis','Plot','Footnote'],
        frames:[[[.9,.3,.2],[null,null,null]],[[.9,.3,.2],[.1,.5,.8]],[[.9,.3,.2],[.1,.5,.95]]],
        "captions": [
          "Hourly favors the time axis.",
          "Output favors an unrelated footnote.",
          "A closer match to that footnote raises the ranking score."
        ],
        note:"The patch similarities are invented. Figure 3 illustrates MaxSim activation maps."
      }
    }
  ]
};
