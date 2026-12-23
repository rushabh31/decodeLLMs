export default {
  id: 'gpt3',
  title: 'Language Models are Few-Shot Learners',
  authors: 'Tom B. Brown et al.',
  source: 'https://arxiv.org/abs/2005.14165v4',
  year: 2020,
  intro: "“It rained. Noor opened her ___.” The last few words tell us what might fit. A worked example at the top of the instructions can also show how much to write. GPT-3’s authors test what happens when they provide more such examples.",
  sections: [
    {
      heading: "What are the worked examples doing in the prompt?",
      text: "Give GPT-3 an instruction and one completed blank exercise before Noor’s sentence. The whole input is called the **prompt**, and a completed example is a **shot**. At zero shots the instruction and Noor’s question are still there. At two shots the two completed examples come before the new question. Their answers tell the program what kind of text to continue with.\nChange the number of examples while the model’s learned numbers stay fixed. People call this use of examples during a request **in-context learning**.",
      figure: {
        alt: 'A prompt for filling in a missing word can show zero, one, or two completed examples before the final rain question.',
        label: 'Worked examples in the prompt', min: 0, max: 2, step: 1, value: 2,
        h: 284,
        readout: v => ['Zero-shot · instruction alone', 'One-shot · one demonstration', 'Few-shot · two demonstrations here'][v],
        note: "Invented fill-in-the-blank exercise informed by Figure 2.1. The user question and instruction stay fixed as examples are added.",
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
      heading: "What did the weights learn earlier?",
      text: "Before anyone asks it questions, GPT-3 practices guessing the next piece of text. A piece, called a **token**, can be a whole word, part of a word or punctuation. If the visible text ends at “It,” the next piece “rained” supplies the answer in this example. If it ends at “It rained,” the period supplies the answer. When its guesses are poor, the trainer adjusts the numbers that produced them.\nThe trained model keeps using that next-piece rule at request time. It reads the worked examples in the prompt as part of the text.",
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
        note:"The green piece is the right answer. You can see it so you can check the program’s guess. While making that guess it only sees the pieces to the left."
      },
      after:"A guess of 50% for the correct piece costs about 0.69 on this practice scale. A guess of 2% costs about 3.91. This scale is called nats and uses the negative natural logarithm of the chance. The program can grade many guesses at once because each guess only reads its own earlier pieces.",
      aside: {
        title: 'Where earlier answers enter the prediction',
        formula: 'p(y₁, y₂ | prompt) = p(y₁ | prompt) × p(y₂ | prompt, y₁)',
        body: "For a two-token answer, multiply the probability of the first answer token from the prompt by the probability of the second given the prompt and that first token. Both steps retain the demonstrations as context.",
        ref: 'Sections 2 and 2.4'
      }
    },
    {
      heading: "Why might “umbrella” pass “raincoat”?",
      text: "Imagine the model assigns “umbrella” 32% and “raincoat” 40% for Noor’s blank without examples. At two examples, suppose those shares move to 66% and 23%. The extra prompt text can change the final internal row of numbers that summarizes the text so far and therefore change every next-token score. The umbrella gain of 34 percentage points is offset by the combined loss across all alternatives.\nIf the decoding rule takes the top token, it now writes “umbrella.” At the following step this word joins the prefix. The examples may also favor ending the answer at one word rather than giving a full sentence.",
      figure: {
        alt: 'In a toy vocabulary the instruction-only prompt ranks raincoat at 40 percent and umbrella at 32. With two examples, umbrella leads at 66 and raincoat scores 23.',
        label: 'Input prompt', min: 0, max: 1, step: 1, value: 0,
        h: 229,
        note: "Toy probabilities for one next-token choice. The remaining vocabulary is grouped in one category.",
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
      heading: "Which model sizes benefited on LAMBADA?",
      text: "LAMBADA checks whether a model supplies the final word of a passage, which can require details from earlier sentences. Figure 3.2 and Appendix H report that the smallest GPT-3 model falls from 42.7% zero-shot accuracy to 22.0% few-shot. The model with 175 billion learned numbers, abbreviated 175B, rises from 76.2% to 86.4%. In the latter setting there are 15 examples.\nThe large model hits more expected answers, while the small model hits fewer when the prompt changes. This benchmark tests exact last-word predictions in its chosen setup.",
      figure: {
        alt: 'Select a model size to see exact LAMBADA accuracy for zero-shot, one-shot, and few-shot prompts. Few-shot accuracy rises from 22 percent for the smallest to 86.4 percent for the largest shown.',
        label: 'Model size', min: 1, max: 3, step: 1, value: 3,
        h: 235,
        readout: v => ['125 million parameters', '2.7 billion parameters', '175 billion parameters'][v - 1],
        note: "Reported LAMBADA accuracy with distinct zero- and few-shot formats. Switch model size to see where the measured difference changes direction.",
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
      heading: "What changed besides the number of examples?",
      text: "For LAMBADA, zero-shot prompts ended as ordinary continuation, while the examples came with explicit blanks. The score difference measures both changes together. One-shot on the largest model also scored below its zero-shot result. Our invented Noor example isolates count by keeping instruction and question format fixed.\nThe paper also flagged passages overlapping with training text. Appendix Table C.1 puts 175B few-shot accuracy at 86.0% on the filtered subset versus 86.4% overall. Filtering changes which passages are counted, so these rates give limited evidence about overlap’s effect on any one case.",
      after: "On HellaSwag, large-model accuracy moves from 78.9% to 79.3% with examples, compared with 85.6% for the earlier benchmark leader. Showing the format can help the model apply it while leaving the underlying task difficult.",
      figure: {
        alt: 'HellaSwag accuracy was 78.9 percent for GPT-3 zero-shot and 79.3 for few-shot, with the prior benchmark leader at 85.6.',
        h: 228,label:'Scores to compare',min:1,max:3,value:2,
        readout:v=>['The few-shot score exceeds zero-shot by 0.4 percentage points.','The prior leader is 6.3 points above few-shot GPT-3.','The prior leader is 6.7 points above zero-shot GPT-3.'][v-1],
        note: "Reported HellaSwag accuracy in Table 3.2, on a zoomed scale. This separate task asks for a plausible next event.",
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
    question: "You leave Noor’s blank unchanged but replace the two demonstrations with English–French pairs. What part of the computation changes? How could you test whether the examples, rather than the wording of the question, caused a different answer?",
    answer: "The two inputs produce different prefixes and can yield different next-token scores under the same weights. Run the same question and decoding settings with the original pair of demonstrations, with translations and with neither. Differences between those runs track the prompt intervention for this question. Use several questions and demonstrations to test whether the effect repeats."
  },
  takeaway: "Worked examples can change what GPT-3 writes next even with the same learned numbers. Check the task, the examples and the scoring rule before judging whether the change helped."
};
