export default {
  id: 'shannon',
  title: 'A Mathematical Theory of Communication',
  authors: 'Claude E. Shannon',
  source: 'https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf',
  year: 1948,
  intro: 'A weather station sends one of four reports every hour. How few bits can it use, and what happens when the radio flips a bit?',
  sections: [
    {
      heading: 'A message takes a trip',
      text: 'The station picks a report. An encoder turns it into bits, which are digits that can be 0 or 1. A radio sends them to town, where a decoder reconstructs the report. Shannon’s Figure 1 maps out that journey and gives noise its own entrance. This lets us ask how the same report would fare on a clear radio link or a noisy one.',
      figure: {
        alt: 'A weather report becomes a stream of bits. Radio noise flips the middle bit on the way to town.',
        h: 230,
        draw: (v, g) => {
          const { text, rect, circle, line, path, flow, arrow } = g
          return path('M29 104L64 69L102 108V146H29Z', '#00796e', 3, '#c8f2e6')
            + rect(58, 118, 21, 28, '#fff', 2)
            + line(63, 70, 63, 34, '#00796e', 3)
            + path('M48 45Q40 35 48 25M77 45Q85 35 77 25', '#00796e', 3)
            + text(66, 187, 'Station', 23)
            + flow(115, 107, 156, 107)
            + [1, 1, 0].map((bit, i) => rect(166 + i * 38, 82, 33, 50, '#e6ddff', 7)
              + text(182.5 + i * 38, 115, bit, 24, '#6746ce')).join('')
            + flow(279, 107, 343, 107)
            + path('M316 20l-15 26h16l-8 21 26-30h-18l9-17z', '#c34e0e', 2, '#ffe1bd')
            + text(317, 163, 'Noise', 22, '#c34e0e')
            + arrow(316, 71, 316, 96, '#c34e0e')
            + [1, 0, 0].map((bit, i) => rect(352 + i * 38, 82, 33, 50, i === 1 ? '#ffdeeb' : '#e6ddff', 7)
              + text(368.5 + i * 38, 115, bit, 24, i === 1 ? '#b52e62' : '#6746ce')).join('')
            + arrow(467, 107, 514, 107)
            + path('M532 144V86h30V65h25v40h27v39z', '#285db5', 3, '#dceaff')
            + [548, 575, 601].map(x => circle(x, 120, 4, '#285db5')).join('')
            + text(574, 187, 'Town', 23)
            + text(221, 187, 'Sent', 22, '#6746ce')
            + text(406, 187, 'Received', 22, '#6746ce')
        },
        note: 'A weather station illustration based on Figure 1. The pink bit changed during transmission.'
      }
    },
    {
      heading: 'Give everyday reports shorter codes',
      text: 'Suppose the toy station draws each report independently. It gets clear half the time, cloudy a quarter, and rain or snow an eighth each. A fixed code costs two bits per report. Give clear the code 0, cloudy 10, rain 110 and snow 111. The receiver can spot the end of each code because no code begins with another whole code. A long stream now averages 1.75 bits per report. For these probabilities, that hits the source’s **entropy**, the average uncertainty per report.',
      figure: {
        alt: 'A fixed weather code shows probabilities as colored bars and the bit strings 0, 10, 110 and 111.',
        label: 'Chance of clear skies', min: 25, max: 75, step: 5, value: 50,
        h: 249,
        draw: (v, g) => {
          const { text, rect, line } = g
          const p = [v, (100 - v) / 2, (100 - v) / 4, (100 - v) / 4]
          const names = ['Clear', 'Cloudy', 'Rain', 'Snow']
          const codes = ['0', '10', '110', '111']
          const ink = ['#6746ce', '#285db5', '#00796e', '#b52e62']
          const fill = ['#e6ddff', '#dceaff', '#c8f2e6', '#ffdeeb']
          return text(179, 31, 'How often', 23) + text(520, 31, 'Code', 23)
            + line(30, 43, 612, 43, '#e6ddff', 2)
            + names.map((name, i) => {
              const y = 73 + i * 48
              return text(30, y + 8, name, 23, '#202238', 600, 'start')
                + rect(134, y - 14, p[i] * 3.2, 28, fill[i], 7)
                + text(145 + p[i] * 3.2, y + 8, p[i] + '%', 22, ink[i], 600, 'start')
                + codes[i].split('').map((b, j) => rect(468 + j * 35, y - 17, 30, 34, fill[i], 6)
                  + text(483 + j * 35, y + 8, b, 22, ink[i])).join('')
            }).join('')
        },
        readout: v => {
          const p = v / 100
          const entropy = -p * Math.log2(p) - (1 - p) * Math.log2(1 - p) + 1.5 * (1 - p)
          return (p + 2.5 * (1 - p)).toFixed(2) + ' bits per report with this code · ' + entropy.toFixed(2) + ' bits of entropy'
        },
        note: 'Slide to change the forecast mix while holding the bit strings fixed. The 50% setting uses the probabilities in Section 10.'
      },
      aside: {
        title: 'What does a rare report contribute?',
        formula: 'H = −Σ p log₂ p',
        body: 'For each report, take its probability p and multiply by −log₂ p, its information in bits. Add these contributions. A clear report at probability 1/2 contributes one bit when it occurs. At probability 1/8, snow contributes three. For independent reports, H is the average per report.',
        ref: 'Section 6'
      }
    },
    {
      heading: 'Spend some bits on protection',
      text: 'A single flip can scramble a report. As a simple defense, send each bit three times and let the receiver pick the majority. With one flip, 111 can become 101 and still decode as 1. With two flips, the vote fails. Repetition makes individual bits easier to recover on a channel where flips are rare and independent, at the cost of three transmissions for each bit.',
      figure: {
        alt: 'Three copies of a bit arrive at a receiver and flow into a majority vote. Pink tiles mark flipped bits.',
        label: 'Flips among three copies', min: 0, max: 3, step: 1, value: 1,
        h: 224,
        draw: (v, g) => {
          const { text, rect, path, flow, circle } = g
          const vote = v < 2 ? 1 : 0
          return text(82, 34, 'Sent', 23) + text(313, 34, 'Received', 23) + text(548, 34, 'Vote', 23)
            + [0, 1, 2].map(i => {
              const y = 73 + i * 54
              const flipped = [1, 0, 2].indexOf(i) < v
              const color = flipped ? '#b52e62' : '#6746ce'
              return rect(62, y - 20, 40, 40, '#e6ddff', 10) + text(82, y + 8, 1, 23, '#6746ce')
                + flow(115, y, 278, y, color)
                + rect(291, y - 20, 44, 40, flipped ? '#ffdeeb' : '#e6ddff', 10)
                + text(313, y + 8, flipped ? 0 : 1, 23, color)
                + path('M350 ' + y + ' Q405 ' + y + ' 499 127', color, 3)
            }).join('')
            + circle(548, 127, 42, vote ? '#c8f2e6' : '#ffdeeb')
            + text(548, 140, vote, 38, vote ? '#00796e' : '#b52e62')
            + text(548, 201, vote ? 'Recovered' : 'Wrong bit', 22, vote ? '#00796e' : '#b52e62')
        },
        note: 'An illustrative repetition code. Try two flips and watch the majority switch.'
      }
    },
    {
      heading: 'Find the radio’s speed limit',
      text: 'In Section 12, Shannon studies a link that sends 1,000 bits per second and flips each bit independently with probability 1%. The missing information is about 81 bits per second. The receiver has to account for **where** the flips were. The channel’s capacity is about 919 bits per second.',
      after: 'Theorem 11 shows that suitable long codes can make the error probability arbitrarily small at rates below capacity. The proof gives a limit that any code faces. A short weather packet still has a chance of arriving wrong, and threefold repetition gives up far more capacity than the theorem requires.',
      figure: {
        alt: 'A capacity curve falls from 1000 bits per second with no flips to zero when bits flip half the time.',
        label: 'Chance a bit flips (%)', min: 0, max: 50, step: 1, value: 1,
        h: 282,
        draw: (v, g) => {
          const { text, circle, line, path } = g
          const h = p => p === 0 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p)
          const y = p => 220 - 162 * (1 - h(p))
          const points = Array.from({ length: 51 }, (_, i) => [102 + i * 9.8, y(i / 100)])
          const commands = points.map(([x, y], i) => (i ? 'L' : 'M') + x + ' ' + y).join(' ')
          const marker = 102 + v * 9.8
          return text(102, 29, 'Capacity in bits per second', 23, '#202238', 600, 'start')
            + line(102, 58, 592, 58, '#e6ddff', 2)
            + line(102, 139, 592, 139, '#e6ddff', 2)
            + path(commands + ' L592 220 H102 Z', 'none', 0, '#c8f2e6')
            + path(commands, '#00796e', 4)
            + line(102, 58, 102, 220) + line(102, 220, 592, 220)
            + text(89, 66, '1,000', 21, '#202238', 600, 'end')
            + text(89, 146, '500', 21, '#202238', 600, 'end')
            + text(89, 227, '0', 21, '#202238', 600, 'end')
            + text(102, 255, '0%', 22)
            + text(347, 255, '25%', 22)
            + text(592, 255, '50%', 22)
            + line(marker, y(v / 100), marker, 220, '#6746ce', 2)
            + circle(marker, y(v / 100), 8, '#6746ce', '#fff', 3)
        },
        readout: v => {
          const p = v / 100
          const h = p === 0 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p)
          return Math.round(1000 * (1 - h)) + ' bits per second of capacity'
        },
        note: 'Calculated from Section 12’s independent bit-flip example. At 50%, the received bits are independent of the sent bits.'
      }
    }
  ],
  check: {
    question: 'The station starts reporting snow much more often. Why might its current code use more bits than necessary?',
    answer: 'Snow still takes three bits each time. The best code lengths depend on the new probabilities, so a shorter snow code may lower the average.'
  }
}
