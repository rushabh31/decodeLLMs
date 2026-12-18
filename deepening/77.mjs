export default {
  reading:{
    title:'ColPali: Efficient Document Retrieval with Vision Language Models',
    url:'https://huggingface.co/blog/manu/colpali',
    lesson:'Compare the indexing pipeline with the visual patch matching examples. The page heatmaps show where a term can match, and the worked loss here explains how the match scores change during training.'
  },
  sections:[
    {
      heading:'Find the competing page that drives a training update',page:6,ref:'§4.1 · Equation 2',
      text:"For each training query, ColPali compares the correct page’s score with the strongest other page in the same batch. In this invented batch the correct budget page scores 2.0. One competing page stays at 0.7. Raise the other competitor from 0 to 4 and watch when it becomes the maximum. The loss reacts to the hardest current competitor.\nTrack which competing score sets the negative term. Below 0.7, the first competitor determines the loss. Once the second overtakes it, another small increase makes the correct page harder to distinguish in this example and therefore raises the learning signal.",
      figure:{
        label:'Competitor score × 10',min:0,max:40,step:5,value:20,h:258,
        alt:'The bar for one competing page changes length, and a dot marks whichever nonmatching page has the higher score.',
        note:'Scores are invented dot-product sums. Hard negatives depend on which other pages appear in the same training batch.',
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
      after:'Below 0.7, the other competitor cannot change which negative score is used. Above that point it drives the loss, and outranking the correct page raises the penalty.'
    },
    {
      heading:'Add detail only after measuring index size',page:18,ref:'Appendix B.3 · Table 4',
      text:"A late-interaction index stores hundreds of vectors for each page, while some baselines store only a few text chunk vectors. Table 4 gives ColPali at 257.5 KB per page for float16 embeddings and BGE-M3 at 8.60 KB in the reported comparison. If an invented deployment indexed one million pages with the same per-page costs, the bare vector representation alone could require about 257.5 GB versus 8.6 GB using decimal units.\nPer-page vector storage scales with the number of pages before any extra indexing overhead. A large average difference per page becomes hard to ignore across a million pages. Compression can change the practical requirement and has to be assessed alongside ranking quality.",
      figure:{
        label:'Storage figures',kind:'bars',names:['BGE-M3','BM25 dense','ColPali'],
        frames:[[8.6,0,0],[8.6,3,0],[8.6,3,257.5]],
        captions:['BGE-M3’s reported embedding size is 8.6 KB per page in this setting.','The dense BM25 storage baseline is 3.0 KB per page.','ColPali float16 vectors occupy 257.5 KB per page for richer matching.'],
        note:'Additional metadata, indexing structures, and practical compression can change total deployed storage.'
      }
    },
    {
      heading:'Time indexing separately from searching',page:19,ref:'Appendix B.4 · Table 5',
      text:"A traditional rich retrieval pipeline may run layout detection, OCR, captioning, and encoding before documents can be searched. The reported per-page total is 7.22 seconds for the Unstructured pipeline in Table 5, compared with 0.39 seconds for ColPali. That gain concerns building the index under the reported hardware and settings. Per-query latency later depends on searching the stored vectors and increases with the volume of candidates.\nThe first bar set contains separate preprocessing costs. The other systems avoid those stages in the reported configuration. A faster time to build the index says nothing by itself about the later search time over a million stored page representations.",
      figure:{
        label:'Index pipeline timing',kind:'bars',names:['Layout','OCR','Captioning','Encoding'],
        frames:[[.81,2.67,3.71,.03],[0,0,0,.12],[0,0,0,.39]],
        captions:['Unstructured spends 7.22 seconds per page across its reported indexing stages.','SigLIP has no listed layout, OCR, or captioning stage and encodes a page in 0.12 seconds.','ColPali also skips those stages and encodes a page in 0.39 seconds.'],
        note:'The rows are measured seconds per page with specific hardware and batch sizes, not end-to-end question response times.'
      }
    },
    {
      heading:'See how ranking position affects the metric',page:4,ref:'§3.1 · ViDoRe benchmark',
      text:"The paper uses nDCG@5, a ranking measure that gives relevant pages more credit when they appear earlier. With one relevant page, normalized gain is 1 at rank one, about 0.631 at rank two, and about 0.387 at rank five. A relevant page at rank six earns zero in this cutoff. Finding a page and placing it before several distractions are both part of what the metric rewards.\nFor one correct page, rank one is the ideal result used for normalization. Moving that page downward reduces its contribution while the same relevant page remains present. Once it falls beyond the cutoff, it gives no credit.",
      figure:{
        label:'Relevant page rank',kind:'trace',names:['1','2','3','4','5','6'],
        frames:[[1,.631,null,null,null,null],[1,.631,.5,.431,.387,null],[1,.631,.5,.431,.387,0]],
        captions:['The ideal first position earns 1. Moving it to rank two reduces the gain.','Ranks three to five remain visible and receive progressively less credit.','A relevant page just outside the top five earns zero under the cutoff.'],
        note:'This is the special case of one equally graded relevant page. The full metric can combine multiple graded pages.'
      }
    },
    {
      heading:'Use a heatmap to inspect a plausible false match',page:9,ref:'§5.3 · Figure 3',
      text:"A MaxSim heatmap can show which page patch scored highest for each query term. In a toy “hourly output” search, hourly matches a chart axis, while output matches a note about legal requirements below it. Both matched regions may help the page rise in the ranking. Opening that page can still reveal that neither the plotted quantities nor their units answer the intended question.\nThe colors show local similarity. The search term beside the strongest patch can explain part of the page score, but terms matching different areas can still describe unrelated facts. Trace the chart legend or table structure to see whether the proposed answer follows.",
      figure:{
        label:'Patch score view',kind:'grid',rows:['Hourly','Output'],names:['Axis','Plot','Footnote'],
        frames:[[[.9,.3,.2],[null,null,null]],[[.9,.3,.2],[.1,.5,.8]],[[.9,.3,.2],[.1,.5,.95]]],
        captions:['The token hourly strongly prefers the matching time axis.','The other term prefers a footnote that happens to contain the word output.','An even stronger footnote match raises the page score without supplying a useful plotted answer.'],
        note:'Invented similarities illustrate the difference between a visual matching cue and an answer supported by the page.'
      }
    }
  ]
};
