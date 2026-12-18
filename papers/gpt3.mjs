export default {
  id: 'gpt3',
  title: 'Language Models are Few-Shot Learners',
  authors: 'Tom B. Brown et al.',
  source: 'https://arxiv.org/abs/2005.14165v4',
  year: 2020,
  intro: 'To teach a language model a new task, you might give it a few worked examples. Can it pick up the pattern while reading the prompt, with its learned numbers held fixed?',
  sections: [
    {
      heading: 'Put worked examples above the question',
      text: "We want the model to finish “It rained. Noor opened her ___.” The answer we have in mind is “umbrella.” In the **prompt**, the text we send the model, we can give an instruction, then show how an example goes from a sentence with a blank to a single answer word. Finally we show Noor’s sentence with the answer missing.\nAn example is one **shot**. The slider gives the same instruction and question with zero, one, or two examples. The behaviors we get from changing those input examples are called **in-context learning**. The model’s weights, the numbers learned during training, stay fixed at this stage.\n\nLook at what each worked example contains before the new question arrives. The model sees the example’s blank and its completed answer, so the pair shows that the desired response is one word. At two examples the unseen question stays at the bottom. The demonstration answers are part of the current prompt, while Noor’s answer is the continuation being evaluated.",
      figure: {
        alt: 'A prompt for filling in a missing word can show zero, one, or two completed examples before the final rain question.',
        label: 'Worked examples in the prompt', min: 0, max: 2, step: 1, value: 2,
        h: 284,
        readout: v => ['Zero-shot · instruction alone', 'One-shot · one demonstration', 'Few-shot · two demonstrations here'][v],
        note: 'Toy prompt inspired by Figure 2.1 and the fill-in-the-blank format in Section 3.1.2. Move the slider to change only the text the model would receive.',
        draw: (v, g) => {
          const {text, rect, line, tag, flow} = g;
          let svg = rect(32, 12, 576, 251, '#f6f3ff', 15) + text(55, 48, 'Fill in the last word.', 25, '#6746ce', 700, 'start');
          const rows = [['He hit the nail with a ___.', 'hammer'], ['She opened a lock with a ___.', 'key']];
          for (const [i, [clue, answer]] of rows.entries()) {
            const y = 66 + 51 * i;
            svg += rect(53, y, 533, 43, i < v ? '#fff' : '#efeaf8', 8);
            if (i < v) {
              svg += text(67, y + 28, clue, 22, '#202238', 600, 'start');
              svg += flow(422, y + 22, 455, y + 22, '#00796e');
              svg += tag(522, y + 22, answer, '#c8f2e6', '#00796e', 110, 34, 21);
            }
          }
          svg += line(53, 176, 586, 176, '#d5c8ff', 2.5);
          svg += text(67, 213, 'It rained. Noor opened her ___.', 23, '#202238', 650, 'start');
          return svg + flow(422, 206, 455, 206) + tag(522, 206, '?', '#e6ddff', '#6746ce', 110, 37, 25);
        }
      }
    },
    {
      heading: 'Before prompting, practice continuing real text',
      text: "Before it receives our prompt, GPT-3 trains on a large collection of text. The input is broken into **tokens**, such as word pieces and punctuation. Given “It,” the model scores possible next tokens. If “rained” is next in the training text, it is the target for that prediction. The prefix “It rained” then supplies another exercise, with the period as an answer.\nDuring training, the model’s errors change its weights. Repeating this at many positions teaches it patterns at different scales, from punctuation to what tends to happen after rain begins. At test time, GPT-3 uses the same next-token prediction machinery with the weights already learned.\n\nThe line in the diagram separates a position’s input from its target. Slide from “It” to “It rained.” The target moves too. This does not supply the model with the scoreable answer for the earlier prediction. It reuses the same document to pose a new prediction problem further along.",
      figure: {
        alt: 'A moving boundary splits a sentence into visible input, the next training target and hidden future tokens. The target probability determines the loss.',
        label:'Last visible token in training',min:1,max:5,step:1,value:2,h:300,
        draw(v,g){
          const {text,tag,rect,path,flow}=g
          const words=['It','rained','.','Noor','opened','her']
          const w=[54,109,45,99,116,76],p=[.1,.5,.02,.3,.6][v-1]
          let a=text(320,29,'Which token comes next?',24),x=40,center
          for(let i=0;i<words.length;i++){
            const c=x+w[i]/2
            if(i===v)center=c
            a+=tag(c,79,i<=v?words[i]:'·',i===v?'#c8f2e6':i<v?'#e6ddff':'#efeff5',i===v?'#00796e':'#4935a0',w[i],50,22)
            if(i===v)a+=path('M'+(x-4)+' 44v68','#202238',3)
            x+=w[i]+8
          }
          return a+flow(center,111,320,152,'#00796e')
            +text(320,183,'Score the target “'+words[v]+'”',24,'#00796e')
            +rect(52,205,403,28,'#efeff5',5)+rect(52,205,403*p,28,'#6141c8',5)
            +text(535,228,Math.round(100*p)+'%',24,'#4935a0')
            +text(320,276,'Loss = −ln('+p+') = '+(-Math.log(p)).toFixed(2)+' nats',23)
        },
        readout:v=>{
          const p=[.1,.5,.02,.3,.6][v-1]
          return 'After “'+['It','It rained','It rained.','It rained. Noor','It rained. Noor opened'][v-1]+'”, the target is '+['“rained”','a period','“Noor”','“opened”','“her”'][v-1]+'. Its '+Math.round(100*p)+'% probability costs '+(-Math.log(p)).toFixed(2)+' nats.'
        },
        note:'Invented probabilities and simplified token boundaries. Only words left of the line enter this prediction. The green target is shown for scoring. A full bar is 100%.'
      },
      after:'The penalty is minus the natural logarithm of the probability assigned to the actual next token. At 50% it is about 0.69 nats. At 2% it grows to 3.91. Training combines these penalties and uses their gradients to adjust the weights. A causal mask lets the model calculate many positions at once while keeping each future answer out of its own input.',
      aside: {
        title: 'Where earlier answers enter the prediction',
        formula: 'p(y₁, y₂ | prompt) = p(y₁ | prompt) × p(y₂ | prompt, y₁)',
        body: 'To score a two-token continuation, first score token y₁ from the prompt. Then score y₂ given the prompt and y₁. In both steps the worked examples are part of the input. Autoregressive means each prediction can use the text already written.',
        ref: 'Sections 2 and 2.4'
      }
    },
    {
      heading: 'Change the prefix and watch the scores move',
      text: "At the answer position, the prefix is the entire prompt, including the instruction and any worked examples. Suppose our toy model gives the next token “umbrella” 32% and “raincoat” 40% with just the instruction. Add the two examples and imagine those scores move to 66% and 23%. The leading candidate has changed even though the settings and weights are the same.\nIf we choose “umbrella,” the next prediction sees the whole prompt plus that word. The model can now score a period, a line break, or another continuation. Examples can signal both the intended answer and its format. A generation rule or evaluation protocol can also constrain what gets returned.\n\nThe displayed share changes from 32% to 66% for “umbrella.” It gains 34 percentage points, and other possibilities must together lose the same amount because the full distribution still totals 100%. That change illustrates how an example can redistribute probability through context. Selecting the highest-score token is one way to generate. Sampling would still sometimes pick another candidate.",
      figure: {
        alt: 'In a toy vocabulary the instruction-only prompt ranks raincoat at 40 percent and umbrella at 32. With two examples, umbrella leads at 66 and raincoat scores 23.',
        label: 'Input prompt', min: 0, max: 1, step: 1, value: 0,
        h: 229,
        note: 'Invented next-token probabilities for a small example that treats each candidate word as one token and groups the rest.',
        readout: v => v === 0 ? 'Instruction only · raincoat leads' : 'Two examples · umbrella leads',
        draw: (v, g) => {
          const {text, rect} = g;
          const scores = v === 0 ? [32, 40, 28] : [66, 23, 11];
          let svg = text(23, 31, 'What comes after the blank?', 25, '#202238', 750, 'start');
          for (const [i, label] of ['umbrella', 'raincoat', 'other tokens'].entries()) {
            const y = 61 + i * 52;
            const ink = scores[i] === Math.max(...scores) ? '#6746ce' : '#285db5';
            svg += text(23, y + 22, label, 23, ink, 650, 'start');
            svg += rect(176, y, 356, 28, '#f0eef6', 7) + rect(176, y, 3.56 * scores[i], 28, ink, 7);
            svg += text(588, y + 22, `${scores[i]}%`, 23, ink);
          }
          return svg;
        }
      },
    },
    {
      heading: 'Bigger models used examples differently',
      text: "The paper tested eight sizes of GPT-3. With **LAMBADA**, the target is the last word of a passage, and clues can appear earlier in that passage. The report gives accuracy, the fraction of test passages for which the model predicted the expected word. The smallest model went from 42.7% in the zero-shot setting to 22.0% with demonstrations. The largest, with 175 billion learned parameters, went from 76.2% to 86.4%.\n\nConvert 86.4% into the share of passages where the largest model returned the expected missing word. This tests whether it uses longer context to reach that word, not whether its continuation is equally good to a person for every passage. The smallest configuration actually does worse when the setup changes to examples and blanks.",
      figure: {
        alt: 'Select a model size to see exact LAMBADA accuracy for zero-shot, one-shot, and few-shot prompts. Few-shot accuracy rises from 22 percent for the smallest to 86.4 percent for the largest shown.',
        label: 'Model size', min: 1, max: 3, step: 1, value: 3,
        h: 235,
        readout: v => ['125 million parameters', '2.7 billion parameters', '175 billion parameters'][v - 1],
        note: 'Selected results from Figure 3.2 and Appendix H. Few-shot uses 15 examples. Zero-shot uses a different prompt format.',
        draw: (v, g) => {
          const {text, rect} = g;
          const values = [[42.7, 22.0, 22.0], [67.1, 61.1, 78.1], [76.2, 72.5, 86.4]][v - 1];
          const size = ['125M', '2.7B', '175B'][v - 1];
          let svg = text(23, 31, `LAMBADA accuracy · ${size}`, 25, '#202238', 700, 'start');
          for (const [i, [label, ink]] of [['Zero-shot', '#285db5'], ['One-shot', '#00796e'], ['Few-shot', '#6746ce']].entries()) {
            const y = 59 + 53 * i;
            const value = values[i];
            svg += text(23, y + 23, label, 23, ink, 650, 'start') + rect(157, y, 368, 29, '#f0eef6', 7) + rect(157, y, 3.68 * value, 29, ink, 7);
            svg += text(580, y + 23, `${value.toFixed(1)}%`, 23, ink);
          }
          return svg;
        }
      }
    },
    {
      heading: 'The test and the prompt both matter',
      text: "For LAMBADA, the paper used plain continuation in zero-shot and explicit blanks for one- and few-shot. The reported change includes both the format and the examples. Our toy comparison held the instruction and question wording fixed. One demonstration scored below zero-shot even on the largest model.\nThe authors also found overlap between some LAMBADA passages and training text. In Appendix Table C.1, the 175B few-shot model scored 86.0% on the subset filtered for overlap and 86.4% on the full test. Filtering can also change which questions are represented, so the score difference offers limited evidence about how much overlap helped.\n\nWhen comparing the figures, keep the task fixed unless you mean to compare benchmarks. HellaSwag gives candidates for an eventual event, and LAMBADA scores a last word. Even two few-shot improvements measured on the same scale can reflect very different clues, prompts and scoring rules.",
      after: 'The benefit depended on the task. On HellaSwag, which asks for a plausible next event, Table 3.2 reports 78.9% zero-shot and 79.3% few-shot for the largest model. The earlier benchmark leader reached 85.6%. A worked example can communicate how to answer without making finding the actual answer easy.',
      figure: {
        alt: 'HellaSwag accuracy was 78.9 percent for GPT-3 zero-shot and 79.3 for few-shot, with the prior benchmark leader at 85.6.',
        h: 228,label:'Scores to compare',min:1,max:3,value:2,
        readout:v=>['The few-shot score exceeds zero-shot by 0.4 percentage points.','The prior leader is 6.3 points above few-shot GPT-3.','The prior leader is 6.7 points above zero-shot GPT-3.'][v-1],
        note: 'HellaSwag accuracy in Table 3.2. The dots zoom in on the 75–90% segment so the two GPT-3 scores can be told apart.',
        draw: (v, g) => {
          const {text, line, circle} = g;
          const x = score => 256 + (score - 75) * 22;
          let svg = text(23, 29, 'Choosing a plausible next event', 25, '#202238', 700, 'start');
          svg += line(x(75), 177, x(90), 177);
          for (const n of [75, 80, 85, 90]) svg += line(x(n), 51, x(n), 183, '#d3d0e0', 1.5) + text(x(n), 208, `${n}%`, 21, '#686982');
          for (const [i, [label, score, ink]] of [['Zero-shot', 78.9, '#285db5'], ['Few-shot', 79.3, '#6746ce'], ['Prior leader', 85.6, '#00796e']].entries()) {
            const y = 70 + 41 * i;
            svg += text(23, y + 7, label, 23, ink, 650, 'start') + circle(x(score), y, 8, ink) + text(x(score) + 16, y + 7, `${score}%`, 22, ink, 650, 'start');
          }
          const [a,b]=[[78.9,79.3],[79.3,85.6],[78.9,85.6]][v-1]
          svg+=line(x(a),46,x(b),46,'#6141c8',5)+line(x(a),39,x(a),53,'#6141c8',3)+line(x(b),39,x(b),53,'#6141c8',3)
          return svg;
        }
      }
    }
  ],
  check: {
    question: 'If you keep Noor’s question and replace the worked examples with English-to-French translations, what could change at the next-token prediction? Which part of the model stays fixed?',
    answer: "The prefix now gives a different signal about what type of answer to continue with. The distribution over next tokens can change immediately. The pretrained weights stay fixed.\n\nThose demonstration answers now look like translations, so a French word or a translated sentence may receive more probability even though Noor’s blank is unchanged. Put the original answer demonstrations back and the input can again favor the expected single English word. Neither switch needs another training update."
  },
  takeaway: 'GPT-3 can use examples in its prompt to change what it predicts without updating its trained weights.'
};
