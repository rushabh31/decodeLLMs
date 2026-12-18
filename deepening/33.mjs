export default {
  "reading": {
    "title": "Finally, a Replacement for BERT · ModernBERT",
    "url": "https://huggingface.co/blog/modernbert",
    "lesson": "Inspect the alternating-attention and sequence-packing diagrams to see how tokens receive contextual representations. Our MaxSim exercise starts with those representations and shows how their individual matches rank whole documents."
  },
  "sections": [
    {
      "heading": "Build a search score from the best match for each query token",
      "text": "Suppose the query is “stuck valve” and two short manuals provide token representations. A ColBERT-style retriever compares each query token against every document token, selects the maximum similarity in that row and then adds the selected maxima. In manual A, “stuck” matches “jammed” at 0.90 and “valve” matches “pipe” at 0.35. In manual B, the best scores are 0.55 and 0.85. Predict which manual wins before adding.\n\nThe higher match for “stuck” in manual A cannot settle the ranking by itself. The query also asks about a valve. Manual B’s much stronger match for the valve makes its two-term sum come out ahead.",
      "page": 5,
      "ref": "§3.1.2 · Multi-vector retrieval and MaxSim",
      "figure": {
        "label": "Which match to score",
        "alt": "Two manuals’ per-token matches are highlighted one query row at a time, then the totals are compared.",
        "note": "Invented similarity scores. The method’s sum weights these two query tokens equally.",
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
      "after": "A single-vector retriever instead compares one summary for each query and document. ModernBERT’s encoder supplies token features to either setting, while the downstream ranking rule determines how those features are used."
    },
    {
      "heading": "Keep three documents separate after removing padding",
      "text": "A batch with three manuals of lengths two, three and four would have twelve slots if padded to the longest. An unpadded batch packs nine real tokens and retains boundaries at offsets 0, 2, 5 and 9. Variable-length attention uses those offsets so the last token of the first manual cannot read the first token of the next, despite sharing a contiguous buffer.\n\nAn offset records how many real pieces come before a boundary. The second manual starts at offset two and ends just before offset five. Those three places are the only keys its queries are allowed in this packed example.",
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
          "A rectangular batch processes four slots per document if padding is kept.",
          "Packing removes three blanks while preserving each document’s span.",
          "When processing the first document, the offsets restrict its attention to its own two positions."
        ],
        "note": "Invented lengths. The third frame highlights one mask region, rather than deleting the other documents."
      },
      "after": "Padding removal happens before the embedding layer and can optionally be reversed when returning outputs. This saves token work through the stack rather than repeatedly packing and unpacking only around attention."
    },
    {
      "heading": "Count pretraining time spent on long sequences",
      "text": "The report says ModernBERT trains on 1.7 trillion tokens with a 1,024-token sequence length before extending its context. The next 250 billion tokens use 8,192-token sequences at a lower learning rate. A final 50 billion tokens use a decay schedule and a higher-quality mixture. This is sustained training at the long length, following much more earlier training at shorter length.\n\nThe learning rate controls the size of an update to the current weights. Lowering that rate during context extension lets new longer examples adjust the encoder without having to train a new one from scratch.",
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
          "First train on 1.7 trillion tokens at length 1,024.",
          "Increase the global RoPE distance scale and train on 250 billion long-context tokens.",
          "Finish with 50 billion more tokens under the decay schedule."
        ],
        "note": "Reported token counts in billions. This is a training allocation rather than a context ability score."
      },
      "after": "Context extension changes the usable positional scale in global layers. It is paired with actual long examples, which lets those layers practice using distant clues."
    },
    {
      "heading": "Compare retrieval scores without changing the question",
      "text": "On the Multilingual Long-Document Retrieval benchmark, or MLDR, ModernBERT-base scores 27.4 with single-vector retrieval after short-context training, 44.0 after tuning on the long retrieval task, and 80.2 in the separate multi-vector setup. GTE-en-MLM-base scores 34.3, 44.4 and 69.3 in the same three rows. Interpret each frame as an experiment with the same retrieval representation for both models rather than treating changes between tasks as a single tuning gain.\n\nNDCG@10 gives more credit when relevant documents appear near the top of the first ten results. The table can therefore favor a system that retrieves a similar set but places the truly relevant manuals higher on the list.",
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
          "In single-vector out-of-domain retrieval, GTE leads on this benchmark.",
          "Long-context retrieval tuning narrows the single-vector performance gap.",
          "Using multi-vector retrieval changes the ordering, with ModernBERT leading."
        ],
        "note": "English MLDR NDCG@10 for the base models. The test ranks how well relevant documents are placed in the top ten."
      },
      "after": "The multi-vector setup costs more index storage and matching work. This is an evaluation of representation and ranking together, so its improvement does not follow solely from the encoder’s context length."
    },
    {
      "heading": "Explain why a variable-length batch is a different benchmark",
      "text": "Table 2 measures fixed and variable input lengths on one RTX 4090. In the short fixed-length condition, original BERT-base reaches 180.4 thousand tokens per second against ModernBERT-base’s 148.1. In the short variable-length set, BERT gives 90.2 vs ModernBERT’s 147.3. Removing padding helps the latter retain much of its throughput when the batch includes many shorter documents.\n\nThe short variable-length benchmark is where unused rows can consume a larger fraction of the input work. The difference does not tell us exactly how much unpadding alone contributes because the models also have different layouts and kernels.",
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
          "On fixed 512-token input, original BERT is faster in this test.",
          "On variable short input, ModernBERT processes more real tokens per second.",
          "In the large-model short variable-length runs, ModernBERT retains the same direction of advantage."
        ],
        "note": "Reported thousands of tokens per second. The first two frames use base models and the last uses large models, all on short inputs."
      },
      "after": "The supported maximum batch size differs across models. Published throughput combines the attention pattern, low-level kernels and the size of the batch that fits."
    }
  ]
};
