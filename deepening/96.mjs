export default {
  "reading": {
    "title": "FineWeb · Interactive data curation report",
    "url": "https://huggingfacefw-blogpost-fineweb-v1.static.hf.space/index.html",
    "lesson": "Look at the MinHash parameter figure and the different curves for global and local deduplication. The example below turns one amount of similarity into its match probability."
  },
  "sections": [
    {
      "heading": "Derive the chance that two pages share a bucket",
      "text": "A hash summarizes a set of five-word windows. For documents with Jaccard similarity s, their MinHash matches with probability s in the idealized calculation. FineWeb checks buckets of eight hashes. One bucket matches with probability s⁸, and any of 14 buckets matches with probability 1 − (1 − s⁸)¹⁴. Change document overlap to see why there is no sharp cutoff.\nJaccard similarity divides the number of common windows by the number of distinct windows in the union of both documents. A single bucket requires all eight hash values to match. Comparing fourteen buckets gives fourteen chances at a match, which is why overall detection rises faster than the single-bucket bar.",
      "page": 21,
      "ref": "Appendix E.1 · Deduplication parameters",
      "figure": {
        "label": "Similarity (%)",
        "alt": "The two probability bars show a single bucket and any of fourteen buckets matching.",
        "note": "The calculation assumes the hash matches behave independently.",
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
      "after": "At 75% similarity the authors give about 77% probability of identifying a duplicate. Individual examples around the threshold can be missed or retained. A match in one bucket only is enough to enter the duplicate-candidate pool. The other buckets can differ in several places and still allow this match."
    },
    {
      "heading": "Check why a late snapshot can distort the early one",
      "text": "For a toy example imagine two recurring repair articles and five transient ads in one old crawl. The articles also appear in a newer crawl. If a global pass keeps newer copies, the remaining old crawl can contain all five ads and none of its articles. A within-crawl pass can remove a repeat while preserving the recurring articles for that snapshot.\nThe old snapshot can lose a useful article because a newer duplicate represents it elsewhere. If you train on just the retained older portion, the balance between persistent guides and transient pages has now shifted. Retention counts alone can miss that compositional effect.",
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
            5
          ],
          [
            2,
            4
          ]
        ],
        "captions": [
          "The toy old crawl starts with two recurring articles and five ads.",
          "Global deduplication transfers representation of both articles to the newer crawl.",
          "A local pass removes a duplicate ad but keeps both unique articles."
        ],
        "note": "The counts are invented to explain the paper’s measured shift in the older snapshot."
      },
      "after": "In the real Figure 4 experiment the old snapshot’s removed slice gives a better training signal than its retained slice. A newer duplicate can displace a useful page from an older snapshot."
    },
    {
      "heading": "Combine filters without double counting",
      "text": "A page can have few punctuated lines and many duplicated lines at once. The paper’s custom filters individually remove 10.14%, 12.47%, and 3.73% of tokens in the cited ablations, while the three applied together remove about 22% rather than their naive sum of 26.34%. Considering overlap explains why token removal does not add up.\nA page rejected for two reasons contributes its tokens only once to the final removed pool. Adding three individual percentages assumes the rejected sets are disjoint. The joint filtering number answers which share is actually absent after all the chosen rules are applied.",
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
          "Separate ablations report token removals for each filter.",
          "Adding the three shares would assume the eliminated documents never overlap.",
          "Combined application reports about 22% removed from the crawl."
        ],
        "note": "The total in the middle is arithmetic, while the last is the paper’s approximate measurement."
      },
      "after": "A jointly removed share is what matters for the final corpus. The reported aggregate benchmark increase is about one percent for the 28B-token ablation."
    },
    {
      "heading": "Separate the labeler score from the held-out check",
      "text": "FineWeb-Edu reports 82% validation F1 at threshold 3 against synthetic labels from Llama-3-70B-Instruct. Imagine 80 selected documents match the labeler and 20 are extra selections, while another 20 positive documents are missed. Precision and recall would both be 80% in this toy example, so F1 would also be 80%.\nPrecision asks how many selected cases the teacher also regards as positive. Recall asks how many teacher-positive cases the student retains. F1 blends both, so rejecting nearly everything can avoid false positives and still score poorly for missed positives. The classifier’s validation result evaluates its imitation of those teacher labels.",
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
          "An invented first classifier gets all 100 positives plus 20 extra selections.",
          "Eighty retained positives and 20 misses make recall 80%.",
          "Reducing extra selections improves precision while recall remains 80%."
        ],
        "note": "All shown counts are invented. The paper’s reported F1 is 82%."
      },
      "after": "Agreement with the labeler is one validation target. Matched-budget model training asks a separate question about downstream usefulness."
    },
    {
      "heading": "Look for a task that needs the text you removed",
      "text": "A model trained on polished instructional pages might reproduce textbook definitions fluently but assign low probability to casual forum language. Another trained on the full web may do better on those forums. Paloma’s per-domain perplexity exposes this difference. A lower perplexity means the model assigns higher typical probability to the words in that domain under the scoring procedure.\nPerplexity measures the average surprise assigned to test text. A model trained on text more like a given forum can show lower perplexity there. It might still perform differently on standardized questions, which reward choosing correct answers rather than predicting the distribution of an entire domain.",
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
          "For an invented textbook-like domain, the educational model assigns higher typical token probability.",
          "For an invented forum domain the full web model has lower perplexity.",
          "A third domain can have no gap despite clear differences elsewhere."
        ],
        "note": "The chart gives illustrative perplexities. The paper’s Figure 12 reports real per-domain estimates."
      },
      "after": "The observed fit is a diagnostic of the distribution learned. The Paloma comparison intentionally skips decontamination and should be interpreted with that choice in mind."
    }
  ]
}
