export default {
  "reading": {
    "title": "FineWeb · Interactive data curation report",
    "url": "https://huggingfacefw-blogpost-fineweb-v1.static.hf.space/index.html",
    "lesson": "Look at the MinHash parameter figure and the different curves for global and local deduplication. The example below turns one amount of similarity into its match probability."
  },
  "sections": [
    {
      "heading": "Derive the chance that two pages share a bucket",
      "text": "For two documents with Jaccard similarity s over five-word windows, one ideal MinHash agrees with probability s. An 8-component bucket must match in every component, so its chance is s⁸. With 14 independent chances, the probability of at least one match is 1 − (1 − s⁸)¹⁴. At s = 0.75 it is about 0.77.",
      "page": 21,
      "ref": "Appendix E.1 · Deduplication parameters",
      "figure": {
        "label": "Similarity (%)",
        "alt": "The two probability bars show a single bucket and any of fourteen buckets matching.",
        "note": "The control varies set overlap with the paper’s 8-hash, 14-band setup under an independence model.",
        "min": 65,
        "max": 85,
        "step": 1,
        "value": 75,
        "h": 248,
        draw(v, PI) {
          const one=(v/100)**8, any=1-(1-one)**14
          const rows=[['One bucket',one],['Any of 14',any]]
          let svg=PI.text(320,34,'Chance of detecting a near-duplicate')
          rows.forEach(([name,p],i)=>{
            const y=88+72*i
            svg+=PI.text(24,y+7,name,22,'#202238',650,'start')
            svg+=PI.rect(172,y-18,360,37,'#efebf7',6)+PI.rect(172,y-18,360*p,37,i?'#9a81e5':'#c7eadf',6)
            svg+=PI.text(582,y+7,Math.round(p*100)+'%',22)
          })
          return svg+PI.text(320,224,`${v}% estimated window overlap`,23)
        },
        readout(v) {
          const one=(v/100)**8
          return `At ${v}% overlap, one bucket matches with ${(100*one).toFixed(1)}% probability and some bucket matches with ${(100*(1-(1-one)**14)).toFixed(1)}% probability.`
        }
      },
      "after": "A bucket collision proposes a near duplicate. A smooth probability curve means similar documents can be missed and less similar ones can still collide."
    },
    {
      "heading": "Check why a late snapshot can distort the early one",
      "text": "Two persistent articles and five ads are in a toy early archive. Suppose one ad is a duplicate within that crawl. If a global pass gives the newer archive the representative copies of both articles, the old archive is left with four unique ads and no articles. A within-snapshot pass leaves two articles and the same four ads.",
      "page": 5,
      "ref": "§3.4 · Figure 4, retained vs removed 2013-48 text",
      "figure": {
        "label": "Old crawl contents",
        "kind": "shares",
        "names": [
          "Articles",
          "Ads"
        ],
        "frames": [
          [
            2,
            5
          ],
          [
            0,
            4
          ],
          [
            2,
            4
          ]
        ],
        "captions": [
          "The older archive starts with two articles and five ads.",
          "Global deduplication leaves four ads and assigns both articles to the newer crawl.",
          "Within-snapshot deduplication retains both articles and four ads."
        ],
        "note": "Invented contents; the real comparison is the removed versus surviving slices of crawl 2013-48."
      },
      "after": "This explains how corpus selection can be worse even when all the removed articles still have copies somewhere outside the sampled archive. Figure 4 finds a stronger training signal in the removed older pages for the tested reconstruction."
    },
    {
      "heading": "Combine filters without double counting",
      "text": "Text lists with low punctuation, duplicated lines and short lines can describe the same page. The filters remove 10.14%, 12.47% and 3.73% of tokens in the standalone comparisons. Their sum is 26.34%, but applying all three removes roughly 22%. Count the tokens of overlapping rejected documents once.",
      "page": 7,
      "ref": "§3.6 · Figure 8 and filtering thresholds",
      "figure": {
        "label": "Removal accounted",
        "kind": "bars",
        "names": [
          "Punctuation",
          "Dup lines",
          "Short lines",
          "Total"
        ],
        "frames": [
          [
            10.14,
            12.47,
            3.73,
            0
          ],
          [
            10.14,
            12.47,
            3.73,
            26.34
          ],
          [
            10.14,
            12.47,
            3.73,
            22
          ]
        ],
        "captions": [
          "Observe each filter’s standalone token removal.",
          "The naive sum assumes disjoint sets.",
          "The combined removal counts shared rejected text once."
        ],
        "note": "Published token fractions and their naive arithmetic sum."
      },
      "after": "The joint removal measures which text leaves the final corpus. In the reported 28B-token ablation the aggregate score rose about one percent after the custom filters."
    },
    {
      "heading": "Separate the labeler score from the held-out check",
      "text": "Suppose the student selects 80 teacher-approved pages and 20 other pages while missing 20 the teacher approves. Precision is 80 ÷ 100 and recall is also 80 ÷ 100, giving F1 of 0.80. If only five of the extras remain, precision rises to 80 ÷ 85 and recall stays 0.80. The paper reports 82% validation F1 against its teacher at threshold three.",
      "page": 8,
      "ref": "§4 · FineWeb-Edu classifier training",
      "figure": {
        "label": "Validation counts",
        "kind": "bars",
        "names": [
          "True select",
          "Extra select",
          "Missed"
        ],
        "frames": [
          [
            100,
            20,
            0
          ],
          [
            80,
            20,
            20
          ],
          [
            80,
            5,
            20
          ]
        ],
        "captions": [
          "The first student gets all 100 positives and includes 20 extras.",
          "Missing 20 teacher positives reduces recall to 80%.",
          "Dropping 15 mistaken selections raises precision with recall unchanged."
        ],
        "note": "Invented document counts for the education classifier."
      },
      "after": "Agreement with the teacher and good downstream model behavior are evaluated separately. Neither directly validates the factual accuracy of individual selected pages."
    },
    {
      "heading": "Look for a task that needs the text you removed",
      "text": "A polished manual may match one model’s learned vocabulary better than an informal repair forum. In the toy chart, the educational model gives lower perplexity on textbook-like text, and the full model gives lower perplexity on the forum. Paloma likewise compares language-model fit by domain rather than grading answers to written questions.",
      "page": 10,
      "ref": "§4 · Figure 12, Paloma domain fit",
      "figure": {
        "label": "Toy domain fit",
        "kind": "bars",
        "names": [
          "FineWeb",
          "FineWeb-Edu"
        ],
        "frames": [
          [
            15,
            12
          ],
          [
            10,
            15
          ],
          [
            13,
            13
          ]
        ],
        "captions": [
          "The educational model fits the toy textbook text better.",
          "The broader mixture better fits the toy forum.",
          "The third domain ties at the chosen values."
        ],
        "note": "The plotted domain values are invented. Figure 12 reports Paloma comparisons."
      },
      "after": "The actual Paloma analysis skips decontamination. Domain perplexity is affected by what text was available in training as well as the distribution of text used at test time."
    }
  ]
}
