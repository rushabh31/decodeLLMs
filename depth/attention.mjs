// Page numbers follow the December 2017 v5 PDF. See docs/TRANSFORMER-AUDIT.md.
export default [
  {
    heading: 'What did attention replace?',
    ref: '§§1–2, 4 · Table 1',
    page: 6,
    text: "Insert a long description between “make” and “difficult.” A recurrent encoder must relay the early word through each intervening state. A local convolution can update all positions at once but reaches only one window per layer. ConvS2S uses that pattern, while ByteNet spaces the convolution taps farther apart to lengthen the reach. With full self-attention, a query at “make” can directly compare with the key at “difficult” in just one layer.\nEarlier translation systems already used attention to connect source and target. Self-attention also appeared in reading and summarization, and memory networks used repeated queries over stored facts. The Transformer applies attention both within each sequence and across them, replacing the recurrent and convolutional routes inside the translator.",
    figure: {
      h: 240, label: 'Positions in the sequence', min: 3, max: 12, step: 1, value: 6,
      alt: 'A recurrent chain links the endpoints through each intervening position. Below it, full self-attention has a direct link between the same two endpoints.',
      draw: (v,g) => {
        const {text, circle, arrow, path} = g
        const dx = 526/(v-1)
        const row = (y,chain) => Array.from({length:v},(_,i)=>{
          const x = 57+i*dx
          const end = i===0||i===v-1
          return (chain&&i?arrow(x-dx+17,y,x-17,y,'#285db5',2.6):'')
            +circle(x,y,14,end?(chain?'#285db5':'#6141c8'):(chain?'#c5dcff':'#e6ddff'))
        }).join('')
        return text(38,30,'Recurrent chain',24,'#285db5',600,'start')
          +text(602,30,(v-1)+' links',23,'#285db5',600,'end')+row(70,true)
          +text(38,121,'Full self-attention',24,'#6141c8',600,'start')
          +text(602,121,'1 link',23,'#6141c8',600,'end')
          +path('M57 184Q320 102 583 184M570 170L583 184 563 189','#6141c8',3)
          +row(206,false)
      },
      readout: v => 'Across '+v+' positions, the chain needs '+(v-1)+' links. One full attention head scores '+(v*v)+' pairs, including each position with itself.',
      note: 'A schematic of possible information routes. Only one direct link is drawn. The number of links along a route and the total amount of work are different measures.'
    },
    table: [
      ['Layer', 'Work per layer', 'Longest path'],
      ['Full attention','n² × d','Constant'],
      ['Recurrence','n × d²','Order n'],
      ['Dilated convolution','k × n × d²','Order logₖ n'],
      ['Local attention','r × n × d','Order n/r']
    ],
    after: "In Table 1, n is length, d is row width, k is convolution width and r is the size of a restricted attention window. Compare the cost per layer and the number of sequential operations as separate quantities. Recurrence needs order n sequential steps. Contiguous convolution can operate in parallel within a layer, but needs order n/k layers to span the sentence. A separable convolution costs order knd + nd² by separating spatial and channel mixing.\nFor n smaller than d, full pair mixing of order n²d can be cheaper than the recurrence’s nd² term. Doubling n quadruples the number of attention scores, without making the projections or feed-forward layers free. Restricting the window would trade this expense for a longer path between distant positions. The decoder still writes unknown target tokens in order."
  },
  {
    heading: 'Why divide by eight before mixing?',
    ref: '§3.2.1 · Figure 2, Equation 1, note 4',
    page: 4,
    text: "Keep the query for “make” and imagine only two keys. A raw score of 8 against 0 makes a ratio of e⁸ to 1. The first weight is 0.999665. Add one to the first score and it reaches 0.999877. The change is about 0.021 percentage points. A training signal that passes through those almost flat shares can have little leverage.\nDivide the raw scores by 8 before softmax. The first score now moves from 1 to 1.125, with the other score still zero. The first share moves from about 73.11% to 75.49%. The score ranking stays put while the shares retain room to change.\nWhy scale by 8 in the original head? Note 4 supposes that the products in a dot product are independent, mean zero and variance one, using independent unit-variance, zero-mean query and key coordinates. The sum of 64 products has variance 64 and standard deviation 8. Dividing the sum by 8 then makes its spread one under these assumptions. The main drawing’s key width is two, so its divisor is √2.",
    table: [
      ['Two input scores','First weight','After adding 1 to the first raw score'],
      ['8 and 0, unscaled','99.97%','99.99%'],
      ['8 and 0, divided by 8','73.11%','75.49%']
    ],
    after: 'Check the scaled case. The first key gets exp(1) ÷ (exp(1) + exp(0)), about 73.1%. The scores in both examples are invented. The independence argument motivates the √dₖ divisor in Equation 1, where dₖ is the number of key coordinates. Training can produce correlated coordinates.\nA different scoring rule, **additive attention**, sends each query and key through a small learned network. The dot product has a practical advantage. One optimized matrix multiplication can score many pairs. Scaling preserves that advantage while reducing the risk that one score takes nearly all the weight.'
  },
  {
    heading: 'Where do all eight heads fit?',
    ref: '§§3.1–3.2.3 · Figures 1–2',
    page: 5,
    text: "On a sheet of paper write one row for each word in the English sentence. With 512 coordinates in each, the starting rectangle has shape 6 × 512. One head multiplies it by three separate learned 512 × 64 matrices. That produces three rectangles of shape 6 × 64. They contain queries, keys and values for the same six positions. A longer sentence adds rows and leaves the projection widths alone.\nEvery query makes a dot product with every key. Now the rectangle is 6 × 6, one row of scores per query. Divide by 8 and apply softmax across each row. Multiply this 6 × 6 array by the 6 × 64 values. Each row of six weights returns a fresh row of 64 entries.\nZoom into an invented two-entry projection. Start at [1, 2]. For a first column [0, 1], the dot product is 1 × 0 + 2 × 1 = 2. The column [2, −1] gives 0. Together the columns yield [2, 0] for this projection. Read across the key and value matrices to make their two output entries the same way.",
    table: [
      ['One head', 'Score grid', 'Allowed keys per query'],
      ['Encoder, 6 words','6 × 6','All 6 source words'],
      ['Decoder, start + 3 words','4 × 4','1, then 2, 3, 4'],
      ['Cross-attention','4 × 6','All 6 source words']
    ],
    after: "With four German input positions and the same six English source positions, cross-attention produces a 4 × 6 score grid. The four query rows are German; the six key and value rows are English. German self-attention has a separate 4 × 4 grid with its upper triangle blocked before softmax. The diagonal is safe when predicting the next token because the input is shifted.\nEight heads each produce a distinct set of 64-number mixtures and concatenate their outputs into 512 coordinates per position. A learned 512 × 512 output projection combines those mixtures. The paper writes this as MultiHead = Concat(head₁, …, head₈) Wᴼ. Projecting separately into narrow heads keeps the leading arithmetic comparable to using one 512-wide head, while allowing separate sets of attention weights."
  },
  {
    heading: 'What happens inside the other half of the block?',
    ref: '§§3.1, 3.3 · Equation 2',
    page: 5,
    text: "After attention, leave the five other rows unchanged and open the row for “make.” The feed-forward part acts on that single row. In the base model it expands 512 features to 2,048, sets negative intermediate entries to zero and projects the result back to width 512. Equation 2 gives FFN(x) = max(0, xW₁ + b₁)W₂ + b₂. The same matrices and biases are reused at every position within this layer. The next layer has its own parameters.\nFor the invented two-entry input [2, 1], follow the three intermediate values. One is negative and ReLU switches it off. Without the nonlinearity two affine transformations could fold into one. Slide the first coordinate and watch where that channel crosses zero.",
    table: [
      ['Operation','Toy calculation','Result'],
      ['Expand','[2 + 1, 1 − 2, 2 × 2]','[3, −1, 4]'],
      ['Apply ReLU','Keep positive entries','[3, 0, 4]'],
      ['Project back','[3 − 0, 4 − 3]','[3, 1]'],
      ['Add shortcut','[2, 1] + [3, 1]','[5, 2]']
    ],
    after: "Outside the FFN, add its output to the earlier row, then apply layer normalization. Take the invented sum [5, 2], with mean 3.5. The centered row is [1.5, −1.5]. Dividing by its standard deviation of 1.5 gives [1, −1] before the learned scales and shifts, ignoring the small numerical safeguard. The shortcut can be added only because the update returned to the original row width."
  },
  {
    heading: 'How can a word keep track of its position?',
    ref: '§§3.4–3.5 · Position equations',
    page: 6,
    text: "The encoder and decoder share an embedding table with the output projection. The lookup for “make” is scaled by √512 in the base model before adding its position row. Each position has pairs of sine and cosine coordinates. At index p, pair i uses angle p ÷ 10000^(2i/512). Pair zero turns one radian per step. Pair 64 turns at one tenth that rate because 10000^(128/512) is 10. The third word has p = 2, so the first pair contributes [sin(2), cos(2)] ≈ [0.91, −0.42].\nMove the position ahead and watch both hands rotate. A fast hand can nearly complete a turn while the slower one has moved only a little. Different pairs make that same position visible at several scales.",
    figure: {
      h: 270, label: 'Position index, starting at zero', min: 0, max: 24, step: 1, value: 6,
      alt: 'Two hands rotate through angles p and p divided by ten. The horizontal and vertical projections report cosine and sine for each position.',
      draw: (p,g) => {
        const {text,circle,arrow,line} = g
        const dial = (cx,d,ink,i) => {
          const a=p/d, x=cx+72*Math.cos(a), y=129-72*Math.sin(a)
          return text(cx,30,'Pair '+i+'  ·  '+(d===1?'p':'p / '+d),24,ink)
            +circle(cx,129,72,'#faf9ff','#bcb6dc',2)
            +line(cx-80,129,cx+80,129,'#ada9c3',1.7)
            +line(cx,49,cx,209,'#ada9c3',1.7)
            +line(x,y,x,129,ink,2)+line(x,y,cx,y,ink,2)
            +arrow(cx,129,x,y,ink,4)+circle(cx,129,5,ink)+circle(x,y,5,ink)
            +text(cx,249,'['+Math.sin(a).toFixed(2)+', '+Math.cos(a).toFixed(2)+']',26,ink)
        }
        return dial(163,1,'#6141c8',0)+dial(477,10,'#00796e',64)
      },
      readout: p => 'At index '+p+', pair 0 turns through '+p+' radians. Pair 64 turns through '+(p/10).toFixed(1)+' radians. Each row lists sine first, then cosine.',
      note: "Two of the base model’s 256 position pairs from §3.5. One rotation is about 6.28 radians. The faster first pair and slower later pair change together as the position advances."
    },
    table: [
      ['Pair, starting at 0','Radians per position','Positions per full turn'],
      ['0','1','6.28'],
      ['64','0.1','62.83'],
      ['128','0.01','628.32'],
      ['192','0.001','6,283.19'],
      ['255','About 0.000104','60,611.48']
    ],
    after: "Adding a fixed relative offset rotates every pair by a fixed angle for that pair. The identity sin(a + b) = sin(a) cos(b) + cos(a) sin(b) shows that the old coordinates can be mixed linearly to obtain the new coordinate when b is fixed. The researchers suggested that this could make relative locations easier to learn and might help beyond training lengths. Table 3 compares fixed and learned position rows on translation but does not test the length extrapolation claim directly."
  },
  {
    heading: 'How did they train on millions of sentences?',
    ref: '§§5.1–5.3 · Equation 3',
    page: 7,
    text: "Our worked sentence uses one token per word. The WMT 2014 English–German training data had about 4.5 million pairs, with a shared byte-pair vocabulary of roughly 37,000 pieces. Byte-pair encoding merges frequent neighboring pieces, so rare words can use combinations of pieces seen more often. For English–French the paper describes 36 million sentences and 32,000 word pieces. Batches grouped pairs of similar lengths to limit padding. One update saw about 25,000 source and 25,000 target tokens.\nThe learning rate in Equation 3 first grows and then falls. At step t, take the smaller of t/(4000√4000) and 1/√t, divide it by the square root of model width, and use it to scale the update. At t = 4,000 the two branches meet. At t = 16,000 the selected inverse-square-root term is half as large.",
    figure: {
      h: 278, label: 'Training step, in thousands', min: 1, max: 32, step: 1, value: 4,
      alt: 'The base learning rate climbs in a straight line to step 4,000 and then falls along an inverse square root curve.',
      draw: (v,g) => {
        const {text,rect,line,path,circle}=g
        const x=k=>81+16*k, y=k=>219-150*(k<=4?k/4:Math.sqrt(4/k))
        const curve=Array.from({length:129},(_,i)=>(i?'L':'M')+x(i/4)+' '+y(i/4)).join(' ')
        return text(26,30,'Learning rate × 1,000',22,'#202238',600,'start')
          +rect(81,50,64,169,'#eee8ff',0)
          +line(81,219,599,219)+line(81,50,81,219)
          +text(65,76,'0.7',21,'#61667a',600,'end')+text(65,226,'0',21,'#61667a',600,'end')
          +[4,8,16,24,32].map(k=>text(x(k),252,k+'k',22)).join('')
          +text(328,80,'Peak at step 4,000',23,'#6141c8')
          +path('M216 76L160 70','#a48ce4',2)
          +path(curve,'#6141c8',4)
          +line(x(v),y(v),x(v),219,'#00796e',3)+circle(x(v),y(v),9,'#00796e','#fff',2)
      },
      readout: v => {
        const t=v*1000
        const rate=Math.min(t**(-.5),t*4000**(-1.5))/Math.sqrt(512)
        return 'Step '+t.toLocaleString('en-US')+' uses a learning rate of '+rate.toFixed(7)+'.'
      },
      note: 'The first 32,000 updates of the base schedule, calculated from Equation 3. The colored region covers the warmup. The curve continues beyond the chart.'
    },
    after: "Adam keeps running averages of the gradients and their squares. This makes equally scheduled updates differ across weights. The authors use decay parameters 0.9 and 0.98 with 10⁻⁹ as a small denominator safeguard. The slider traces the scheduled rate, one factor in the actual step."
  },
  {
    heading: 'Why train the model to leave room for doubt?',
    ref: '§§5.2, 5.4 · Table 3(D)',
    page: 7,
    text: "Train a toy vocabulary of “das,” “den” and “der.” For the correct “das,” use targets [0.90, 0.05, 0.05], an example of **label smoothing** at 0.1. The cross-entropy takes minus the log of each predicted probability weighted by its target. If the model squeezes nearly all probability onto “das,” it assigns only 0.005 to each other word at the 99% setting. Their two losses alone total 0.10 × −ln(0.005) ≈ 0.53. At a prediction of 90%, the target and prediction distributions match and this smoothed objective reaches its minimum.\nThe authors use smoothing 0.1 in the real model. Table 3(D) reports that removing smoothing moves development perplexity from 4.92 down to 4.67, while BLEU also drops from 25.8 to 25.3. Perplexity rewards probability on reference tokens. BLEU judges overlap of completed translations.",
    table: [
      ['Prediction for the three words','Cost with one answer','Cost with smoothing'],
      ['[0.90, 0.05, 0.05]','0.105','0.394'],
      ['[0.99, 0.005, 0.005]','0.010','0.539']
    ],
    after: "The base model also uses dropout 0.1. During training it drops entries from the sum of embeddings and position vectors and from the sublayer output before residual addition and normalization. Gradients can then reward features that still help when some signals are absent."
  },
  {
    heading: 'Can the second choice become the best translation?',
    ref: '§6.1 · Inference settings',
    page: 8,
    text: "Retain two candidate continuations after “Neue Gesetze machen.” “Das” begins with probability 0.60 and “die” with 0.40. A greedy decoder commits to “das.” In the invented exercise “Wählen” then has probability 0.40, giving “das Wählen” joint probability 0.24. Try giving “Wahl” probability 0.75 after “die.” Its path scores 0.40 × 0.75 = 0.30, which wins if both prefixes survived. **Beam search** can keep that alternative. With a finite beam, a later winner can still disappear early.",
    figure: {
      h: 274, label: 'Chance of “Wahl” after “die” (%)', min: 10, max: 90, step: 5, value: 75,
      alt: 'Two branches start at machen. The das branch ends with Wählen. The die branch ends with Wahl. Arrow width reflects the second probability. The bars compare the products of both probabilities on a shared zero to 40 percent scale.',
      draw: (v,g) => {
        const {text,tag,arrow,path}=g
        const branch=(y,first,second,p1,p2,ink,fill)=>{
          const prob = (p1*p2/100).toFixed(0)+'%'
          return path('M134 135 Q147 '+y+' 190 '+y,ink,2.6)
            +text(159,y+(y<135?-27:42),p1+'%',22,ink)
            +tag(233,y,first,fill,ink,78,50,24)
            +arrow(279,y,354,y,ink,1+p2/15)
            +text(316,y-15,p2+'%',22,ink)
            +tag(422,y,second,fill,ink,126,50,23)
            +text(556,y+8,prob,27,ink,800)
            +g.rect(502,y+20,112,9,'#eceaf5',4)+g.rect(502,y+20,112*p1*p2/4000,9,ink,4)
        }
        return tag(72,135,'machen','#f1effa','#202238',119,50,23)
          +branch(66,'das','Wählen',60,40,'#6141c8','#e6ddff')
          +branch(200,'die','Wahl',40,v,'#00796e','#c8f2e6')
          +text(556,142,'Path score',22)
      },
      readout: v => '“Das Wählen” has 24%. “Die Wahl” has '+(v*.4).toFixed(0)+'%. '+(v===60?'They tie.':v>60?'The second path leads.':'The first path leads.'),
      note: 'Two selected continuations with invented probabilities. Other possible second words are omitted. We compare equal lengths so both receive the same length adjustment.'
    },
    after: "The paper tunes decoding on development data: beam four, length-penalty strength 0.6 and a ceiling of input length plus 50 except when stopping earlier. It averages the final five base checkpoints, taken ten minutes apart, or the final twenty big checkpoints before inference. This gives one model per averaged checkpoint set rather than rerunning an ensemble of saved models."
  },
  {
    heading: 'How much computation bought that improvement?',
    ref: '§§5.2, 6.1 · Table 2, note 5',
    page: 8,
    text: "The authors trained both Transformer configurations with eight P100s on one machine. Base reached 100,000 updates in about 12 hours at roughly 0.4 seconds per update. Big took about a second per step and 3.5 days for 300,000 updates. Table 2 assigns 9.5 trillion sustained floating-point operations per GPU-second. Multiplying base’s 43,200 seconds by 8 and by 9.5 trillion yields about 3.3 × 10¹⁸ operations. Big is estimated at 2.3 × 10¹⁹. That is training work, separate from serving translations.",
    table: [
      ['System on newstest2014','German BLEU','French BLEU'],
      ['ByteNet','23.75','—'],
      ['Deep-Att + PosUnk','—','39.2'],
      ['GNMT + RL','24.6','39.92'],
      ['ConvS2S','25.16','40.46'],
      ['Mixture of experts','26.03','40.56'],
      ['Deep-Att + PosUnk ensemble','—','40.4'],
      ['GNMT + RL ensemble','26.30','41.16'],
      ['ConvS2S ensemble','26.36','41.29'],
      ['Transformer base','27.3','38.1'],
      ['Transformer big','28.4','41.8']
    ],
    after: "Both BLEU columns translate from English. BLEU measures matching reference word sequences and penalizes overly short outputs. On German, big’s 28.4 beats the ConvS2S ensemble’s 26.36 by 2.04 with about 30% of its estimated 7.7 × 10¹⁹ operations. An ensemble combines outputs from multiple trained models and these systems differ in more than architecture. A dash indicates missing evidence in that table.\nThe linked version gives 41.8 French BLEU in Table 2 and the abstract, and 41.0 in §6.1. Our table uses 41.8 from Table 2. Both values beat the earlier single-model score of 40.56. Only 41.8 exceeds the 41.29 ensemble. The big configurations use dropout 0.1 for French and 0.3 for German."
  },
  {
    heading: 'Was eight the right number of heads?',
    ref: '§6.2 · Table 3, groups A–E',
    page: 9,
    text: "Study heads with the Table 3 English–German development comparison on newstest2013. Beam settings are held fixed and checkpoints are not averaged. The base there scores 25.8 BLEU rather than its 27.3 test score. In group A, split the same 512-wide representation among heads. Four get 128 coordinates each, sixteen get 32. Comparable leading arithmetic now gives different numbers of independent mixtures. Read the reported BLEU against the tested widths before comparing other groups.",
    table: [
      ['Change from base','Settings','Development BLEU'],
      ['A · Heads','1 / 4 / 8 / 16 / 32','24.9 / 25.5 / 25.8 / 25.8 / 25.4'],
      ['B · Key width','16 / 32 / 64','25.1 / 25.4 / 25.8'],
      ['C · Layers per stack','2 / 4 / 6 / 8','23.7 / 25.3 / 25.8 / 25.5'],
      ['C · Model width','256 / 512 / 1,024','24.5 / 25.8 / 26.0'],
      ['C · Inner width','1,024 / 2,048 / 4,096','25.4 / 25.8 / 26.2'],
      ['D · Dropout','0 / 0.1 / 0.2','24.6 / 25.8 / 25.5'],
      ['D · Smoothing','0 / 0.1 / 0.2','25.3 / 25.8 / 25.7'],
      ['E · Position rows','Fixed / learned','25.8 / 25.7']
    ],
    after: "One head trails the highest score by 0.9 BLEU. Eight and sixteen heads tie at the table precision. Group B instead keeps the head count and value width fixed, and shows scores falling as matching keys narrow. Group C changes the model widths. Expanding the feed-forward inner width helps in that comparison, while adding two encoder and decoder layers does not.\nBig keeps six layers per stack while moving to 1,024-wide rows, 4,096 inner features, sixteen heads, dropout 0.3 and three times the updates. Its 213M parameters give 26.4 development BLEU and 4.33 perplexity per word piece, compared with base’s 65M, 25.8 and 4.92. Perplexity depends on how the text is split. The tested grid supports comparisons within the setup rather than a universal best head count."
  },
  {
    heading: 'Could the decoder write a tree?',
    ref: '§6.3 · Table 4',
    page: 9,
    text: "Take “New laws matter.” Group “New laws” as a noun phrase and “matter” as a verb phrase, then join them under the sentence. We can write this **constituency parse** by opening and closing brackets around groups. A decoder predicts each bracket or label as another output token. Even a few words can need a long nested answer.\nThe parsing experiment uses a four-layer Transformer with width 1,024. The small setup trains on about 40,000 WSJ Penn Treebank sentences with a 16,000-token vocabulary. The semi-supervised setup uses additional automatically parsed data from roughly 17 million sentences and a 32,000-token vocabulary. The authors tune dropout, learning rate and search on section 22, allowing up to 300 extra output tokens, beam 21 and length penalty 0.3.",
    figure: {
      h: 290,
      alt: 'The sentence splits into the noun phrase New laws and the verb phrase matter. A bracketed sequence below expresses the same nesting.',
      draw: (_,g) => {
        const {text,line,tag}=g
        return line(320,47,196,95)+line(320,47,457,95)
          +line(196,124,99,181)+line(196,124,285,181)+line(457,124,457,181)
          +tag(320,36,'Sentence','#e6ddff','#4935a0',152,48,24)
          +tag(196,111,'Noun phrase','#dceaff','#285db5',190,48,23)
          +tag(457,111,'Verb phrase','#c8f2e6','#00796e',190,48,23)
          +text(99,207,'New',25,'#285db5')+text(285,207,'laws',25,'#285db5')
          +text(457,207,'matter',25,'#00796e')
          +text(320,264,'(S (NP New laws) (VP matter))',26)
      },
      note: 'Simplified example. S means sentence, NP means noun phrase and VP means verb phrase. The smaller word-level tags are omitted.'
    },
    table: [
      ['Training setting','Parser','WSJ section 23 F1'],
      ['WSJ only','Vinyals, Kaiser et al.','88.3'],
      ['WSJ only','Berkeley Parser','90.4'],
      ['WSJ only','Zhu et al.','90.4'],
      ['WSJ only','Transformer','91.3'],
      ['WSJ only','Dyer et al., discriminative','91.7'],
      ['Semi-supervised','Zhu et al.','91.3'],
      ['Semi-supervised','Huang and Harper','91.3'],
      ['Semi-supervised','McClosky et al.','92.1'],
      ['Semi-supervised','Vinyals, Kaiser et al.','92.1'],
      ['Semi-supervised','Transformer','92.7'],
      ['Multiple tasks','Luong et al.','93.0'],
      ['Generative','Dyer et al.','93.3']
    ],
    after: "Section 23 supplies the held-out labeled phrases. If a toy learner proposes four phrases, finds three correct and the reference contains five, F1 = 2 × 3/(4 + 5) ≈ 66.7 on the 100-point scale. The Transformer beats Berkeley in the small setting and improves with additional data. Table 4 also shows Dyer’s higher result and Luong’s multi-task 93.0. A discriminative parser predicts structure conditioned on words, while a generative parser models structure and words jointly. These table rows use different training approaches."
  },
  {
    heading: 'What do the colored lines actually show?',
    ref: 'Appendix · Figures 3–5, §7',
    page: 13,
    text: "Compare the invented “make” links with Figure 3, where several actual heads in encoder layer five link “making” to “more difficult” over a longer phrase. These are selected attention weights, distinguishing heads by color. In Figure 4, follow the “its” query in the line about the Law and its application. Heads 5 and 6 connect the pronoun to “Law” and “application.” The authors interpret this as a possible sign of anaphora resolution, the task of finding a pronoun’s referent. Figure 5 shows more patterns from other heads of the same encoder layer.",
    after: "The picture tells where a head assigned weight. Our toy “more” had positive weight but value [0, 0], giving no contribution, and any contribution would still pass through subsequent transformations. To infer the effect of a connection on a translation would require other evidence.\nThe authors close by proposing attention for other data such as images, audio and video, restricted attention for long inputs, and less sequential generation. Their translation and English parsing tests leave those extensions open."
  }
]
