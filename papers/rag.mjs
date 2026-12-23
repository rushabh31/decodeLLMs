export default {
  id: 'rag',
  title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks',
  authors: 'Patrick Lewis et al.',
  source: 'https://arxiv.org/abs/2005.11401v4',
  year: 2020,
  intro: "A question about Titan needs two facts. One short passage names the world with methane lakes, and another tells us what it orbits. Follow how both passages contribute to the words in the answer.",
  sections: [
    {
      heading: "Where does each clue enter?",
      text: "Ask “Which world has methane lakes, and what does it orbit?” The **retriever** is the search part. It picks a short list of passages and gives each a share based on how useful it looks for the question. The **generator** is the writing part. It reads the question with the lakes passage and scores possible words, then does the same with the moon passage. Each passage gets its own reading.\nThe paper uses a search system named DPR over Wikipedia and a writer named BART. Giving the writer searched passages alongside what it learned earlier is **retrieval-augmented generation**, or RAG.",
      figure: {
        alt: 'Follow the question into the search, then add the Saturn passage and use the evidence together to answer.',
        label:'From question to supported answer',min:1,max:3,step:1,value:1,
        h: 306,
        readout:v=>['The first passage names Titan and gives the lake clue.','The second passage gives the missing orbit clue.','Together the passages support Titan as the world and Saturn as what it orbits.'][v-1],
        note: "Invented Titan question and paraphrased passages. The separate retriever and generator roles follow Figure 1.",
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
      heading: "What earns a spot on the shortlist?",
      text: "Set up the library before a question arrives. A program called the document encoder turns each passage into a row of numbers. Another encoder does the same for the question. In the toy search the question gets [2, 1] and the lakes passage gets [3, 2]. Multiply matching positions and add. Match the first entries for 2 × 3 = 6. Match the second for 1 × 2 = 2. Add them to get 8. The moon passage scores 7.6 in this example.\n**Top k** means keeping the k highest scores. With two hits, we turn the scores 8 and 7.6 into positive weights of about 2,981 and 1,998 by raising e (about 2.72) to each score. The exact numbers matter only in relation to one another. Divide each weight by their sum to get shares of about 0.60 and 0.40. With one slot the lake passage gets the entire share. The moon passage needs at least two slots to make it into the shortlist.",
      figure: {
        alt: 'Four toy results are ordered from highest to lowest score. Raising the retrieval limit includes additional passages.',
        label: 'Passages retrieved', min: 1, max: 4, step: 1, value: 2,
        h: 272,
        readout: v => ['Only the methane-lakes clue', 'Both useful clues', 'Both clues and one distraction', 'Both clues and two distractions'][v - 1],
        note: "Start with one search slot. Add a second to see when the moon passage can help. The scores and number rows are made up for this example.",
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
      heading: "Why can the second hit matter more?",
      text: "Use both passages. For the first piece of text, or **token**, suppose BART gives “Titan” a chance of 0.90 when it reads the lakes passage and 0.20 when it reads the moon passage. Multiply by the retrieval weights. The first contributes 0.60 × 0.90 = 0.54 and the second contributes 0.40 × 0.20 = 0.08. Their sum is 0.62.\nBy the time the prefix is “Titan orbits,” suppose BART gives “Saturn” chances of 0.20 and 0.90. Now the mixture is 0.12 + 0.36 = 0.48, and the second hit carries most of it. **RAG-Token** makes a separate mixture at each answer position. The retrieved weights have stayed fixed.",
      figure: {
        alt: 'Two passage-conditioned models supply next-word probabilities. The larger contribution changes from the lakes passage for Titan to the Saturn passage for Saturn.',
        label: 'Answer position', min: 1, max: 2, step: 1, value: 1,
        h: 242,
        readout: v => v === 1 ? '“Titan” has a mixed probability of 0.62' : '“Saturn” has a mixed probability of 0.48',
        note: "Invented token probabilities using rounded retrieval weights. Compare the path supplying the larger contribution at each position. The connector “orbits” is omitted from the comparison.",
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
        body: "For a proposed token y and prefix, evaluate BART’s probability of y separately on each passage. Sum those probabilities after multiplying each by its retrieval weight. When training evaluates a reference token, these are the same contributions that determine which passage gets more credit.",
        ref: 'Section 2.1'
      }
    },
    {
      heading: "What if one passage must support the whole answer?",
      text: "Now score “Titan” and “Saturn” together. We supply “orbits” in the toy and hold all passage probabilities fixed. **RAG-Sequence** multiplies within each passage first. For the lakes passage that is 0.90 × 0.20 = 0.18. The moon passage gives 0.20 × 0.90 = 0.18. Adding the two weighted sequence scores yields 0.18.\n**RAG-Token** adds passage contributions first, separately for each position. Then its two mixtures multiply to 0.62 × 0.48 = 0.2976. One passage can be the stronger source for the first word and the other for the last. Slide all the way left or right so the writer can use only one passage. Both rules then multiply the same two chances from that passage.",
      figure: {
        alt: 'Move the retrieval weights toward a single passage and compare sequence-level and token-level mixtures.',
        label:'Retrieval weight for the lakes passage (%)',min:0,max:100,step:5,value:60,h:253,
        note: "We supply “orbits” so you can compare the two names alone. The program in the paper would have to score that word as well.",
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
      heading: "Which part learns from “Saturn”?",
      text: "During **fine-tuning**, the model practices on the question-answer task using examples with known answers. For “Saturn” the model can divide a passage’s contribution by the total probability of the word. The moon passage supplies 0.36 of 0.48, corresponding to three quarters of the credit in this toy calculation. The training penalty, called the loss, is larger when the correct answer gets a low chance. The writer and the program that describes the search question adjust their numbers to reduce that penalty. The saved rows for documents, called embeddings, stay fixed so the search list can be reused.\nWhen you ask a new question, the program has no answer key. Replacing its searchable passage list can give it information it never saw in practice. Its writing part can still ignore that passage or give an answer that clashes with it. Inspect the actual passages to see whether they support the result.",
      figure:{
        alt:'Training uses Saturn as the known target and shifts credit toward the passage that predicts it. During use the generator reads what is in the selected index.',
        label:'Training or use',min:1,max:3,step:1,value:1,h:261,
        note:"Invented RAG-Token training credit for “Saturn.” The training target is supplied by the example. Changing the index at inference leaves the model weights fixed.",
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
      heading: "How many answers matched?",
      text: "Natural Questions asks for short answers to real search queries. In Table 1, RAG-Sequence matches an accepted answer on 44.5% of the test questions. The comparison system T5+SSM answers from what it learned earlier and reaches 36.6%, and DPR’s retrieval-and-extraction system reaches 41.5%. This comparison scores final text after putting it in a standard form, for example by ignoring some punctuation, so it checks an answer against a reference rather than checking how the model got it.\nThink about Titan. A system could write “Saturn” from something learned in training even without the moon passage. The paper reports 11.8% accuracy in the cases where none of the retrieved text contained the exact answer. On a new question, an answer match and a passage that supports it are distinct outcomes.",
      after: "In the comparison, retrieval with generation raised exact match on Natural Questions. Even the highest score leaves most questions without a match.",
      figure: {
        alt: 'Switch between Natural Questions and WebQuestions test results to compare three ways to answer a search question.',
        label:'Open-domain question benchmark',min:1,max:2,step:1,value:1,
        readout:v=>v===1?'Natural Questions · RAG-Sequence leads T5+SSM by 7.9 points and DPR by 3.0.':'WebQuestions · RAG-Sequence leads T5+SSM by 0.5 points and DPR by 4.1.',
        h: 218,
        note: "Reported test exact match on Natural Questions and WebQuestions from Table 1. Each bar uses the same 0–100% scale.",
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
    question: "Set k to one. The lakes passage ranks first and the moon passage disappears. If you restore k = 2, why might “Saturn” become more probable even though the newly added passage ranks lower?",
    answer: "With one passage, its full weight multiplies its 0.20 probability for “Saturn.” With two, the lakes contribution becomes 0.60 × 0.20 = 0.12, while the moon passage adds 0.40 × 0.90 = 0.36. The mixture rises to 0.48. Retrieval rank describes how the passage matches the question, while BART can favor a particular next token after reading the passage."
  },
  takeaway: "RAG scores words with each selected passage in turn and combines those predictions. RAG-Token can rely most on a different passage for each new piece of the answer."
};
