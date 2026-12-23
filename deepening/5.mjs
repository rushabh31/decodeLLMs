export default {
  "reading": {
    "title": "Fine-tuning a masked language model · Hugging Face LLM Course (method-level)",
    "url": "https://huggingface.co/learn/llm-course/chapter7/3",
    "lesson": "Compare the before-and-after token-prediction lists and the ULMFiT pretrain/transfer diagram. Our worked example opens up the collator and shows how a selected target can be masked, replaced or left visible."
  },
  "sections": [
    {
      "heading": "Masking starts with selecting prediction targets",
      "text": "First select “north” as a target. Only then flip the input rule: show [MASK], substitute a random word such as “east,” or leave “north” visible. In the BERT procedure being replicated, the three cases occur at 80%, 10% and 10% of selected positions. About 15% of positions are selected in the first place.",
      "page": 2,
      "ref": "§2 · Masked Language Model",
      "after": "All three appearances are graded against “north.” When it stays visible the example can look ordinary even at the very position supplying the training target. That is why counting mask symbols undercounts the selected positions.",
      "figure": {
        "label": "Visible northern clue",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 219,
        "alt": "A single selected chip alternates between mask, replacement and original while a separate label displays the fixed target.",
        "note": "The replacement “east” is invented. The loss on neighboring, unselected positions is absent in this exercise.",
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
      "text": "Open Table 1 and follow each dataset independently. Dynamic masking raises SQuAD 2.0 F1 from 78.3 to 78.7. It lowers matched MultiNLI accuracy from 84.3 to 84.0 and raises SST-2 accuracy from 92.5 to 92.9. Each comparison is between medians over the reported runs.",
      "page": 4,
      "ref": "§4.1 · Table 1",
      "after": "The sign switches when you advance to MultiNLI. With small changes in both directions, the study treats the schemes as comparable and uses dynamic masking for convenience. A new task might react differently, so these three medians are more informative than a best-looking single bar.",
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
          "SQuAD 2.0 F1 is 0.4 points higher with dynamic masking.",
          "Matched MultiNLI accuracy is 0.3 points lower.",
          "SST-2 accuracy is 0.4 points higher."
        ],
        "note": "The reported values are medians over five seeds. Accuracy and answer-overlap F1 are distinct metrics."
      }
    },
    {
      "heading": "Pack a batch without telling it which sentence follows",
      "text": "Start with “ferry leaves” and preserve “pier opens” after it because they belong to the same toy notice. If a pack still has spare positions at the end of that document, the full-sentences format can append the start of a winter notice after a boundary marker. Document-only packing would stop there.",
      "page": 5,
      "ref": "§4.2 · Table 2",
      "after": "A boundary makes the two sources identifiable. The surrounding tokens can still matter to the model’s prediction. To measure the isolated effect of removing the next-sentence classifier, compare two runs using the same packing rule and change the objective between them.",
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
            2
          ]
        ],
        "captions": [
          "Begin with the ferry notice’s first sentence.",
          "Preserve its second sentence in the same input.",
          "Mark the boundary before appending the winter notice."
        ],
        "note": "Each colored pair stands for a longer sentence. The boundary separates documents within a toy pack."
      }
    },
    {
      "heading": "Match processed sequences instead of updates",
      "text": "Estimate the number of processed sequences by multiplying batch size and steps. The 256 configuration processes 256 million in one million steps. Roughly 2,000 times 125,000 and 8,000 times 31,000 yield about 250 million and 248 million. Since the learning rates are adjusted independently, the table compares complete schedules with similar amounts of processing.",
      "page": 6,
      "ref": "§4.3 · Table 3",
      "after": "The middle batch produces the lowest held-out perplexity, 3.68, and the best matched MultiNLI value of these three. The paper selects the largest batch for later experiments. That choice makes sense as a practical schedule decision even though the intermediate batch earns some of the higher numbers here.",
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
          "Perplexity is lowest for 2K at 3.68.",
          "The 2K matched MultiNLI score, 85.2, is 0.5 points above 256.",
          "SST-2 differs by at most 0.2 points across these runs."
        ],
        "note": "Table 3 reports held-out perplexity in the first frame and development accuracy in the next two."
      }
    },
    {
      "heading": "Follow unusual characters through byte fallback",
      "text": "In UTF-8, “Café” begins with the single-byte values 43, 61 and 66 in hexadecimal. The accent belongs to the last character, which is encoded as the pair C3 A9. A byte vocabulary can represent each member of that pair. Depending on what merges it learned, one subword could also cover several of those bytes.",
      "page": 6,
      "ref": "§4.4 · Text encoding",
      "after": "Read the fifth number together with the fourth. Decoding the five joined bytes recovers the accented spelling. A learned vocabulary determines how many tokens are used to carry the bytes into the model. The drawing shows the byte sequence before that choice.",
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
          "C, a and f each take one byte.",
          "Two more bytes, C3 and A9, represent é.",
          "Join and decode all five bytes to recover the stop name."
        ],
        "note": "The five values are UTF-8 bytes written in hexadecimal. They illustrate the underlying encoding rather than a learned split."
      }
    }
  ]
}
