export default {
  "reading": {
    "title": "Fine-tuning a masked language model · Hugging Face LLM Course (method-level)",
    "url": "https://huggingface.co/learn/llm-course/chapter7/3",
    "lesson": "Compare the before-and-after token-prediction lists and the ULMFiT pretrain/transfer diagram. Our worked example opens up the collator and shows how a selected target can be masked, replaced or left visible."
  },
  "sections": [
    {
      "heading": "Masking starts with selecting prediction targets",
      "text": "A model sees the ferry notice “the ferry leaves from the north pier.” Assume the sampler has selected “north” for prediction. Now keep the correct target fixed and switch how it appears in the input. In the BERT recipe examined by RoBERTa, 80 percent of selected positions get the mask symbol, 10 percent get a randomly sampled vocabulary token and 10 percent stay unchanged.",
      "page": 2,
      "ref": "§2 · Masked Language Model",
      "after": "All three versions contribute a prediction loss on the original “north”. Across the full corpus about 15 percent of positions are selected at all, so the 80 percent figure applies only to that subset.\n\nAt the unchanged setting the original word is visible, yet it still receives a loss because the sampler chose that position. This is why looking for the printed mask symbols cannot tell you every position on which the original method trains. Position selection and input replacement are two decisions.",
      "figure": {
        "label": "Visible northern clue",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 219,
        "alt": "A single selected chip alternates between mask, replacement and original while a separate label displays the fixed target.",
        "note": "The random replacement “east” is illustrative. All unselected positions in this example are excluded from this step’s masked-token loss.",
        draw(v,g){
          const {text,tag,line,flow}=g
          const names=['the','ferry','leaves','from','[mask]','pier']
          names[4]=['[mask]','east','north'][v-1]
          return text(320,29,'Input around the selected position',23)
            +names.map((word,i)=>tag(67+i*101,71,word,i===4?'#e6ddff':'#f2f0f7',i===4?'#6746ce':'#555571',94,44,21)).join('')
            +flow(471,98,382,141,'#6746ce',3)
            +tag(320,166,'Loss target   north','#c8f2e6','#00796e',235,47,23)
            +line(427,93,515,93,'#6746ce',v===1?3:v===2?5:7)
            +text(320,207,['Mask symbol','Random replacement','Original token shown'][v-1],21)
        },
        readout(v){
          return ['The model sees the mask symbol and must predict north.','The input shows east but the loss still asks for north.','The original word north is left visible but remains among the positions scored.'][v-1]
        }
      }
    },
    {
      "heading": "Count changes in the direction each task cares about",
      "text": "RoBERTa’s reimplementation compares dynamic and static masking under controlled conditions. The median SQuAD 2.0 F1 increases from 78.3 to 78.7 with dynamic masks. Matched MultiNLI accuracy drops from 84.3 to 84.0, and SST-2 rises from 92.5 to 92.9. A tenth of a point here is a reported difference between medians, without enough context to treat it as a decisive win.",
      "page": 4,
      "ref": "§4.1 · Table 1",
      "after": "The authors choose dynamic masks for their practicality and comparable results. One overall winner would conceal the variation across tasks.\n\nLook at the matched MultiNLI frame after SQuAD. The bars reverse their order even though the training intervention is identical. It is better to describe dynamic masking as comparable on these tests than to use the highest difference alone as evidence that it always improves accuracy.",
      "figure": {
        "label": "Dynamic versus static masks",
        "kind": "bars",
        "names": [
          "Static",
          "Dynamic"
        ],
        "frames": [
          [
            78.3,
            78.7
          ],
          [
            84.3,
            84.0
          ],
          [
            92.5,
            92.9
          ]
        ],
        "captions": [
          "SQuAD 2.0 F1 increases by four tenths of a point.",
          "Matched MNLI accuracy drops by three tenths.",
          "SST-2 accuracy increases by four tenths."
        ],
        "note": "The study reports medians over five random seeds and uses distinct metrics across the three tasks."
      }
    },
    {
      "heading": "Pack a batch without telling it which sentence follows",
      "text": "The original method sometimes joins document segments from different documents to make negative next-sentence examples. RoBERTa compares that to using full contiguous sentences per input and dropping the auxiliary classifier. In a toy notice, preserve the order of “ferry leaves” and “pier opens” as inside one document. When the first notice ends, a full-sentences pack can continue with a new document marked off explicitly.",
      "page": 5,
      "ref": "§4.2 · Table 2",
      "after": "The choice of which examples fit in the input can change what context the mask sees. Isolating an objective change takes a comparison that holds input formatting steady.\n\nMark the winter notice as a new document, even if it begins with the same word as the ferry notice. A source boundary distinguishes “another sentence nearby” from “another sentence in this notice.” That is the reason the two packing rules can give a masked position different kinds of context.",
      "figure": {
        "label": "Packing two notices",
        "kind": "tokens",
        "names": [
          "ferry",
          "leaves",
          "pier",
          "opens",
          "new doc",
          "winter"
        ],
        "frames": [
          [
            1,
            1,
            0,
            0,
            0,
            0
          ],
          [
            1,
            1,
            2,
            2,
            0,
            0
          ],
          [
            1,
            1,
            2,
            2,
            4,
            3
          ]
        ],
        "captions": [
          "Start with the first sentence of a notice.",
          "Keep a full second sentence in the same example.",
          "A document boundary separates the next notice when packing continues."
        ],
        "note": "The colored boxes illustrate text boundaries. Actual packs can contain many more pieces."
      }
    },
    {
      "heading": "Match processed sequences instead of updates",
      "text": "A million steps at 256 sequences process about 256 million sequences. The paper compares that with 125,000 steps at roughly two thousand sequences and 31,000 at roughly eight thousand, so all three budgets are in the same neighborhood. Learning rates are tuned for each batch size. The table therefore reports a combination of grouping and optimizer choices under a roughly fixed processing budget.",
      "page": 6,
      "ref": "§4.3 · Table 3",
      "after": "The middle setting gives the lowest held-out perplexity in this table. The largest batch is a practical choice for later experiments without dominating every small-scale result.\n\nThe largest batch makes many fewer adjustments for the same rough number of sequences. It also uses a different learning rate. This makes the reported comparison a choice among working schedules. It does not show what would happen if the batch changed and each other optimizer setting were frozen.",
      "figure": {
        "label": "Matched-budget batch study",
        "kind": "bars",
        "names": [
          "Batch 256",
          "Batch 2K",
          "Batch 8K"
        ],
        "frames": [
          [
            3.99,
            3.68,
            3.77
          ],
          [
            84.7,
            85.2,
            84.6
          ],
          [
            92.7,
            92.9,
            92.8
          ]
        ],
        "captions": [
          "Held-out perplexity. Lower is better and the middle batch wins here.",
          "Matched MultiNLI accuracy. The middle batch is half a point above 256.",
          "SST-2 has less spread across the three configurations."
        ],
        "note": "The data come from Table 3. The first frame’s unit differs from the next two."
      }
    },
    {
      "heading": "Follow unusual characters through byte fallback",
      "text": "Imagine a ferry stop named “Café”. In UTF-8, the final accented letter uses two bytes. A byte-level tokenizer can represent each byte even if its vocabulary contains no whole “Café” piece. When training observes frequent byte sequences, it merges some into reusable subwords. At decoding, concatenating the original bytes before converting to text can recover the accent.",
      "page": 6,
      "ref": "§4.4 · Text encoding",
      "after": "The exact splits depend on the learned vocabulary. The sketch shows the raw bytes and an illustrative merge rather than claiming RoBERTa uses these exact pieces.\n\nA frequent byte pattern may become one vocabulary piece, while an unfamiliar pattern is represented by several pieces. You can verify the fallback by joining all five raw bytes in the diagram. The accent survives this round trip even if it has never been assigned a dedicated word-level token.",
      "figure": {
        "label": "How an accent survives",
        "kind": "tokens",
        "names": [
          "43",
          "61",
          "66",
          "C3",
          "A9"
        ],
        "frames": [
          [
            1,
            1,
            1,
            0,
            0
          ],
          [
            1,
            1,
            1,
            4,
            4
          ],
          [
            2,
            2,
            2,
            2,
            2
          ]
        ],
        "captions": [
          "C, a and f each have a one-byte encoding.",
          "The final accented letter has two UTF-8 bytes, C3 and A9.",
          "Recover the spelling by decoding the joined sequence of byte values."
        ],
        "note": "The five illustrative byte values are hexadecimal."
      }
    }
  ]
}
