export default {
  id: 'shannon',
  title: 'A Mathematical Theory of Communication',
  authors: 'Claude E. Shannon',
  source: 'https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf',
  year: 1948,
  intro: "One weather report leaves the station and two reach the town. A single change in the radio signal is enough. Follow how the reader knows where to break the signal and where extra information can help catch a mistake.",
  sections: [
    {
      heading: "When does one report become two?",
      text: "The station uses 110 for “rain.” The **encoder** chooses the string for the word, and the **channel**, here the radio link, carries it to town. If the middle bit flips from 1 to 0, the reader sees 100. It starts at 1, which is too short for any report. It reads one more bit and gets 10 for cloudy, then reads the last 0 as clear. There is only one way to split those bits into the allowed codes. The corrupted transmission still makes sense to the receiver.\nFigure 1 gives a place to each of those jobs. First we design codes as if the line carried the bits perfectly.",
      figure: {
        alt: 'A station sends rain as 110. Choosing a bit to flip changes the received pattern and the way it breaks into reports.',
        h: 306,
        label: 'Bit to flip in transit (0 means none)', min: 0, max: 3, step: 1, value: 2,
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
            + (v ? path('M316 20l-15 26h16l-8 21 26-30h-18l9-17z', '#c34e0e', 2, '#ffe1bd')
            + text(317, 163, 'Noise', 22, '#c34e0e')
            + arrow(316, 71, 316, 96, '#c34e0e') : text(316, 61, 'Clear link', 22, '#00796e'))
            + [1, 1, 0].map((bit, i) => rect(352 + i * 38, 82, 33, 50, i+1===v ? '#ffdeeb' : '#e6ddff', 7)
              + text(368.5 + i * 38, 115, i+1===v ? 1-bit : bit, 24, i+1===v ? '#b52e62' : '#6746ce')
              + (i+1===v ? line(356+i*38,139,381+i*38,139,'#b52e62',3) : '')).join('')
            + arrow(467, 107, 514, 107)
            + path('M532 144V86h30V65h25v40h27v39z', '#285db5', 3, '#dceaff')
            + [548, 575, 601].map(x => circle(x, 120, 4, '#285db5')).join('')
            + text(574, 187, 'Town', 23)
            + text(221, 187, 'Sent', 22, '#6746ce')
            + text(406, 187, 'Received', 22, '#6746ce')
            + line(33,210,607,210,'#dbdbe9',2)
            + text(76,258,'Rain',24,'#00796e')
            + flow(125,250,189,250)
            + text(394,259,['110  →  rain','0 | 10  →  clear, cloudy','10 | 0  →  cloudy, clear','111  →  snow'][v],24,v?'#ad2656':'#00796e')
        },
        readout:v=>['All three bits arrive intact. The town reads rain.','010 breaks into 0 and 10. The town reads clear, then cloudy.','100 breaks into 10 and 0. The town reads cloudy, then clear.','111 is another complete report. The town reads snow.'][v],
        note: "Toy weather reports using the four binary strings associated with §10’s probability example. The underlined bit flips in transit. Vertical dividers mark decoded boundaries."

      }
    },
    {
      heading: "Which report earns a shorter code?",
      text: "Four reports could all take two bits. For eight reports that always costs 16 bits. Now try 0 for clear, 10 for cloudy, 110 for rain and 111 for snow. If four reports are clear and two are cloudy, those six reports cost 4 + 4 bits. The one rain report and one snow report cost 6 more. The average is 14 ÷ 8 = 1.75 bits per report. The code lets the receiver stop as soon as it has a complete word because no whole code is the start of another.\nOne halving gives a chance of 1/2 and three give 1/8. The negative base-two logarithm, written −log₂, counts those halvings. For these particular chances we gave each report a code length equal to that count. The mean length then gives the source’s **entropy**, which measures uncertainty in bits per report. If the mix changes but the code stays fixed, its average cost can change too.",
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
        note: "The probabilities at 50% clear follow §10. Move away from 50% to see the saved bit strings and the source entropy change at different rates."
      },
      aside: {
        title: 'What does a rare report contribute?',
        formula: 'H = −Σ p log₂ p',
        body: "A clear report with probability 1/2 contributes 1 bit when it occurs. A snow report with probability 1/8 contributes 3 bits. Multiply each amount by the chance of the corresponding report and add. A predetermined message contributes zero uncertainty.",
        ref: 'Section 6'
      }
    },
    {
      heading: "How does the town know where to pause?",
      text: "Read 011010 from left to right. At the first 0 we have clear. Start again at the next bit. A 1 is incomplete, and 11 still leaves a choice. With 110, rain is complete. Start again to recognize the final 10, cloudy.\nAt each boundary you know the word has ended because no complete code is the start of a longer code. That **prefix** property makes the three reports decodable without separators.",
      figure: {
        alt: 'The bitstream 011010 is decoded in order as clear, rain, and cloudy as more bits are read.',
        label: 'Bits read', min: 0, max: 6, step: 1, value: 4,
        h: 225,
        draw: (v, g) => {
          const {text, rect, line} = g
          const bits = '011010'
          const fills = ['#e6ddff', '#dceaff', '#c8f2e6']
          const inks = ['#6746ce', '#285db5', '#00796e']
          const groups = [[0, 1, 'Clear'], [1, 4, 'Rain'], [4, 6, 'Cloudy']]
          return text(320, 36, 'Received stream', 23)
            + groups.map(([start, end, name], k) => {
              let result = ''
              for (let j = start; j < end; j++) {
                const x = 103 + j * 75
                result += rect(x, 60, 59, 52, j < v ? fills[k] : '#f2f0f7', 8)
                  + text(x + 29, 95, bits[j], 27, j < v ? inks[k] : '#777589')
              }
              if (end <= v) {
                const x0 = 106 + start * 75, x1 = 159 + (end - 1) * 75
                result += line(x0, 134, x1, 134, inks[k], 3)
                  + text((x0 + x1) / 2, 168, name, 22, inks[k])
              }
              return result
            }).join('')
            + text(320, 207, 'A report appears when its code is complete', 21)
        },
        readout: v => ['Waiting for the first bit', 'Clear', 'Clear · reading 1', 'Clear · reading 11', 'Clear, rain', 'Clear, rain · reading 1', 'Clear, rain, cloudy'][v],
        note: "Invented stream read one bit at a time. The decoder can finish 0 immediately but must wait through 11."
      },
      after: "That same decoder has no fault to report on 100. Its legitimate reading of cloudy and clear shows why recognizing codewords and recovering what was sent are separate jobs."
    },
    {
      heading: "What does repeating one bit buy?",
      text: "Send a 1 as 111, and have the receiver vote across three copies. An isolated flip may yield 101. Two copies still vote for 1. At two flips the copies vote wrongly. If flips occur independently, the extra copies make a single wrong transmission less important. If disturbances take out several adjacent copies at once, the benefit can shrink.\nFor each original bit you spend three radio uses, so this construction carries one third of a bit per use before source coding.",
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
        readout: v => 'The receiver sees ' + ['111', '101', '001', '000'][v] + ' and votes ' + (v < 2 ? '1, recovering the bit.' : '0, getting the bit wrong.'),
        note: "Invented three-copy repetition code. The result changes when the second copy flips."
      }
    },
    {
      heading: "How many new bits can the radio carry?",
      text: "In Shannon’s §12 example the radio sends 1,000 zeros or ones each second. Each one has a 1% chance of flipping, regardless of what happens to the neighboring ones. A flip is rare, so it takes less than one bit on average to describe whether one happened. The entropy of that yes-or-no outcome is −0.01 log₂(0.01) − 0.99 log₂(0.99) ≈ 0.0808 bits. That uncertainty costs about 81 bits per second, leaving about 919 of **capacity** for this channel. The rate counts recoverable information while the signal still makes 1,000 raw transmissions a second.\nDoubling the flip probability does more than change the expected flip count. The receiver faces different patterns of positions where the flips could have occurred.",
      after: "Theorem 11 says that if we send new information at less than this limit, suitable longer codes can bring the chance of a mistake as close to zero as we like. The three-copy rule is one short code we can compare with that limit. A short packet still has a chance of arriving incorrectly.",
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
        note: "Derived capacity for Shannon’s §12 channel. At a 50% flip probability, the observed symbol gives no information about the sent one."
      }
    }
  ],
  takeaway: "Giving frequent reports shorter codes saves bits. Spending some bits on clues about transmission mistakes can help a receiver recover the reports.",
  check: {
    question: "The station now sees snow half the time and clear only an eighth. If it exchanges their codes, how many bits does it save over eight representative reports?",
    answer: "Snow occurs four times, so changing it from 111 to 0 saves eight bits. Clear occurs once, so changing it from 0 to 111 costs two. Together that saves six bits over eight reports, or 0.75 bits per report. Exchanging the two strings preserves the prefix property. If the radio flips a bit, the code still needs separate protection."
  }
}
