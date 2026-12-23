export default {
  id: 'attention',
  title: 'Attention Is All You Need',
  authors: 'Ashish Vaswani et al.',
  source: 'https://arxiv.org/abs/1706.03762v5',
  year: 2017,
  intro: "In “New laws make voting more difficult,” the last word helps show that “make” means “cause.” Follow how the Transformer, a program that learns how to process text from examples, carries that clue into a row of numbers. A second part of the model uses the English rows to write a German translation.",
  sections: [
    {
      heading: "Which words can a translator read?",
      text: "Imagine the English sentence printed at the top and your German draft underneath. You have written “Neue Gesetze machen,” and you need one more word. All six English words are there to look at. The **encoder** is the part of the model that turns them into six rows of numbers. The **decoder** uses those rows and the words already in the German draft to give possible next words a score.\nMove the draft forward by one word. It adds “das,” giving the decoder one more German clue on its next turn. The English rows stay available throughout.",
      figure: {
        alt: 'The six source words stay visible. The decoder advances the German prefix one word at a time and stops after the last word.',
        h: 294, label:'Words written so far',min:0,max:6,value:3,
        readout:v=>v===6?'The program predicts a stop sign after the sixth German word.':v===0?'Start with all six English words and an empty German draft.':'Add “'+['Neue','Gesetze','machen','das','Wählen','schwieriger'][v]+'” to the German draft. All six English clues stay available.',
        draw: (v, g) => {
          const {text, tag, arrow, flow, path} = g
          const tokens=['Neue','Gesetze','machen','das','Wählen','schwieriger']
          const prefix=tokens.slice(0,v)
          const lines=[prefix.slice(0,2),prefix.slice(2,4),prefix.slice(4)]
          return text(320, 32, 'New laws make voting more difficult', 24, '#285db5')
            + flow(320, 44, 320, 73, '#285db5', 3)
            + tag(320, 102, 'Encode the source', '#dceaff', '#285db5', 245, 46, 23)
            + arrow(320, 128, 320, 161, '#285db5', 3)
            + text(109, 134, 'German so far', 19, '#6746ce')
            + (v?lines.map((line,i)=>text(109,163+26*i,line.join(' '),19,'#6746ce')).join(''):text(109,175,'Start',21,'#6746ce'))
            + arrow(209, 193, 243, 193, '#6746ce', 3)
            + tag(320, 193, 'Decode', '#e6ddff', '#4935a0', 145, 46, 23)
            + flow(399, 194, 446, 194, '#6746ce', 3)
            + tag(537, 193, tokens[v]||'End', '#c8f2e6', '#00796e', 167, 46, 22)
            + (v===6?'':path('M537 222V241H109V226','#00796e',2)+arrow(109,241,109,226,'#00796e',2))
            + text(320,278,v===6?'Stop here':'Add a word and repeat',21,'#00796e')
            + tokens.map((_,i)=>g.rect(467+i*24,137,18,9,i<v?'#6746ce':'#e6ddff',4)).join('')
        },
        note: "Move the slider one click at a time. The English sentence stays put while the German draft grows. This example follows the two parts of Figure 1."
      },
      after: "The translator works out the six English rows once and keeps them at hand for each German word. We’ll see how the English side collects clues about “make.”"
    },
    {
      heading: "What changes when “make” moves?",
      text: "The model first looks up “make” and gets a row of learned numbers. That row is its **embedding**. Use only its first two numbers here, [0.80, 0.40] after multiplying the learned numbers by the same factor. Those two numbers identify the word’s starting features regardless of where it appears. A separate position row can tell the layer where to look for it.\nAt the third word, the position count starts from zero and gives index 2. The model gets position numbers from repeating waves called sine and cosine. At index 2, read the first pair of waves to get [sin(2), cos(2)] ≈ [0.91, −0.42]. Add corresponding entries to get [1.71, −0.02]. Move “make” to the first place and it gets position numbers [0, 1], making [0.80, 1.40]. The word stays the same while the input row changes.",
      figure: {
        alt: 'Toy rows show the same embedding for make plus a positional row. Changing the position changes the resulting row.',
        label: 'Position of “make” in the toy sequence', min: 1, max: 6, step: 1, value: 3,
        h: 209,
        draw: (v, g) => {
          const {text, rect, arrow, line, circle} = g
          const pos = [Math.sin(v - 1), Math.cos(v - 1)]
          const rows = [[0.8, 0.4], pos, [0.8 + pos[0], 0.4 + pos[1]]]
          const names = ['Token “make”', 'Position ' + v, 'Input row']
          const fills = ['#e6ddff', '#dceaff', '#c8f2e6']
          const inks = ['#6746ce', '#285db5', '#00796e']
          return rows.map((row, i) => {
            const cx = [106, 322, 538][i]
            return text(cx, 48, names[i], 23, inks[i])
              + row.map((n, j) => rect(cx - 74 + j * 77, 77, 70, 65, fills[i], 8)
                + text(cx - 39 + j * 77, 113, n.toFixed(2), 23, inks[i])
                + line(cx-63+j*77,128,cx-15+j*77,128,'#ffffff',4)
                + circle(cx-39+j*77+n*12,128,4,inks[i])).join('')
          }).join('')
            + text(214, 119, '+', 29, '#202238')
            + arrow(408, 109, 449, 109)
            + text(320, 184, 'Add corresponding numbers', 23)
        },
        readout: v => 'At position ' + v + ', “make” starts with the row [' + (0.8 + Math.sin(v - 1)).toFixed(2) + ', ' + (0.4 + Math.cos(v - 1)).toFixed(2) + '].',
        note: "The token coordinates are invented. The sine and cosine are the first pair of 512 position coordinates in §3.5. Each miniature scale runs from −2 to 2."
      },
      after: "If a layer received only embeddings, rearranging the English words would rearrange the corresponding outputs without telling the layer which came first. Adding position changes the numbers the layer sees.",
      aside: {
        title: 'Why use more than one position number?',
        body: "Sine and cosine come in pairs at several wavelengths. Coordinates that oscillate at different rates give the layer several cues about position. Table 3(E) shows nearly identical translation scores for learned positions in the authors’ comparison.",
        ref: 'Section 3.5 and Table 3(E)'
      }
    },
    {
      heading: "Which clues reach the row for “make”?",
      text: "Watch the arc from “make” to “difficult.” It passes over two words without having to route through either one. Every encoder position can read every input row, including its own. This is **self-attention** because the readers and the sources are positions in the same sequence.\nSwitch the reader to “laws.” The same six words are present, but this time we want a new row for “laws,” so the strongest illustrated arc goes to “make.” Even the links between the same two words can differ with the direction. To see where a link comes from, we’ll calculate the one from “make” to “difficult.”",
      figure: {
        alt: 'The selected query turns purple. Four arcs of varying width change endpoints when the query moves.',
        h: 224,label:'Word sending the query',min:1,max:6,value:3,
        readout:v=>['“New” draws most strongly on the noun it modifies, “laws.”','“Laws” draws most strongly on “make,” the verb in this sentence.','“Make” draws most strongly on “difficult,” even across two other positions.','“Voting” connects to “make.” The model can look in either direction.','“More” connects most strongly to “difficult.”','“Difficult” looks back at “more” to pick up the degree.'][v-1],
        draw: (v, g) => {
          const { text, rect, path, circle } = g
          const words = ['New', 'laws', 'make', 'voting', 'more', 'difficult']
          const xs = [53, 145, 243, 349, 459, 574]
          const q=v-1
          const routes=[[2,3,5,1],[3,0,5,2],[1,3,4,5],[1,5,4,2],[1,3,2,5],[1,2,3,4]]
          return routes[q].map((i, k) => {
            const heights = [62, 65, 29, -35]
            const widths = [3, 5, 3, 8]
            return path('M'+xs[q]+' 144 Q' + ((xs[q] + xs[i]) / 2) + ' ' + heights[k] + ' ' + xs[i] + ' 144', '#6746ce', widths[k])
              + circle(xs[i], 144, 4, '#6746ce')
          }).join('')
            + words.map((word, i) => {
              const width = [72, 78, 86, 98, 85, 105][i]
              return rect(xs[i] - width / 2, 151, width, 49, i === q ? '#6746ce' : '#e6ddff', 9)
                + text(xs[i], 184, word, 22, i === q ? '#fff' : '#4935a0')
            }).join('')
            + text(26, 39, 'One word’s view', 23, '#6746ce', 650, 'start')
        },
        note: "The widths and selected links in this six-word exercise are invented. Figure 3 shows real heads linking “making” with “more difficult” in a longer sentence."
      }
    },
    {
      heading: "How does one pair get a score?",
      text: "Start with the rows of numbers for “make” and “difficult.” The layer uses learned rules to turn them into smaller rows for three jobs. The **query** describes the clue “make” is looking for. The **key** describes the clue “difficult” might offer so the layer can score the match. The **value** carries the information “difficult” contributes after the layer knows how strong the match is. The same rules apply at every word.\nIn this example each row has two entries. The query is [2, 0] and the key is [√2, 1], where √2 is about 1.41. Multiply the first entries together, then the second entries together. The first pair gives 2√2 and the second gives 0. Their sum, the **dot product**, is about 2.83. Divide it by √2 for a scaled score of 2. The value [2, 0] for “difficult” is waiting off to the side.",
      figure: {
        alt: 'A query and a key are multiplied entry by entry. Their products are added and scaled, while a separate value row waits for a weight.',
        h: 352, label: 'Step in one match calculation', min: 1, max: 4, step: 1, value: 4,
        draw(v,g){
          const {text,rect,tag,flow,line,path}=g
          const violet='#4935a0',blue='#235cb4',teal='#00796e'
          let a=text(110,30,'Query · make',22,violet)+text(309,30,'Key · difficult',22,blue)+text(523,30,'Value',22,teal)
          for(let j=0;j<2;j++){
            const y=75+j*65,on=v===j+1
            a+=tag(110,y,j?'0':'2',on?'#6141c8':'#eee8ff',on?'#fff':violet,146,45,25)
              +text(210,y+9,'×',26)
              +tag(309,y,j?'1':'√2',on?'#235cb4':'#dceaff',on?'#fff':blue,146,45,25)
              +tag(523,y,j?'0':'2','#c8f2e6',teal,142,45,25)
            if(on)a+=path('M26 '+(y-23)+'h-7v46h7M391 '+(y-23)+'h7v46h-7',violet,3)
          }
          a+=flow(523,170,523,216,teal)+text(523,248,'Save for',22,teal)+text(523,276,'the mixture',22,teal)
          if(v<3){
            a+=flow(209,169,209,201,violet)+tag(209,237,v===1?'2 × √2 = 2√2':'0 × 1 = 0','#eee8ff',violet,324,55,25)
          }else{
            a+=flow(111,169,169,201,violet)+flow(310,169,254,201,blue)
              +tag(209,234,'2√2 + 0 = 2√2',v===3?'#6141c8':'#eee8ff',v===3?'#fff':violet,325,47,24)
          }
          if(v===4)a+=flow(209,261,209,284,violet)+tag(209,314,'2√2 ÷ √2 = 2','#6141c8','#fff',327,47,24)
          else a+=text(209,321,['First product','Second product','Dot product'][v-1],23,violet)
          return a
        },
        readout:v=>['Pair the first entries. Two times √2 gives 2√2.','Pair the second entries. Zero times one gives zero.','Add both products. The raw match is 2√2, about 2.83.','Two key entries give a divisor of √2. The score is 2. The value [2, 0] never entered the score.'][v-1],
        note:"One invented match calculation for Equation 1. Follow the query and key downward to the score. The value has its own route to the weighted sum."
      },
      after: "A row with 64 entries gives 64 products to add. To keep scores from getting extremely large just because the rows have more entries, the paper divides by the square root of that count. With 64 entries, that means dividing by 8. Large gaps between scores can give almost all the attention to one word."
    },
    {
      heading: "What does a score of 2 buy?",
      text: "A score of 2 doesn’t tell us its share on its own. Here we keep just “make,” “voting,” “more” and “difficult,” with scores 0, 1, 0.5 and 2. **Softmax** turns scores into shares in two steps. First, raise a number called e (about 2.72) to each score. A one-point rise in score makes this new number about 2.72 times as large. The four new numbers are about 1.00, 2.72, 1.65 and 7.39. Second, divide each one by their total, 12.76. That makes the shares add to 100%. “Difficult” gets 7.39 out of 12.76, or 57.9%. The full six-word row also includes “New” and “laws.” Their scores would change the denominator.\nDrop the last score to 0. Its numerator falls to 1 and the denominator falls to about 6.37. What happens to “voting,” whose numerator stays at 2.72? It now gets about 42.7%, up from 21.3%.",
      figure: {
        alt: 'Four example attention scores become percentages. The weight for difficult grows when its score increases.',
        label: 'Score for “difficult”', min: -2, max: 5, step: 0.5, value: 2,
        h: 250,
        draw: (v, g) => {
          const { text, rect, line } = g
          const words = ['make', 'voting', 'more', 'difficult']
          const scores = [0, 1, 0.5, v]
          const total = scores.reduce((sum, score) => sum + Math.exp(score), 0)
          return text(30, 34, 'Key', 23, '#202238', 600, 'start')
            + text(205, 34, 'Score', 23)
            + text(277, 34, 'Share of the mix', 23, '#202238', 600, 'start')
            + line(30, 49, 611, 49, '#e6ddff', 2)
            + words.map((word, i) => {
              const y = 79 + i * 46
              const share = Math.exp(scores[i]) / total
              const fill = i === 3 ? '#c8f2e6' : '#e6ddff'
              const ink = i === 3 ? '#00796e' : '#6746ce'
              return text(30, y + 8, word, 24, ink, 650, 'start')
                + text(205, y + 8, scores[i], 23, ink)
                + rect(277, y - 14, share * 250, 28, fill, 6)
                + text(289 + share * 250, y + 8, (share * 100).toFixed(1) + '%', 22, ink, 650, 'start')
            }).join('')
        },
        readout: v => {
          const share = Math.exp(v) / (1 + Math.exp(1) + Math.exp(0.5) + Math.exp(v))
          return '“Difficult” supplies ' + (100 * share).toFixed(1) + '% of this mix'
        },
        note: "Four invented scores normalized together for the “make” query. Watch the bars for the scores you leave untouched."
      }
    },
    {
      heading: "What enters the new row?",
      text: "Return to score 2. To use the 57.9% share, multiply every entry in the “difficult” value [2, 0] by 0.579. That contributes about [1.16, 0]. “Voting” contributes 0.213 × [0, 2] ≈ [0, 0.43]. “Make” adds about [0.08, 0] and “more” adds [0, 0]. Add along each column to get the new row, about [1.24, 0.43].\nTry the lower score again. “More” now claims a larger share, but its value row is [0, 0], so both contributions stay zero. You need the weight and the value to tell how much was carried.",
      figure: {
        alt: 'Four value rows are multiplied by their attention shares and then added to make a new two-number row.',
        h: 289, label: 'Mixing score for “difficult”', min: -2, max: 5, step: 0.5, value: 2,
        draw: (v, g) => {
          const {text, rect, line, arrow} = g
          const scores = [0, 1, .5, v].map(Math.exp)
          const sum = scores.reduce((a,b)=>a+b)
          const words = ['make','voting','more','difficult']
          const pair = values => '[' + values.map(n => n===0?'0':n.toFixed(2)).join(', ') + ']'
          const output = [0,0]
          const rows = [[1,0],[0,2],[0,0],[2,0]].map((value,i)=>{
            const weight = scores[i]/sum
            const contribution = value.map((n,j)=>{
              output[j] += weight*n
              return weight*n
            })
            return [words[i], (weight*100).toFixed(1)+'%', '['+value.join(', ')+']', pair(contribution)]
          })
          return text(28, 29, 'Position', 22, '#202238', 650, 'start')
            + text(208, 29, 'Share', 22)
            + text(348, 29, 'Value', 22)
            + text(516, 29, 'Contribution', 22)
            + line(25, 42, 613, 42, '#e6ddff', 2)
            + rows.map(([word, share, value, contribution], i) => {
              const y = 73 + 45 * i
              const ink = i === 3 ? '#00796e' : '#6746ce'
              return text(28, y, word, 23, ink, 650, 'start')
                + rect(162,y+5,92,5,'#ede9fa',2)
                + rect(162,y+5,92*scores[i]/sum,5,ink,2)
                + text(208, y, share, 22, ink)
                + text(279, y, '×', 22)
                + text(348, y, value, 22, ink)
                + arrow(412, y - 7, 446, y - 7, '#6746ce', 2)
                + text(516, y, contribution, 22, ink)
                + rect(454,y+5,62*(i===0?1:i===3?2:0)*scores[i]/sum,5,ink,2)
                + rect(454,y+11,62*(i===1?2:0)*scores[i]/sum,5,'#235cb4',2)
            }).join('')
            + line(388, 228, 612, 228, '#00796e', 2)
            + rect(388, 239, 225, 40, '#c8f2e6', 8)
            + text(500, 267, pair(output), 25, '#00796e')
            + text(28, 266, 'Mixed row for “make”', 23, '#202238', 650, 'start')
        },
        readout: v => {
          const total = 1+Math.E+Math.exp(.5)+Math.exp(v)
          return 'The new row is ['+((1+2*Math.exp(v))/total).toFixed(2)+', '+(2*Math.E/total).toFixed(2)+']. “More” gets '+(100*Math.exp(.5)/total).toFixed(1)+'% but carries [0, 0].'
        },
        note: "Invented values. The short upper bars show the first coordinate’s contribution and the blue bars show the second. The total uses unrounded values."
      },
      after: "Other queries, such as “voting,” build their own mixtures from the same input rows. Every query can finish its calculation before the next layer replaces any of those rows."
    },
    {
      heading: "How do heads rejoin?",
      text: "One **head**, a single set of rules for comparing and mixing word clues, has produced a new row for “make.” A second head learns its own rules. It can bring a different clue into the same word’s row. In our small drawing the first head brings 1.4 from “difficult” at 70% × 2. The second brings 1.0. Put the entries side by side, [1.4, 1.0], and apply a learned **output projection**. Combining them with [1, 1] gives 2.4 in this toy coordinate. The base Transformer instead joins eight 64-entry outputs and projects them back into the model’s 512-entry width.",
      figure: {
        alt: 'Two attention heads connect make to different words and produce separate rows. The rows are joined, then mixed.',
        h: 245, label:'Share on “difficult” in head 1 (%)',min:0,max:100,step:10,value:70,
        readout:v=>'Use a value of 2 for “difficult” and 0 for the other words. Head 1 returns '+(2*v/100).toFixed(1)+'. Head 2 stays at 1. Adding the two coordinates gives '+(1+2*v/100).toFixed(1)+'.',
        draw: (v, g) => {
          const {text, tag, rect, path, arrow} = g
          return text(140, 29, 'Head 1', 24, '#6746ce') + text(500, 29, 'Head 2', 24, '#00796e')
            + path('M67 84Q140 12 214 84', '#6746ce', v/10)
            + path('M430 84Q500 12 567 84', '#00796e', 4)
            + text(61, 110, 'make', 22, '#6746ce') + text(215, 110, 'difficult', 22, '#6746ce')
            + text(430, 110, 'make', 22, '#00796e') + text(567, 110, 'laws', 22, '#00796e')
            + arrow(144, 120, 216, 149, '#6746ce', 3)
            + arrow(500, 120, 414, 149, '#00796e', 3)
            + rect(223, 134, 96, 30, '#e6ddff', 4) + rect(322, 134, 90, 30, '#c8f2e6', 4)
            + text(271,156,(2*v/100).toFixed(1),20,'#4935a0')+text(367,156,'1.0',20,'#00796e')
            + text(320, 193, 'Join the head outputs', 23)
            + arrow(320, 200, 320, 217)
            + rect(267, 220, 106, 17, '#dceaff', 4)+rect(267,220,106*(1+v/50)/3,17,'#285db5',4)
            + text(390, 236, 'One output entry', 21, '#285db5', 650, 'start')
        },
        note: "An invented two-head example. The heads read the same positions. Only the first head’s share on “difficult” changes."
      },
      aside: {
        title: 'How do the rows become a single matrix calculation?',
        formula: 'Attention(Q, K, V) = softmax(QKᵀ / √dₖ) V',
        body: "Put all queries in Q and all keys in K; QKᵀ gives a matrix with one match per query–key pair. Scale each match, normalize across each row’s eligible keys, then multiply by V. The last multiplication adds the values in those proportions. Each head repeats that operation with different projected rows.",
        ref: 'Equation 1 and Section 3.2.2'
      }
    },
    {
      heading: "Where does the old row go?",
      text: "The mixed row carries new information. Add it to the incoming row for the same position before normalizing. That **residual connection** gives earlier features a direct path through the block. To normalize the row, find its average and subtract it from every entry. Rescale those differences using how spread out the entries are. The block can also learn how much to stretch and shift each entry before the next step.\nThe **feed-forward network** works independently at each position on the result. It can change features inside “make” after attention has mixed in clues from “difficult.” A second residual addition and normalization completes the original encoder block.",
      figure: {
        alt: 'Each encoder block adds a shortcut around attention and around the feed-forward step. The diagram labels the two normalizations.',
        h: 262, label:'Operation in the block',min:1,max:4,value:1,
        readout:v=>['Collect context from other rows. Save the input for the shortcut.','Add the saved row and normalize. This gives the next sublayer its input.','Apply the same feed-forward function to each row separately. Save this sublayer’s input too.','Add the second shortcut and normalize. The output has the same width as the original input.'][v-1],
        draw: (v, g) => {
          const {text, tag, line, path, arrow} = g
          return text(105, 44, 'Input rows', 23)
            + arrow(169, 43, 211, 43)
            + tag(305, 43, 'Self-attention', '#e6ddff', '#4935a0', 171, 45, 22)
            + arrow(397, 43, 449, 43, '#6746ce')
            + tag(531, 43, 'Add & norm', '#c8f2e6', '#00796e', 151, 45, 22)
            + path('M169 43 V87 H531 V68', '#6746ce', 2.5)
            + text(318, 113, 'Input shortcut', 22, '#6746ce')
            + path('M608 43 H625 V132 H106 V163 H174', '#285db5', 2.5)
            + arrow(174, 163, 205, 163, '#285db5', 2.5)
            + tag(307, 163, 'Feed-forward', '#dceaff', '#285db5', 192, 45, 22)
            + arrow(407, 163, 449, 163, '#285db5')
            + tag(531, 163, 'Add & norm', '#c8f2e6', '#00796e', 151, 45, 22)
            + path('M171 163 V204 H471 V188', '#285db5', 2.5)
            + text(318, 231, 'Second shortcut', 22, '#285db5')
            + arrow(531, 188, 531, 232, '#00796e')
            + text(531, 253, 'To next block', 22, '#00796e')
            + g.rect([212,448,203,448][v-1],v<=2?13:133,[186,167,208,167][v-1],60,'none',14,'#6746ce',4)
        },
        note: "Figure 1 opened into two operations. Follow the shortcuts around attention and the feed-forward network to their separate additions."
      },
      after: "The paper stacks six encoder blocks. The next block reads the rows changed by the previous one. Only after the last block does the encoder hand its completed English rows to the decoder."
    },
    {
      heading: "Where can the decoder look next?",
      text: "Pause after “machen.” The decoder first gathers clues from the German words that are already in the draft. It hides later German positions, which is why this is called **masked self-attention**. That row supplies the query in **cross-attention**. The English encoder rows supply the keys and values, and every English position is eligible. The block then applies a feed-forward operation. Each of these three operations has its own residual connection and normalization, and the original stacks six decoder blocks.",
      figure: {
        alt: 'The entire English source is visible while the German decoder grows its prefix and predicts one new word.',
        label: 'German words already written', min: 0, max: 5, step: 1, value: 3,
        h: 226,
        draw: (v, g) => {
          const { text, rect, path, arrow } = g
          const source = ['New', 'laws', 'make', 'voting', 'more', 'difficult']
          const target = ['Neue', 'Gesetze', 'machen', 'das', 'Wählen', 'schwieriger']
          const xs = [58, 158, 268, 366, 462, 573]
          const sourceWidths = [72, 76, 82, 91, 78, 108]
          const targetWidths = [78, 105, 106, 68, 98, 116]
          return text(16, 31, 'English source', 23, '#285db5', 650, 'start')
            + source.map((word, i) => {
              const x = xs[i]
              return rect(x - sourceWidths[i] / 2, 46, sourceWidths[i], 45, '#dceaff', 9)
                + text(x, 76, word, 22, '#285db5')
                + path('M' + x + ' 92 Q' + x + ' 115 ' + xs[v] + ' 130', '#285db5', 2)
            }).join('')
            + arrow(xs[v], 129, xs[v], 149, '#285db5', 2.5)
            + target.map((word, i) => {
              const x = xs[i]
              return rect(x - targetWidths[i] / 2, 154, targetWidths[i], 45, i === v ? '#6746ce' : i < v ? '#e6ddff' : '#f3f2f7', 8)
                + text(x, 184, i <= v ? word : '·', 21, i === v ? '#fff' : '#6746ce')
            }).join('')
        },
        readout: v => 'Next word in this example · ' + ['Neue', 'Gesetze', 'machen', 'das', 'Wählen', 'schwieriger'][v],
        note: "Toy inference trace for Figure 1. Blue links run to source positions. Purple marks the next German token, which is outside the current prefix."
      },
      after: "When writing a new translation, the program starts with just a sign that means “begin.” Each choice makes the German draft one piece longer. The same English rows stay available."
    },
    {
      heading: "Can we practice all predictions together?",
      text: "At training time we have the reference translation. Put a beginning marker before it and shift the inputs by one place relative to the targets. The row at the beginning marker predicts “Neue.” The row at “machen” predicts “das.” Without a mask, the “machen” row could reach the “das” input lying one column over and give itself the answer.\nCount the visible positions in the drawing. A row may use what lies on or to the left of its diagonal. Cross-attention still has access to the English sentence.",
      figure: {
        alt: 'A triangular attention mask allows each position to read German input tokens up to itself but hides later inputs.',
        label: 'Prediction row', min: 1, max: 4, step: 1, value: 4,
        h: 281,
        draw: (v, g) => {
          const {text, rect, line, path} = g
          const inputs = ['Start', 'Neue', 'Gesetze', 'machen']
          const outputs = ['Neue', 'Gesetze', 'machen', 'das']
          return text(396, 29, 'German inputs', 23, '#6746ce')
            + text(30, 71, 'Predict', 22, '#202238', 650, 'start')
            + inputs.map((word, i) => text(216 + i * 116, 71, word, 22, '#6746ce')).join('')
            + line(28, 82, 603, 82, '#e6ddff', 2)
            + outputs.map((word, i) => {
              const y = 92 + 45 * i
              const color = i + 1 === v ? '#6746ce' : '#555571'
              return text(30, y + 27, word, 23, color, 650, 'start')
                + inputs.map((_, j) => {
                  const x = 167 + j * 116
                  return rect(x, y, 98, 35, j <= i ? (i + 1 === v ? '#6746ce' : '#e6ddff') : '#f3f2f7', 6)
                    + (j <= i ? path('M' + (x + 42) + ' ' + (y + 17) + 'l5 5 10-11', i + 1 === v ? '#fff' : '#6746ce', 3)
                      : path('M' + (x + 44) + ' ' + (y + 13) + 'l9 9m0-9-9 9', '#8c879e', 2))
                }).join('')
            }).join('')
        },
        readout: v => ['Predict “Neue” from the start marker.', 'Predict “Gesetze” after “Neue”.', 'Predict “machen” after “Neue Gesetze”.', 'Predict “das” after “Neue Gesetze machen”.'][v - 1],
        note: "First four target input positions from the invented translation. A blocked slot has zero softmax weight."
      },
      after: "In the calculation a blocked German position gets a score of −∞, which gives it a share of zero. During practice we can calculate all the rows together, since each can only use the part of the draft it would have at that step."
    },
    {
      heading: "Why is “das” the next choice?",
      text: "Take the decoder’s output row after “machen.” A learned projection gives one **logit**, or score, for each vocabulary item. With only “das,” “den” and “der” in a toy vocabulary and scores 2, 1 and 0, repeat the softmax calculation from step 5. First get e² ≈ 7.39, e¹ ≈ 2.72 and e⁰ = 1. Then divide each by their total, 11.11, to get chances of about 67%, 24% and 9%. Here the shares are for words the program could write next. Earlier, each share told us how much clue to take from a word the program had already read.\nPicking the top choice would give “das.” The paper uses **beam search** at translation time, keeping several prefixes alive in case a lower-ranked first choice leads to a stronger continuation.",
      figure: {
        alt: 'A decoder row becomes three candidate logits and then three output probabilities. Increasing the das logit makes it more likely.',
        label: 'Output logit for “das”', min: -1, max: 4, step: 0.5, value: 2,
        h: 222,
        draw: (v, g) => {
          const {text, rect, line} = g
          const scores = [v, 1, 0]
          const total = scores.reduce((a, n) => a + Math.exp(n), 0)
          const words = ['das', 'den', 'der']
          return text(28, 31, 'Token', 23, '#202238', 650, 'start') + text(171, 31, 'Logit', 23)
            + text(263, 31, 'Probability', 23, '#202238', 650, 'start')
            + line(28, 44, 611, 44, '#e6ddff', 2)
            + scores.map((n, i) => {
              const y = 76 + 51 * i, p = Math.exp(n) / total
              const ink = i === 0 ? '#00796e' : '#6746ce'
              return text(28, y + 8, words[i], 23, ink, 650, 'start')
                + text(171, y + 8, n, 23, ink)
                + rect(261, y - 8, 273 * p, 24, i === 0 ? '#c8f2e6' : '#e6ddff', 5)
                + text(270 + 273 * p, y + 10, (p * 100).toFixed(1) + '%', 22, ink, 650, 'start')
            }).join('')
        },
        readout: v => {
          const p = Math.exp(v) / (Math.exp(v) + Math.exp(1) + 1)
          return '“Das” gets ' + (p * 100).toFixed(1) + '% probability.' + (v === 1 ? ' It ties “den.”' : v > 1 ? ' It ranks first.' : ' “Den” ranks first.')
        },
        note: "Invented logits and a three-token vocabulary. Vary one logit to change how all possible next tokens share the total."
      },
      after: "To train this step the paper gives “das” most of the target probability and leaves some for other options. That is label smoothing. The program compares those target chances with its own guesses. The resulting penalty gives both parts of the translator a number to reduce with practice.",
      aside: {
        title: 'See the one-token shift',
        body: "Shifting the training input lets a row ending in “machen” predict “das,” then the row ending in “das” predict “Wählen.” Each prediction uses its own masked row even though the inputs are packed into the same example.",
        ref: 'Sections 3.1, 3.4 and 6.1'
      }
    },
    {
      heading: "What did the benchmark measure?",
      text: "In Table 2, the big Transformer scored 28.4 BLEU on WMT 2014 English-to-German. The ConvS2S ensemble scored 26.36, a gap of 2.04 BLEU points. BLEU compares sequences in the system’s output with human reference translations. You could mistranslate a word that changes the sense and still match much of the reference, so one sentence needs a different check.\nShort paths between English positions helped make training parallelizable. Table 1 shows the cost of those paths: every encoder position compares with every other. If a sentence doubles in length, how many more pair scores must a full-attention head calculate?",
      after: "Twice as many queries each see twice as many keys, giving roughly four times as many pairs. The decoder can also practice rows in parallel, but writing an unknown translation still advances one token at a time.",
      figure: {
        alt: 'Three results on the English-to-German test show 26.36 BLEU for ConvS2S, 27.3 for base Transformer and 28.4 for big Transformer.',
        h: 266, label:'Translation system',min:1,max:3,value:3,
        readout:v=>['The ensemble sets a comparison score of 26.36 BLEU.','The base Transformer scores 27.3, a gain of 0.94 BLEU over the ensemble.','The large model gains 2.04 BLEU over the ensemble and 1.1 over the base model. These are point differences.'][v-1],
        draw: (v, g) => {
          const { text, rect, line } = g
          const rows = [['ConvS2S ensemble', 26.36, '#dceaff', '#285db5'], ['Transformer base', 27.3, '#e6ddff', '#6746ce'], ['Transformer big', 28.4, '#c8f2e6', '#00796e']]
          const start = 250
          return [0, 10, 20, 30].map(n => line(start + n * 10.3, 35, start + n * 10.3, 192, '#e6ddff', 2)
            + text(start + n * 10.3, 219, n, 21)).join('')
            + rows.map(([name, score, fill, ink], i) => {
              const y = 63 + 53 * i
              return text(24, y + 8, name, 23, '#202238', 600, 'start')
                + rect(start, y - 13, 10.3 * score, 26, fill, 4, i===v-1?ink:'none',3)+ (i===v-1?g.circle(start+10.3*score,y,5,ink):'')
                + text(start + 10.3 * score + 9, y + 8, score, 22, ink, 700, 'start')
            }).join('')
            + text(559, 252, 'BLEU', 21)
        },
        note: "Reported WMT 2014 English-to-German values from Table 2. The bars measure translation overlap rather than the correctness of any individual example."
      }
    }
  ],
  takeaway: "One attention head turns word matches into shares, then mixes word clues in those proportions. The decoder uses the resulting English descriptions as it adds one German word at a time.",
  check: {
    question: "While “das” is being predicted, can the decoder use “Wählen”? Can it use “voting”? Then suppose the prefix already ends in “das.” What changes?",
    answer: "At the first step, German self-attention can use the prefix through “machen.” It cannot reach the later “Wählen” position. “Voting” is on the finished English side, so cross-attention can read its encoder row. At the next step “das” has joined the German prefix and helps predict “Wählen.” During training, opening that position one step too soon would let the model see the target it is meant to predict."
  }
}
