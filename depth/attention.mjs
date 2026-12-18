// Page numbers follow the December 2017 v5 PDF. See docs/TRANSFORMER-AUDIT.md.
export default [
  {
    heading: 'What did attention replace?',
    ref: '§§1–2, 4 · Table 1',
    page: 6,
    text: 'Return to “make voting more difficult.” Suppose we put a long description of the voting rules between the verb and “difficult.” How many times must a signal be passed on before the two ends can meet?\nA **recurrent network** carries a state from each position to the next. Even a sophisticated memory cell must wait for its predecessor. A convolution, like the ones in ConvS2S, lets many positions work at once, but each sees a local window. ByteNet spaces out the points in that window to reach farther with each layer.\nEarlier translators already linked a decoder to an encoder with attention. Readers and summarizers had used self-attention. Memory networks could repeatedly query a store of facts. The 2017 paper asked whether attention could handle all the connections **within and between** sequences in a translator, dispensing with both the recurrent chain and the sliding windows.',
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
    after: 'Read the table as growth rates. Here n counts positions, d is the row width, k the convolution width and r the size of a local attention window. Recurrence takes order n successive stages within a layer. The other rows have constant parallel depth per layer. Ordinary contiguous convolutions need order n/k layers to span the input. A separable convolution cuts work to order knd + nd² by separating spatial filtering from feature mixing.\nWhen n is smaller than d, the pair-mixing term n²d can be cheaper than nd². Projections and feed-forward layers still cost work. Doubling n quadruples the number of full attention scores. Local attention trades that freedom for shorter lists of neighbors and longer routes. The paper proposes it for future work. Even with full attention, writing a translation still requires the previous output.'
  },
  {
    heading: 'Why divide by eight before mixing?',
    ref: '§3.2.1 · Figure 2, Equation 1, note 4',
    page: 4,
    text: 'Think of “make” choosing between two keys. Suppose the raw scores are 8 and 0. Softmax gives the first key about **99.97%** of the weight. Raising 8 to 9 hardly moves that share. A model trying to improve the choice by adjusting the scores can get a very weak learning signal.\nTry dividing both scores by eight first. Now they are 1 and 0. Their positive weights are about 2.72 and 1, so the first receives 2.72 ÷ 3.72, or about 73%. The order stays the same, but the second key gets a meaningful share of the mix. Why pick eight?\nIn a base-model head, a score adds 64 products. The authors offer a thought experiment. Suppose the individual query and key components are independent, with mean zero and variance one. Each product then has variance one. The sum has variance 64, so its typical spread, the standard deviation, is √64 = 8. Dividing by eight brings that spread back to one.',
    table: [
      ['Two input scores','First weight','After adding 1 to the first raw score'],
      ['8 and 0, unscaled','99.97%','99.99%'],
      ['8 and 0, divided by 8','73.11%','75.49%']
    ],
    after: 'For the first weight after scaling, compute exp(1) ÷ (exp(1) + exp(0)). The two examples use invented scores. The argument explains why Equation 1 scales by √dₖ, where dₖ counts key coordinates. Learned coordinates need not be independent.\nAn alternative called **additive attention** learns a small network to score a query and key together. Dot products let a machine evaluate many scores with one optimized matrix multiplication. Scaling keeps that efficient calculation and addresses the authors’ concern about very sharp softmax outputs.'
  },
  {
    heading: 'Where do all eight heads fit?',
    ref: '§§3.1–3.2.3 · Figures 1–2',
    page: 5,
    text: 'Imagine laying our six source rows on a desk. The base encoder has a rectangle of **6 rows by 512 columns**. For one head, multiply this rectangle by a learned 512 × 64 grid of numbers to make queries. Two different grids make keys and values. Each grid is shared across positions. Other heads have their own grids.\nThe two dimensions answer different questions. Six counts the positions in this sentence. Sixty-four counts the features a single head uses at one position. Adding a seventh word lengthens the first dimension while the learned feature width stays fixed.\nFor each query row, line it up against all six key rows. The six-by-six result is a map of who can draw on whom. Divide by eight, apply softmax across each row and multiply by the value grid. The result has six rows of 64 numbers. What changes if the queries come from the decoder?\nIn the last exercise here, zoom into the projections themselves. Take a separate toy input [1, 2]. A matrix column of [0, 1] produces 1 × 0 + 2 × 1 = 2. The next column [2, −1] gives zero. Can you recover both entries in the key and value rows by the same rule?',
    table: [
      ['One head', 'Score grid', 'Allowed keys per query'],
      ['Encoder, 6 words','6 × 6','All 6 source words'],
      ['Decoder, start + 3 words','4 × 4','1, then 2, 3, 4'],
      ['Cross-attention','4 × 6','All 6 source words']
    ],
    after: 'In **cross-attention**, four decoder queries read six encoder keys and six corresponding values. The result has four rows, one per question. In masked decoder attention, upper-triangle scores are set to negative infinity before softmax. Their exponentials are zero. Shifting the answers one place makes the diagonal safe to read.\nA single weighted average could blend clues to grammar and meaning too early. Eight independent heads let the model preserve eight mixtures. Join their outputs horizontally, 8 × 64 = 512, then multiply by a learned 512 × 512 output matrix. In the paper’s notation, MultiHead = Concat(head₁, …, head₈) Wᴼ. For each head i, the paper writes that head’s output as Attention(Q × Wqᵢ, K × Wkᵢ, V × Wvᵢ). Here Wqᵢ, Wkᵢ and Wvᵢ are its three learned matrices. The combined width keeps the leading arithmetic comparable to one full-width head. Each head still makes a separate map of scores.'
  },
  {
    heading: 'What happens inside the other half of the block?',
    ref: '§§3.1, 3.3 · Equation 2',
    page: 5,
    text: 'After attention, each word carries clues from the others. The next network can combine the clues within a row. The base model temporarily expands that row from 512 numbers to 2,048. A **ReLU** operation replaces each negative number with zero. A second learned transformation brings the row back to 512.\nEquation 2 writes this as FFN(x) = max(0, xW₁ + b₁)W₂ + b₂. The W grids specify how to mix the entries. The b rows shift the results. Try one toy input x = [2, 1], with all shifts set to zero.',
    table: [
      ['Operation','Toy calculation','Result'],
      ['Expand','[2 + 1, 1 − 2, 2 × 2]','[3, −1, 4]'],
      ['Apply ReLU','Keep positive entries','[3, 0, 4]'],
      ['Project back','[3 − 0, 4 − 3]','[3, 1]'],
      ['Add shortcut','[2, 1] + [3, 1]','[5, 2]']
    ],
    after: 'Without the middle operation, we could fold both learned transformations into one. Here a negative intermediate signal is switched off. The same operation runs on every position independently, like two filters of width one. Its learned weights differ across layers.\nThe shortcut addition sits outside Equation 2. The original block then applies **layer normalization**. The mean of [5, 2] is 3.5, so centering gives [1.5, −1.5]. Divide by the standard deviation of 1.5 to get [1, −1], ignoring the tiny numerical safeguard and learned scale and shift. This explains why the original architecture needs matching widths at each addition.'
  },
  {
    heading: 'How can a word keep track of its position?',
    ref: '§§3.4–3.5 · Position equations',
    page: 6,
    text: 'The paper economizes on word representations. A shared table provides both source and target embeddings. At the output, the decoder compares its final row against that same vocabulary table to score possible next tokens. At input, the lookup is multiplied by √512 in the base model before adding the position row.\nThat position row is a set of paired coordinates. Think of the hand of a clock. Read its height and horizontal position as it turns. The first pair turns quickly. Each later pair turns a little more slowly. Can the fastest hand come back near its starting point while a slower hand still points somewhere else?',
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
      note: 'Two of the base model’s 256 pairs, evaluated from §3.5. Positive angles turn counterclockwise. One full turn is about 6.28 radians.'
    },
    table: [
      ['Pair, starting at 0','Radians per position','Positions per full turn'],
      ['0','1','6.28'],
      ['64','0.1','62.83'],
      ['128','0.01','628.32'],
      ['192','0.001','6,283.19'],
      ['255','About 0.000104','60,611.48']
    ],
    after: 'For pair i at position p, set the angle to p ÷ 10000^(2i/512). Coordinate 2i is its sine and coordinate 2i + 1 is its cosine. For i = 64 the denominator is 10000 raised to one quarter, or 10. The third word has p = 2, so its first pair is about [0.91, −0.42].\nAdvancing by a fixed distance rotates each pair by a fixed angle. For an angle a and a fixed rotation b, sin(a + b) equals sin(a) × cos(b) + cos(a) × sin(b). The two old coordinates determine the new height with fixed weights. A similar rule gives the new horizontal position. This may make relative distance easier to learn. The authors also hoped these waves would work beyond the training lengths. Table 3 compares learned and fixed positions on translation quality. It does not test that extrapolation claim directly.'
  },
  {
    heading: 'How did they train on millions of sentences?',
    ref: '§§5.1–5.3 · Equation 3',
    page: 7,
    text: 'Our six whole words hide an important practical choice. A rare word can be broken into familiar pieces. For WMT 2014 English–German, the authors used about 4.5 million sentence pairs and a shared vocabulary of about 37,000 tokens built by byte-pair encoding, which merges common neighboring pieces. English–French used a much larger corpus, reported as 36 million sentences, with 32,000 word pieces.\nThey grouped pairs of similar lengths so less space was wasted padding short sentences. A batch held about 25,000 source tokens and 25,000 target tokens. One update used the errors across that batch. How big should each update be?',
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
    after: 'The **learning rate** scales the update. At step t, Equation 3 takes the smaller of t ÷ (4000 × √4000) and 1 ÷ √t, then divides by the square root of the model width. The first expression wins during the 4,000-step warmup. Once the second wins, quadrupling the step number halves the rate. Try steps 4,000 and 16,000.\nThe optimizer, **Adam**, tracks running averages of gradients and squared gradients to adjust different weights individually. The paper uses decay factors 0.9 and 0.98 and a small denominator safeguard of 10⁻⁹. The displayed rate alone cannot tell us how far a particular weight moves.'
  },
  {
    heading: 'Why train the model to leave room for doubt?',
    ref: '§§5.2, 5.4 · Table 3(D)',
    page: 7,
    text: 'Imagine practicing the word “das.” If the answer key puts all its probability on that word, making an already confident prediction even more confident keeps lowering the training loss. **Label smoothing** leaves some probability for other words. The authors used a smoothing setting of 0.1.\nTake a toy three-word vocabulary and split 0.1 evenly between the two alternatives. The target for [das, den, der] becomes [0.90, 0.05, 0.05]. **Cross-entropy** charges a cost of minus the natural logarithm of each predicted probability, weighted by its target share. What happens when a prediction becomes nearly certain?',
    table: [
      ['Prediction for the three words','Cost with one answer','Cost with smoothing'],
      ['[0.90, 0.05, 0.05]','0.105','0.394'],
      ['[0.99, 0.005, 0.005]','0.010','0.539']
    ],
    after: 'At 99% confidence the two small probabilities each incur a cost of −ln(0.005) ≈ 5.30. Together they add about 0.53 to the smoothed loss. Now the less extreme prediction wins. The paper reports an interesting consequence. On the German development set, removing smoothing improved **perplexity**, a measure of surprise at the reference tokens, from 4.92 to 4.67. Yet translation quality fell from 25.8 to 25.3 BLEU. Predicting reference tokens confidently and translating a whole sentence are different tests.\nA second safeguard is **dropout**. During training the network randomly drops entries from the sum of each embedding and its position row. It also applies dropout to a sublayer’s output before adding the shortcut and normalizing. The base setting is 0.1. This encourages the model to cope when individual signals are missing.'
  },
  {
    heading: 'Can the second choice become the best translation?',
    ref: '§6.1 · Inference settings',
    page: 8,
    text: 'Suppose “Neue Gesetze machen” has two possible continuations in a new exercise. A greedy decoder takes “das” at 60% and discards “die” at 40%. But the next word might be much easier to predict after “die.”\n**Beam search** keeps several promising prefixes. To score a longer prefix, multiply its probability by the probability of the next token given that prefix. Keep both prefixes in play and vary the probability of “Wahl” after “die.” Can “die Wahl” overtake “das Wählen”?',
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
    after: 'At 75%, the path through “die” scores 0.40 × 0.75 = 0.30. The path through “das” scores 0.60 × 0.40 = 0.24. A greedy choice would have lost the stronger of these two candidates. A finite beam can also discard a path too early.\nThe authors chose a beam of four on development data. Since multiplying probabilities tends to favor short sequences, they used a length penalty with strength 0.6. They allowed up to the input length plus 50 tokens and stopped early when possible. Before decoding they averaged the weights of the final five saved models for base, recorded ten minutes apart, and the last twenty for big. Each average gave one model to run.'
  },
  {
    heading: 'How much computation bought that improvement?',
    ref: '§§5.2, 6.1 · Table 2, note 5',
    page: 8,
    text: 'Both configurations ran on a single machine with eight NVIDIA P100 graphics processors. Base took about 0.4 seconds per step, reaching 100,000 steps in roughly 12 hours. Big took about one second per step and ran 300,000 steps over 3.5 days.\nTable 2 estimates training cost by multiplying elapsed seconds by the number of processors and their assumed sustained speed. For base, 43,200 seconds × 8 × 9.5 trillion floating-point operations per second gives about **3.3 × 10¹⁸ operations**. For big the estimate is 2.3 × 10¹⁹. These are estimates of training work, separate from the cost of translating one sentence.',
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
    after: 'Both columns translate from English. Higher BLEU means more overlap with reference word sequences, with a penalty for overly short translations. A dash indicates an unreported score. Ensembles combine predictions from multiple models. On German, big exceeded the ConvS2S ensemble by 2.04 BLEU while using about 30% of its estimated 7.7 × 10¹⁹ training operations. These systems differed in more than architecture.\n**A discrepancy in the paper matters here.** Table 2 and the abstract give 41.8 for French, while §6.1 says 41.0. The table above follows Table 2. Either number beats the best earlier single system listed, at 40.56. Only 41.8 would beat the 41.29 ensemble. French big also used dropout 0.1, compared with 0.3 for German big.'
  },
  {
    heading: 'Was eight the right number of heads?',
    ref: '§6.2 · Table 3, groups A–E',
    page: 9,
    text: 'To isolate design choices, the researchers trained variations of the base model and checked **newstest2013**, the English-to-German development set. They used the same translation search settings without averaging checkpoints. That is why the base score here is 25.8 rather than the 27.3 test result.\nStart with group A. Divide the same total width of 512 into more heads. Four heads get 128 coordinates each. Sixteen get 32. This keeps the main calculation roughly constant while changing the number of separate mixtures. Read each row’s BLEU scores in the same order as the settings.',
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
    after: 'One wide head trails the best head settings by 0.9 BLEU. Eight and sixteen tie at the reported precision. Group B asks a different question. Keep eight heads and the value width fixed, but shorten the queries and keys used for matching. Scores fall as that comparison gets narrower. In group C the wider model rows also use wider keys and values. Expanding the inner feed-forward layer helped here, while going from six to eight layers did not.\nThe big configuration changed several things together. It used six layers per stack, width 1,024, inner width 4,096, sixteen heads, dropout 0.3 and three times as many updates. Its 213 million parameters yielded 26.4 development BLEU and 4.33 perplexity per word piece, against 65 million, 25.8 and 4.92 for base. Perplexity depends on how text is split into pieces. Small differences in these runs cannot establish a universally optimal setting.'
  },
  {
    heading: 'Could the decoder write a tree?',
    ref: '§6.3 · Table 4',
    page: 9,
    text: 'Try a different job with our opening words. In “New laws matter,” which words form the subject? **Constituency parsing** groups words into phrases and phrases into larger units. A decoder can spell out the structure using brackets. Each opening bracket must eventually close, so a short sentence can demand a long, precisely ordered answer.\nRead the drawing from the leaves upward. First group “New” and “laws.” Then combine that noun phrase with the verb phrase “matter.” The bracketed line records the same grouping as the tree.',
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
    after: 'The authors trained a four-layer Transformer of width 1,024 on about 40,000 Wall Street Journal sentences from the Penn Treebank, with a 16,000-token vocabulary. In the semi-supervised setting they used extra automatically parsed material from corpora of about 17 million sentences and a 32,000-token vocabulary. They tuned dropout, learning rate and search on WSJ section 22. Decoding used a wider beam of 21, length penalty 0.3 and up to 300 extra output tokens.\n**F1** balances how many predicted labeled phrases are right with how many reference phrases were found. For example, if a toy parser predicts four phrases and three match a reference containing five, its F1 is 2 × 3 ÷ (4 + 5), about 66.7 on the 100-point scale. The table shows results on the held-out section 23. Discriminative parsers predict structure given words. Generative parsers model words and structure jointly. The Transformer beat Berkeley on the small training set and scored higher with extra data. The paper’s prose singles out Dyer’s higher result. Table 4 also shows Luong’s multi-task system at 93.0. Both use different training approaches, so this is not a controlled architecture comparison.'
  },
  {
    heading: 'What do the colored lines actually show?',
    ref: 'Appendix · Figures 3–5, §7',
    page: 13,
    text: 'Our first drawing joined “make” to “difficult.” The appendix lets us compare that invention with what the authors saw inside the trained encoder. Each view comes from **layer five of six**. Pick one position, then follow the connections from that query to the positions it reads. Colors distinguish heads.\nIn Figure 3 the longer phrase is “making the registration or voting process more difficult.” Several heads connect “making” across the intervening words to the ending. Figure 4 asks a different question. In “The Law will never be perfect, but its application…,” what does “its” refer to? In heads 5 and 6, sharp links from “its” draw attention to “Law” and “application.” The authors suggest that identifying what a word refers back to, called **anaphora resolution**, might help explain this pattern.',
    after: 'Figure 5 shows two more views of the same sentence. Some links stay local and others converge on particular words. This is evidence that different heads can form different patterns. A line alone cannot tell us what information traveled or whether it changed the translation. Recall that “more” had a nonzero share but a zero value in our toy head. Even a large contribution must still pass through the output projection and subsequent layers.\nThe paper ends with three directions to explore. Could attention handle images, audio and video? Could restricting its reach make long inputs affordable? Could generation require fewer sequential choices? The experiments here cover translation and English parsing. They show how to connect distant words directly during training while leaving the decoder’s next choice dependent on what it has already written.'
  }
]
