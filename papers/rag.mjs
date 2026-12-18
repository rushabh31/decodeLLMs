export default {
  id: 'rag',
  title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks',
  authors: 'Patrick Lewis et al.',
  source: 'https://arxiv.org/abs/2005.11401v4',
  year: 2020,
  intro: 'Which world has methane lakes, and what does it orbit? A model could guess from memory. What if it could first look up a few short passages about the question?',
  sections: [
    {
      heading: 'Let the model open a book',
      text: 'We want the answer “Titan orbits Saturn.” A **retriever** searches for passages related to the question. One passage mentions Titan’s methane lakes. Another describes Titan as a moon of Saturn. A **generator** reads the question with each passage in turn and scores possible answer text. The system combines those scores to decide what to write.\nThat is **retrieval-augmented generation**, or RAG. The paper used an index of short Wikipedia passages, a pretrained retriever called DPR, and a pretrained generator called BART. The index supplies text the trained model can consult while it is answering.\nSeparate finding a passage from writing the answer. A result can discuss Titan and still leave out Saturn. The generator uses the words in the supplied passage plus the question and what it has written so far.',
      figure: {
        alt: 'Follow the question into the search, then add the Saturn passage and use the evidence together to answer.',
        label:'From question to supported answer',min:1,max:3,step:1,value:1,
        h: 306,
        readout:v=>['The first passage names Titan and gives the lake clue.','The second passage gives the missing orbit clue.','Together the passages support Titan as the world and Saturn as what it orbits.'][v-1],
        note: 'This toy question follows the retriever and generator roles in Figure 1. The passages are short paraphrases for this guide.',
        draw: (v, g) => {
          const {text, rect, flow, path, tag} = g;
          let svg = text(320, 30, 'Which world has methane lakes?', 26, '#202238', 700)
            + text(320, 65, 'What does it orbit?', 26, '#202238', 700);
          svg += path('M320 77 v9 M320 86 H169 M320 86 H471', '#6746ce', 3);
          svg += flow(169, 87, 169, 109);
          if(v>=2)svg+=flow(471, 87, 471, 109);
          for (const [x, base, light, ink, title, l1, l2] of [[25, 169, '#c8f2e6', '#00796e', 'Passage A', 'Titan has', 'methane lakes.'], [327, 471, '#dceaff', '#285db5', 'Passage B', 'Titan is a moon', 'of Saturn.']]) {
            const visible=x===25||v>=2;
            svg += rect(x, 116, 288, 106, visible?light:'#f1edf7', 11);
            svg += text(base, 143, title, 21, visible?ink:'#686982', 700);
            svg += visible?text(base, 177, l1, 23, ink)+text(base, 205, l2, 23, ink):text(base,185,'Still searching',23,'#686982');
          }
          if(v===3)svg+=path('M169 224 v17 H471 v-17 M320 241 v18', '#6746ce', 3);
          return svg + tag(320, 280, ['Lake clue found','Both clues found','Titan has methane lakes and orbits Saturn.'][v-1], v===3?'#e6ddff':'#f1edf7', '#6746ce', 568, 45, 25);
        }
      }
    },
    {
      heading: 'Give each passage a relevance score',
      text: 'Before anyone asks a question, one encoder turns each passage into a vector, a list of numbers, and stores it for search. A separate encoder converts the new question into the same kind of list. To score a match, multiply matching entries and add them. With question [2, 1] and lakes passage [3, 2], the score is 2 × 3 + 1 × 2 = 8.\nThe **top k** is the shortlist of the k highest scores. Within it, **softmax** turns scores into weights by exponentiating and dividing by the sum. For toy scores of 8.0 and 7.6, the two weights are about 0.60 and 0.40. With k set to one, the second passage disappears before the generator reads it.\nRepeat the operation for each competing vector. Ranking by a dot product places passages in order. Softmax measures their share of retrieval weight after selection, so changing which passages are included can also change the other weights.',
      figure: {
        alt: 'Four toy results are ordered from highest to lowest score. Raising the retrieval limit includes additional passages.',
        label: 'Passages retrieved', min: 1, max: 4, step: 1, value: 2,
        h: 272,
        readout: v => ['Only the methane-lakes clue', 'Both useful clues', 'Both clues and one distraction', 'Both clues and two distractions'][v - 1],
        note: 'These illustrative scores set the order of the shortlist. With two passages, softmax gives weights of about 0.60 and 0.40.',
        draw: (v, g) => {
          const {text, rect, circle, path} = g;
          let svg = text(34, 32, 'Ranked passages', 25, '#202238', 700, 'start') + text(570, 32, 'Score', 23, '#686982');
          const rows = [['Titan’s methane lakes', '8.0'], ['Titan, a moon of Saturn', '7.6'], ['Saturn’s rings', '5.9'], ['Methane on Earth', '4.7']];
          for (const [i, [label, score]] of rows.entries()) {
            const y = 48 + 54 * i;
            const active = i < v;
            const ink = active ? '#00796e' : '#686982';
            svg += rect(24, y, 592, 45, active ? '#c8f2e6' : '#f0f0f4', 9);
            svg += circle(52, y + 22, 13, active ? ink : '#fff');
            svg += active ? path(`M46 ${y + 22} l4 4 8 -8`, '#fff', 3) : text(52, y + 28, '·', 21, ink);
            svg += text(82, y + 30, label, 24, ink, 650, 'start') + text(570, y + 30, score, 24, ink);
          }
          return svg;
        }
      }
    },
    {
      heading: 'Mix the scores for the next piece of text',
      text: 'Keep two passages. Give BART the question plus the lakes passage and ask for the probability of starting the answer with “Titan.” Imagine it gives 0.90. Repeat with the moon passage and imagine it gives 0.20. Multiply each by its retrieval weight, then add the products. That gives 0.60 × 0.90 + 0.40 × 0.20 = 0.62.\n**RAG-Token** repeats the mixture at every token, a word or word piece. Once the answer prefix is “Titan orbits,” suppose the same passages give “Saturn” probabilities of 0.20 and 0.90. Now the mixture is 0.48. The shortlist and weights stay fixed even as the generator’s predictions change with the growing answer.\nRead the two contribution lines before adding. On “Titan,” the lakes passage contributes .54 and the moon passage .08. On “Saturn,” the moon passage contributes .36 and the lakes passage .12. The original retrieval ranking has not reversed.',
      figure: {
        alt: 'Two passage-conditioned models supply next-word probabilities. The larger contribution changes from the lakes passage for Titan to the Saturn passage for Saturn.',
        label: 'Answer position', min: 1, max: 2, step: 1, value: 1,
        h: 242,
        readout: v => v === 1 ? '“Titan” has a mixed probability of 0.62' : '“Saturn” has a mixed probability of 0.48',
        note: 'A toy RAG-Token calculation using the rounded weights for the two highest-ranked passages. Each line multiplies the passage’s probability of the highlighted word by its retrieval weight.',
        draw: (v, g) => {
          const {text, tag, rect, flow} = g;
          const first = v === 1;
          let svg = tag(209, 34, 'Titan', first ? '#e6ddff' : '#f0f0f4', first ? '#6746ce' : '#686982', 105, 46, 25);
          svg += text(320, 43, 'orbits', 24, '#686982');
          svg += tag(433, 34, 'Saturn', first ? '#f0f0f4' : '#e6ddff', first ? '#686982' : '#6746ce', 120, 46, 25);
          const rows = [[124, 'Lakes passage', first ? '0.90' : '0.20', '× 0.60', '#c8f2e6', '#00796e'], [516, 'Moon passage', first ? '0.20' : '0.90', '× 0.40', '#dceaff', '#285db5']];
          for (const [x, label, p, w, fill, ink] of rows) {
            svg += rect(x - 106, 95, 212, 90, fill, 10);
            svg += text(x, 125, label, 23, ink) + text(x, 163, `${p}  ${w}`, 24, ink);
          }
          svg += flow(232, 150, 260, 150) + flow(408, 150, 380, 150);
          svg += tag(320, 150, first ? '0.62' : '0.48', '#e6ddff', '#6746ce', 112, 65, 29);
          return svg + text(320, 226, 'Weighted next-word probability', 23, '#6746ce');
        }
      },
      aside: {
        title: 'Calculate one token’s probability',
        formula: 'p(next | question, prefix) ≈ Σₚ weight(p) × p(next | question, p, prefix)',
        body: 'For one candidate next token, run the generator separately with each retained passage p. Multiply each prediction by its retrieval weight and add the products. The prefix is the answer text already written. The toy diagram skips “orbits” to focus on the two evidence-bearing positions.',
        ref: 'Section 2.1'
      }
    },
    {
      heading: 'Choose when to mix the scores',
      text: '**RAG-Sequence** waits until after the generator scores a whole candidate answer with each passage. For a simplified exercise, give the model the connector “orbits” and score only the “Titan” and “Saturn” positions. The lakes passage scores them at 0.90 × 0.20 = 0.18. The moon passage scores them at 0.20 × 0.90 = 0.18. The weighted average across passages stays 0.18.\nRAG-Token mixes earlier. Its score for those choices is 0.62 × 0.48, or about 0.30. A different passage can provide most of the support at each position. When decoding real answers, both methods account for all tokens, including “orbits.”\nAt the middle setting, each passage can favor a different answer position. With only one passage, both formulas reduce to its product of probabilities. The difference therefore comes from how scores for several passages are combined.',
      figure: {
        alt: 'Move the retrieval weights toward a single passage and compare sequence-level and token-level mixtures.',
        label:'Retrieval weight for the lakes passage (%)',min:0,max:100,step:5,value:60,h:253,
        note: 'The generator’s toy predictions stay fixed. Scores cover the two selected positions with “orbits” supplied. At either endpoint, a single passage supplies both positions, and the methods agree.',
        readout:v=>`Sequence 0.180 · Token ${((0.2+0.7*v/100)*(0.9-0.7*v/100)).toFixed(3)}`,
        draw: (v, g) => {
          const {text, rect, line} = g;
          const p=(0.2+0.7*v/100)*(0.9-0.7*v/100);
          let svg = '';
          for (const [x, name, first, second, score, ink, fill] of [[18, 'RAG-Sequence', 'Multiply positions', 'then mix passages', 0.18, '#285db5', '#dceaff'], [330, 'RAG-Token', 'Mix passages', 'then multiply positions', p, '#6746ce', '#e6ddff']]) {
            svg += rect(x, 20, 292, 205, fill, 13);
            svg += text(x + 146, 60, name, 25, ink, 750) + line(x + 21, 77, x + 271, 77, ink, 1.5);
            svg += text(x + 146, 114, first, 23, ink) + text(x + 146, 147, second, 22, ink);
            svg += rect(x+30,170,232,12,'#fff',4)+rect(x+30,170,232*score,12,ink,4)+text(x + 146, 212, score.toFixed(3), 28, ink, 750);
          }
          return svg;
        }
      },
    },
    {
      heading: 'Train on known answers, then retrieve for a new question',
      text: 'In the paper, a fine-tuning example contains a question and its known answer. The generator trains to assign that answer a high combined probability. The same signal updates the question encoder so it can favor useful passages. The authors keep the passage encoder and index fixed, which avoids rebuilding the stored vectors after every update.\nFor a new question, the learned scoring rules retrieve passages and generate an answer before anyone supplies a reference. If a helpful clue is missing from the index, search cannot recover it. If the clue is present, the generator can still favor a bad completion.\nKeep track of which component is updated. The question encoder learns to place useful stored passages near new queries. The passage embeddings themselves remain a fixed search collection during this fine-tuning.',
      figure:{
        alt:'Training uses Saturn as the known target and shifts credit toward the passage that predicts it. During use the generator reads what is in the selected index.',
        label:'Training or use',min:1,max:3,step:1,value:1,h:261,
        note:'Toy credit for one RAG-Token position. Saturn gets 0.12 from the lakes passage and 0.36 from the moon passage. Credit divides each contribution by 0.48. The use cases illustrate a changed index with fixed weights.',
        readout:v=>['Known token “Saturn” · moon passage gets 75% of the credit','Old index · the orbit clue is unavailable','Updated index · the orbit clue is available with the same model'][v-1],
        draw:(v,g)=>{
          const {text,tag,flow,rect}=g;
          if(v===1){
            let art=tag(320,34,'Known answer token · Saturn','#c8f2e6','#00796e',402,45,24);
            art+=text(60,92,'Before seeing the answer',22,'#61667a',650,'start')+text(60,168,'Credit for this answer',22,'#61667a',650,'start');
            for(const [y,w] of [[104,.60],[181,.25]])art+=rect(60,y,520*w,29,'#00796e',5)+rect(60+520*w,y,520*(1-w),29,'#285db5',5)+text(60+260*w,y+21,`${w*100}% lakes`,21,'#fff')+text(60+520*w+260*(1-w),y+21,`${Math.round((1-w)*100)}% moon`,21,'#fff');
            return art+text(320,244,'Retrieval can learn from this change in credit',22,'#6746ce');
          }
          const update=v===3;
          return tag(320,36,'Question · Which planet does Titan orbit?','#e6ddff','#6746ce',555,45,23)+flow(320,64,320,97)
            +tag(320,129,update?'Updated index · moon passage present':'Old index · only the lakes passage',update?'#dceaff':'#f0edf7',update?'#285db5':'#61667a',511,44,23)
            +flow(320,158,320,181,update?'#00796e':'#61667a')+text(320,215,update?'Evidence names Saturn':'Orbit clue is missing',25,update?'#00796e':'#61667a')+text(320,246,'Same trained model settings',21,'#61667a');
        }
      },
    },
    {
      heading: 'How much did retrieval help?',
      text: 'On the Natural Questions test, the model had to produce short answers to real search questions. Table 1 counts an answer when it matches a reference after simple text normalization. RAG-Sequence scored 44.5%, compared with 36.6% for T5+SSM, a text generator working from its trained weights alone. The paper also compared against DPR, a system that searched passages and extracted an answer.\nExact-match scoring asks whether the returned answer matches a reference after normalization. It does not check whether the retrieved paragraph supports the answer or whether an equally true differently phrased response was rejected.',
      after: 'DPR scored 41.5%. RAG-Sequence missed more than half the answers. The authors also report 11.8% accuracy for RAG in cases where the retrieved text lacked the exact answer. A generator can draw on its own learned knowledge, and it can also write a claim its passages fail to support.',
      figure: {
        alt: 'Switch between Natural Questions and WebQuestions test results to compare three ways to answer a search question.',
        label:'Open-domain question benchmark',min:1,max:2,step:1,value:1,
        readout:v=>v===1?'Natural Questions · RAG-Sequence leads T5+SSM by 7.9 points and DPR by 3.0.':'WebQuestions · RAG-Sequence leads T5+SSM by 0.5 points and DPR by 4.1.',
        h: 218,
        note: 'Exact match on the held-out benchmarks in Table 1. Bar lengths share a 0–100% scale.',
        draw: (v, g) => {
          const {text, rect} = g;
          let svg = text(22, 31, v===1?'Natural Questions':'WebQuestions', 25, '#202238', 700, 'start');
          for (const [i, [name, values, ink]] of [['T5+SSM', [36.6,44.7], '#285db5'], ['DPR', [41.5,41.1], '#00796e'], ['RAG-Sequence', [44.5,45.2], '#6746ce']].entries()) {
            const score=values[v-1];
            const y = 54 + 53 * i;
            svg += text(22, y + 22, name, 22, ink, 650, 'start') + rect(211, y, 319, 27, '#f0eef6', 7) + rect(211, y, score * 3.19, 27, ink, 7) + text(588, y + 22, `${score}%`, 22, ink);
          }
          return svg;
        }
      }
    }
  ],
  check: {
    question: 'The first result tells you Titan has methane lakes, and the second says what Titan orbits. What changes when k goes from one to two, and where can RAG-Token benefit?',
    answer: 'Both passages can now influence every next-token prediction. When the answer reaches “Titan orbits,” the second passage can contribute more support for “Saturn” even if it received a lower retrieval weight.\nAt k = 1 the second passage is outside the shortlist and contributes zero at every position. At k = 2 it can supply 0.40 × 0.90 = 0.36 of the toy probability of “Saturn,” versus 0.60 × 0.20 = 0.12 from the top result. That is the point at which the weaker retrieval rank can nevertheless supply stronger evidence for the selected word.'
  },
  takeaway: 'RAG searches for passages first and uses passage-conditioned predictions to score what to write.'
};
