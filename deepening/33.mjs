export default {
  "reading": {
    "title": "Finally, a Replacement for BERT · ModernBERT",
    "url": "https://huggingface.co/blog/modernbert",
    "lesson": "Inspect the alternating-attention and sequence-packing diagrams to see how tokens receive contextual representations. Our MaxSim exercise starts with those representations and shows how their individual matches rank whole documents."
  },
  "sections": [
    {
      "heading": "Build a search score from the best match for each query token",
      "text": "For “stuck valve,” the best matches in toy manual A are 0.90 for “stuck” and 0.35 for “valve.” Their sum is 1.25. Manual B gets 0.55 and 0.85, giving 1.40.",
      "page": 5,
      "ref": "§3.1.2 · Multi-vector retrieval and MaxSim",
      "figure": {
        "label": "Which match to score",
        "alt": "Two manuals’ per-token matches are highlighted one query row at a time, then the totals are compared.",
        "note": "The two query terms and similarity values are invented.",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 277,
        draw(v,{text,rect,tag}){
          const names=['Stuck','Valve'];
          let art=text(320,28,['Best match for “stuck”','Best match for “valve”','Add both selected scores'][v-1],24);
          for(const [i,[title,values,ink]] of [['Manual A',[.9,.35],'#235cb4'],['Manual B',[.55,.85],'#00796e']].entries()){
            const x=30+321*i;
            art+=tag(x+130,66,title,'#ece5f9',ink,238,39,22);
            for(let j=0;j<2;j++){
              const y=109+49*j,on=v===3||v===j+1;
              art+=text(x,y+17,names[j],21,ink,650,'start')+rect(x+70,y,131,19,'#f1edf7',4)+rect(x+70,y,131*values[j],19,on?ink:'#c4bad6',4)+text(x+230,y+17,values[j].toFixed(2),22);
            }
            if(v===3)art+=text(x+136,231,'Total '+(values[0]+values[1]).toFixed(2),24,ink);
          }
          return art+text(320,267,v===3?'Manual B ranks first':'Inspect each query token separately',22);
        },
        readout(v){return ['Manual A has the stronger stuck match, 0.90 versus 0.55.','Manual B has the stronger valve match, 0.85 versus 0.35.','The sums are 1.25 and 1.40. Manual B is the stronger match overall.'][v-1];}
      },
      "after": "A has the strongest individual match to the symptom. B wins because its pair of best matches also covers the part. ColBERT-style retrieval sums one maximum per query token."
    },
    {
      "heading": "Keep three documents separate after removing padding",
      "text": "Three manuals have two, three and four tokens. A padded batch uses 12 slots. Pack their nine real tokens at offsets starting 0, 2 and 5 with a closing offset of 9. A query at index 3 reads keys at offsets 2 through 4 of the same manual.",
      "page": 3,
      "ref": "§2.1.2 · Unpadding and variable-length attention",
      "figure": {
        "label": "Pack the document lengths",
        "kind": "tiles",
        "names": [
          "Manual A",
          "Manual B",
          "Manual C"
        ],
        "frames": [
          [
            4,
            4,
            4
          ],
          [
            2,
            3,
            4
          ],
          [
            2,
            0,
            0
          ]
        ],
        "captions": [
          "Each document gets four slots in the padded batch.",
          "Pack only the nine real tokens.",
          "Queries from the first manual read its two slots only."
        ],
        "note": "The boxes count slots before and after packing and illustrate that one document’s queries stay local to its range."
      },
      "after": "Offsets allow neighbors in the buffer to remain unrelated for attention. The final frame highlights only the first document’s eligible region."
    },
    {
      "heading": "Count pretraining time spent on long sequences",
      "text": "Begin at 1,024-token inputs for 1.7T training tokens. The context extension uses 250B tokens at length 8,192 and a lower learning rate. A final 50B phase uses decay and a higher-quality mix.",
      "page": 4,
      "ref": "§2.2.3 · Context Length Extension",
      "figure": {
        "label": "Follow the token budget",
        "kind": "shares",
        "names": [
          "Short",
          "Long steady",
          "Long decay"
        ],
        "frames": [
          [
            1700,
            0,
            0
          ],
          [
            1700,
            250,
            0
          ],
          [
            1700,
            250,
            50
          ]
        ],
        "captions": [
          "The shorter-context phase uses 1,700B tokens.",
          "The extension phase adds 250B.",
          "The final decay phase adds 50B."
        ],
        "note": "Bars count billions of pretraining tokens in each reported phase."
      },
      "after": "Long inputs arrived late but still account for a substantial training stage. The different rates and sources make the parts of the recipe distinguishable as well as their sequence lengths."
    },
    {
      "heading": "Compare retrieval scores without changing the question",
      "text": "MLDR reports ModernBERT-base and GTE-en-MLM-base at 27.4 and 34.3 under the short-trained single-vector condition. The long-tuned single-vector condition gives 44.0 and 44.4. Under multi-vector retrieval, the two get 80.2 and 69.3.",
      "page": 6,
      "ref": "§3.1.3 · Table 1",
      "figure": {
        "label": "Choose retrieval setup",
        "kind": "bars",
        "names": [
          "ModernBERT",
          "GTE-en-MLM"
        ],
        "frames": [
          [
            27.4,
            34.3
          ],
          [
            44,
            44.4
          ],
          [
            80.2,
            69.3
          ]
        ],
        "captions": [
          "Short-trained single-vector retrieval gives 27.4 and 34.3.",
          "Long-tuned single-vector retrieval gives 44.0 and 44.4.",
          "The multi-vector comparison gives 80.2 and 69.3."
        ],
        "note": "Each frame keeps the ranking metric and the same retrieval setup for both models."
      },
      "after": "NDCG@10 rewards relevant manuals ranked near the top. The retrieval architecture changes between the single- and multi-vector conditions. Compare model choices within a row before discussing the effect of representation."
    },
    {
      "heading": "Explain why a variable-length batch is a different benchmark",
      "text": "Fixed short inputs give BERT-base 180.4 thousand tokens/s and ModernBERT-base 148.1. Variable short inputs give 90.2 and 147.3. Many shorter documents make rectangular padding comparatively expensive. A packed kernel saves work when the sequence lengths vary.",
      "page": 7,
      "ref": "§4.2 · Table 2",
      "figure": {
        "label": "Choose document lengths",
        "kind": "bars",
        "names": [
          "BERT",
          "ModernBERT"
        ],
        "frames": [
          [
            180.4,
            148.1
          ],
          [
            90.2,
            147.3
          ],
          [
            27.2,
            52.9
          ]
        ],
        "captions": [
          "BERT leads in the short fixed-length case.",
          "ModernBERT retains almost its fixed throughput on the short variable input.",
          "The short variable-input Large models give 27.2 for BERT and 52.9 for ModernBERT, in thousand tokens per second."
        ],
        "note": "Table 2 reports measured rates on an RTX 4090 with different input distributions."
      },
      "after": "The layouts and kernels differ in other ways, so the fixed-to-variable change does not isolate exactly how much unpadding alone contributes."
    }
  ]
};
