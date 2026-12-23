export default [
  {
    heading: 'Why do long blocks compress better?',
    ref: '§7 · Theorems 3–4',
    page: 13,
    text: "The weather code spends 14 bits across four clear reports, two cloudy, one rain and one snow. Every length is a whole number, while the mean is 1.75. These chosen probabilities are powers of one half, so the individual code already reaches the entropy rate. What if the probabilities do not match whole-number code lengths?\nTreat n independent reports as one message. Around 2ⁿᴴ legal names suffice for the typical sequences on the exponential scale, where H is the entropy per report. Those sequences carry most of the probability for long blocks. Reserve extra bits or a separate case for the atypical ones. At 100 reports from our toy source, 4¹⁰⁰ sequences are possible. The high-probability set instead scales roughly like 2¹⁷⁵. The exact binary length for that block depends on how the code separates typical and atypical sequences. In the limit, their weighted coding rate can approach H.",
    after: 'Shuffle a page of English and the letter counts stay the same. The habit of following Q with U largely disappears. Shannon’s successive approximations show what a model gains by conditioning on earlier letters. When the next letter becomes more predictable, its conditional entropy falls and a code can spend fewer bits on it.',
  },
  {
    heading: 'The channel can have a speed limit even without noise',
    ref: '§§1, 8–9 · Theorems 1, 8 and 9',
    page: 16,
    text: "A wire may deliver every bit exactly and still have a limit below one bit per tick. Suppose the receiver forbids consecutive ones. Over two ticks you can signal 00, 01 or 10. Over three ticks you can signal 000, 001, 010, 100 or 101. The boundary between two groups matters too, because concatenating 01 and 10 would produce adjacent ones in the middle. Count the legal messages across the entire time interval. If roughly 2ᶜᵗ messages fit in t units of time, the base-2 logarithm divided by t tends to C bits per unit time.\n\nWith no restriction on a one-bit-per-tick line, all 2ᵗ choices work and C is one bit per tick. Shannon also handles channels where legal symbols take different times to send. Theorem 9 turns this line rate into a rate for the weather source. If independent reports have entropy 1.75 bits per report, a noiseless channel of capacity 1,000 bits per second can approach 1,000 ÷ 1.75 ≈ 571 reports per second under long coding.",
  },
  {
    heading: 'Define information by what the receiver learns',
    ref: '§§12–16 · Theorems 10–11',
    page: 20,
    text: "Hear a zero on the radio. With equally likely input bits and a 1% symmetric flip probability, the received zero came from a transmitted zero 99% of the time and from a transmitted one 1% of the time. Receiving a one gives the mirror image. The average uncertainty still left about X after hearing Y is H(X|Y), which Shannon calls **equivocation**. In either case it is the binary entropy of 0.01, about 0.081 bits. The receiver began with one bit of uncertainty, so learning Y supplied about 0.919 bits.\n\nThis difference is mutual information. We can write the same quantity as H(Y) − H(Y|X). In that accounting, the received bit carries one bit of variation when the inputs are balanced, and the unpredictable variation produced by the channel consumes 0.081 bits of it. Capacity is the greatest mutual information over possible input distributions. Equal inputs maximize H(Y) for this symmetric channel, whereas a channel that corrupts one symbol more often can favor a different mix.",
    after: "In Theorem 10, an observer who knows both the transmitted and received messages can send corrective information on a separate link. With sufficient block length, a rate approaching H(X|Y) can make the residual error arbitrarily small. The side link only supplies what the received message leaves uncertain.",
  },
  {
    heading: 'Correct a flip without repeating every bit',
    ref: '§17 · Hamming’s seven-symbol example',
    page: 28,
    text: "In Shannon’s seven-bit example, a block arrives intact or one of its seven positions flips. Those eight outcomes are equally likely. They use three bits of the seven-bit block’s capacity to distinguish the noise outcomes, leaving four message bits. Put those message bits at positions 3, 5, 6 and 7, and choose the other bits so the parity checks labeled 1, 2 and 4 each find an even number of ones. Each position belongs to a unique set of checks, given by the binary bits of its position number.\n\nEncode the message 1011 as 0110011. If position 5 flips, the received block is 0110111. Check 4 covers positions 4, 5, 6 and 7, so the changed bit turns its sum odd. Check 2 covers positions 2, 3, 6 and 7 and stays even. Check 1 covers positions 1, 3, 5 and 7 and turns odd. Read the results in 4, 2, 1 order to get 101₂, or 5. Flip the fifth bit once to recover the block. This correction is exact for the modeled channel with at most one flip. If several bits change, the check pattern can instead point to an innocent position.",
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
      note: "Pick an error position in this worked seven-bit channel example. The three failed or passed parity checks tell you which bit to flip back when the channel changes no more than one."
    }
  },
  {
    heading: 'What changes when signals are continuous?',
    ref: '§§19–24 · Table I · Theorem 16',
    page: 40,
    text: "A receiver measuring a smooth wave writes down a voltage at each sample time. Widely spaced samples can miss oscillations between times. The bandwidth limit rules out waves with frequencies above W. Under the sampling theorem’s assumptions, a long interval at bandwidth W can be represented by about 2W real sample coordinates per second. In the illustration, samples at opposite points of the sine wave can miss its peaks; moving the sampling rate helps reveal the shape.\n\nShannon defines differential entropy from the density over those continuous coordinates. Rescaling volts to millivolts stretches the coordinate axis and changes differential entropy. Mutual information compares before and after on a consistent scale, so such a change of units cancels. Shannon also puts the entropy rate on a power scale by asking what power of white Gaussian noise would give the same entropy rate. Table I uses idealized filter gains to calculate how this entropy power changes. A negative decibel change there indicates a reduction.",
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
    text: "In the analog radio example, the receiver sees the transmitted signal plus independent noise. Given the input signal, everything still unpredictable at the receiver comes from the noise. So information rate is the received entropy rate minus the noise entropy rate. With bandwidth W and noise power N, a signal of average power P gives received power P + N. At a given power and bandwidth, the white Gaussian ensemble has the highest entropy rate. Choosing signals from the corresponding ensemble gives C = W log₂(1 + P/N) for the white Gaussian channel.\n\nTry the invented 3,000 Hz radio with P/N = 3. The receiver’s total power is four times the noise power, giving 3,000 × log₂ 4 = 6,000 bits per second. If we double P while holding N fixed, the ratio inside the logarithm changes from 4 to 7 and capacity increases to about 8,422 bits per second. This is an average-power limit under the specified noise model. A peak-amplitude constraint changes what signals are available.",
    after: "For Gaussian noise with unequal power at different frequencies, Shannon allocates more signal power in quieter bands. The sum of noise and allocated signal power is level across frequencies in use, and the noisiest bands can get zero signal power. This allocation is known as water filling."
  },
  {
    heading: 'How many bits buy an acceptable reconstruction?',
    ref: '§§27–29 · Theorems 21–23',
    page: 50,
    text: "For a transmission of temperatures, decide how much error can be averaged across the day. The receiver can approximate some readings closely and miss others by a little more while meeting the same mean squared error budget. Shannon’s **rate–distortion** calculation minimizes the rate over choices of reconstruction subject to that average distortion constraint. In Theorem 21, the channel’s capacity has to be at least the rate required for the desired distortion in the long-code limit.\n\nTheorem 22 works this out for a band-limited white Gaussian source with power Q and squared error D below Q. The rate is W log₂(Q/D). In the toy control Q is 16. An allowed error of 4 gives a ratio of 4 and a required rate of 2W bits per second. Lowering the allowed error to 2 raises the ratio to 8, so the rate rises by W bits per second. At D = 16 the formula gives zero, because a fixed mean reconstruction already satisfies that error budget. For real speech or images, the distribution and the definition of acceptable distortion both affect the answer.",
  },
]
