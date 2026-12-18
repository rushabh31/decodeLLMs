export default [
  {
    heading: 'Why do long blocks compress better?',
    ref: '§7 · Theorems 3–4',
    page: 13,
    text: 'The formula for entropy gives a rate even when no whole number of bits fits one report. The trick is to give an entire block a code.\n\nFor a long sequence from a source whose averages settle down, most of the probability is concentrated on a set of about 2ⁿᴴ sequences, where n is the block length and H is the entropy per symbol. Those sequences can usually be named with about nH bits. A code can set aside an escape case and pay extra for the unusual sequences.\nIn the weather example, 100 independent reports have 4¹⁰⁰ possible sequences. The typical set takes up roughly 2¹⁷⁵ names on the exponential scale. The exact 100-report count need not be 2¹⁷⁵. The approximation describes the growth rate as blocks get longer.\nFirst check the rate for individual reports. Four clear readings, two cloudy readings, one rain and one snow use 4 × 1 + 2 × 2 + 2 × 3 = 14 bits. The last exercise below counts them. The average is fractional even though every report has a whole number of bits. At this particular distribution the prefix code already attains the entropy, so grouping reports cannot reduce its average further.\n\nA block code treats a whole run of forecasts as one message. Naming every possible run with the same number of bits would cost two bits per report. Most runs have roughly the usual mix when blocks are long, so a stream usually comes from a far smaller subset of runs. A short name for those sequences has a large payoff even if the rare exceptions get long names.',
    after: 'The sections on English approximations show how order changes H. A model using only letter counts can generate plausible-looking frequencies. A model that conditions each letter on its predecessors can capture patterns such as a U after Q. Predictable transitions reduce the entropy per new letter and can save more bits.',
  },
  {
    heading: 'The channel can have a speed limit even without noise',
    ref: '§§1, 8–9 · Theorems 1, 8 and 9',
    page: 16,
    text: 'A noiseless channel can still restrict which signals are legal or take different amounts of time to send them. Shannon counts distinct legal signals of a given duration and takes the logarithmic growth rate. If roughly 2ᶜᵗ legal strings fit into time t, those strings can identify roughly Ct bits of data.\n\nA noiseless binary line carrying exactly one bit per tick has C = 1 bit per tick. A line that forbids consecutive 1s has fewer legal strings and a smaller capacity, even when every bit arrives intact.\nFor a source that generates H bits of information per report and a channel with capacity C bits per second, Theorem 9 gives an asymptotic ceiling of C/H reports per second. A clear-weather source at 1.75 bits per report could approach 1,000 ÷ 1.75, or about 571 reports per second, on a noiseless 1,000-bit-per-second line.\n\nTry listing two-bit words when consecutive ones are forbidden. You can use 00, 01 or 10, so a pair has three possible meanings instead of four. The same restriction also applies across adjacent groups if they form one continuous stream. Counting allowed continuations over a long stretch is what captures that constraint.',
  },
  {
    heading: 'Define information by what the receiver learns',
    ref: '§§12–16 · Theorems 10–11',
    page: 20,
    text: 'Before the radio signal arrives, the receiver has uncertainty H(X) about the input X. After it receives Y, it still has an average uncertainty H(X|Y), which Shannon calls **equivocation**. The difference I(X;Y) = H(X) − H(X|Y) is the information the signal actually supplied. By the same joint entropy accounting, it also equals H(Y) − H(Y|X). The latter form asks how much of the received variation was due to the sender rather than the channel.\nCapacity is the largest possible value of I(X;Y) over allowed input distributions. On the symmetric flip channel, balanced inputs make the received bits balanced and maximize H(Y). The 1% noise still contributes about 0.081 bits of uncertainty per use. This accounts for the roughly 0.919 usable bits per use. For other channels, the input distribution that achieves capacity may be uneven.\n\nFor the balanced flip channel, consider a received zero. It usually means the station sent zero, but it could be an altered one. Equivocation averages that remaining uncertainty over both received values. With balanced inputs, the two cases are mirror images. A channel that damages one symbol more often than another can make them quite different.',
    after: 'Theorem 10 also gives equivocation an operational meaning. An observer who sees both ends can send enough extra information to correct the message with arbitrarily small error using a correction link whose rate approaches H(X|Y).',
  },
  {
    heading: 'Correct a flip without repeating every bit',
    ref: '§17 · Hamming’s seven-symbol example',
    page: 28,
    text: 'Shannon gives a channel that either flips exactly one bit in a seven-bit block or leaves the block alone. Each of the eight possibilities is equally likely. The receiver needs three bits of information to distinguish these eight possibilities, so the block can carry four message bits at capacity. The paper puts the message in positions 3, 5, 6 and 7 and uses positions 1, 2 and 4 to make three overlapping sums even.\nWith message 1011, the transmitted block is 0110011. If bit 5 flips, the three checks give 101 in the order of the 4, 2 and 1 checks. Binary 101 is 5, so flip bit 5 again. This decoder corrects the modeled errors exactly. A channel that can flip several bits in one block needs a different error model or stronger protection.\n\nA parity check records whether a chosen group contains an even or odd number of ones. The groups overlap so each possible bit flip gives a distinct pattern of failed checks. For example, bit 5 belongs to both the group identified by 4 and the group identified by 1. Their failed checks point to 4 + 1, identifying the location without repeating the whole message.',
    table: [
      ['Check', 'Positions summed', 'Result after flip at 5'],
      ['4', '4, 5, 6, 7', 'Odd → 1'],
      ['2', '2, 3, 6, 7', 'Even → 0'],
      ['1', '1, 3, 5, 7', 'Odd → 1'],
    ],
    figure: {
      h: 218,
      alt: 'A seven-bit Hamming code block has at most one bit changed. Three parity checks identify the flipped position.',
      label: 'Flipped position, or 0 for no flip',
      min: 0, max: 7, step: 1, value: 5,
      draw: (v, g) => {
        const {text, rect} = g
        const sent = '0110011'
        const check = v.toString(2).padStart(3, '0')
        return text(20, 37, 'Position', 21, '#202238', 650, 'start')
          + text(20, 88, 'Sent', 21, '#202238', 650, 'start')
          + text(20, 145, 'Received', 21, '#202238', 650, 'start')
          + Array.from(sent, (bit, i) => {
            const x = 135 + 67 * i, a = i + 1, changed = a === v
            return text(x + 25, 37, a, 22)
              + rect(x, 56, 50, 45, '#e6ddff', 7) + text(x + 25, 86, bit, 24, '#6746ce')
              + rect(x, 112, 50, 45, changed ? '#ffdeeb' : '#dceaff', 7)
              + text(x + 25, 142, changed ? 1 - Number(bit) : bit, 24, changed ? '#b52e62' : '#285db5')
          }).join('')
          + text(320, 200, 'Parity check results · ' + check, 24, '#00796e')
      },
      readout: v => v === 0 ? 'All checks pass. No bit changed.' : 'The checks give binary ' + v.toString(2).padStart(3, '0') + '. Flip bit ' + v + ' to recover the message.',
      note: 'Worked example using the paper’s parity rule. Only the chosen bit is changed.'
    }
  },
  {
    heading: 'What changes when signals are continuous?',
    ref: '§§19–24 · Table I · Theorem 16',
    page: 40,
    text: 'The second half moves from symbols to waves. A real signal limited to W cycles per second can be recovered from 2W evenly spaced samples per second under the sampling assumptions. This lets Shannon reason about long stretches of signal as points with many coordinates.\n\nHe defines **differential entropy** from a density for those coordinates. Changing measurement units can change this entropy. Mutual information, which compares uncertainty consistently before and after reception, is the quantity carried through the channel.\nShannon also defines **entropy power**, the power of a white Gaussian noise ensemble with the same entropy rate. Table I calculates how filters change entropy power. These are mathematical calculations for idealized gain curves, and a negative gain in decibels marks a reduction.\n\nAt a slow sampling rate, the same measured points can be compatible with more than one wave, especially if the measurements miss how much the signal oscillates between them. A frequency limit rules out some of those possibilities. The illustration varies samples per cycle so you can see where additional points constrain the possible waveform.',
    table: [
      ['Gain curve in normalized frequency ω', 'Entropy-power gain from Table I'],
      ['1 − ω', '−8.69 dB'],
      ['1 − ω²', '−5.33 dB'],
      ['1 − ω³', '−3.87 dB'],
      ['√(1 − ω²)', '−2.67 dB'],
    ],
  },
  {
    heading: 'How much can a noisy analog radio carry?',
    ref: '§§24–26 · Theorems 16–17 and 19–20',
    page: 43,
    text: 'When independent noise adds to the signal, information rate is the entropy rate at the receiver minus the entropy rate of the noise. In a channel of bandwidth W with white Gaussian noise power N, the receiver sees average power P + N when the transmitter uses power P.\n\nAt a fixed power and bandwidth, white Gaussian noise has the greatest entropy rate. A suitably chosen ensemble of signals therefore reaches the capacity C = W log₂(1 + P/N).\nWith a 3,000 Hz band and signal power three times the noise power, that gives 3,000 × log₂ 4 = 6,000 bits per second. Doubling the signal power gives 3,000 × log₂ 7, or about 8,422 bits per second. This is a coding limit for the specified noise and average power. A strict cap on peak amplitude or a different noise spectrum changes the optimization.\n\nA power ratio of three means the signal already has three times the average power of the noise. The receiver sees both at once, which explains the sum inside the logarithm. Because that ratio enters a logarithm, going from three to six gives a useful increase in capacity without doubling it.',
    after: 'In the colored Gaussian case, the paper assigns more power to frequencies with lower noise and may leave the noisiest frequencies unused. The optimal sum of noise and allocated signal power is flat where the transmitter uses power. This pattern is now known as water filling.'
  },
  {
    heading: 'How many bits buy an acceptable reconstruction?',
    ref: '§§27–29 · Theorems 21–23',
    page: 50,
    text: 'For a temperature trace, an exact copy of every decimal place might be unnecessary. First choose a measure of distortion, such as the average squared difference between the original and reconstructed readings.\n\nShannon’s **rate–distortion** calculation then minimizes the information rate over ways of producing a reconstruction at the chosen average distortion. Theorem 21 connects this required source rate to channel capacity. When the channel can carry the required rate, sufficiently long codes can approach the chosen quality.\nFor a band-limited white Gaussian source, Theorem 22 gives a concrete example. With source power Q and allowed mean squared error D below Q, the rate is W log₂(Q/D).\n\nIf Q is 16 and D is 4 in the same units, the requirement is 2W bits per second. Halving D to 2 adds W bits per second. For real speech or images, both the source distribution and what counts as a tolerable error affect the result.\n\nThink of the distortion allowance as a budget on average error across all readings. In the weather trace, one slightly worse reconstruction can be offset by many very close ones. Halve the allowed mean squared error in the exercise and watch the required rate rise. The decision about acceptable quality comes before choosing a code.',
  },
]
