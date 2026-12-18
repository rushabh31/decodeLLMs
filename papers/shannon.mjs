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
      text: 'The station picks a report such as “rain.” An **encoder** turns the report into bits, digits that can be 0 or 1. The rule that assigns a bit string to each report is a **code**. A radio sends them to town, where a decoder reconstructs the report.\nShannon’s Figure 1 separates the message, the coding rule and the channel that carries the bits. That makes two questions possible. How many bits does the report need, and how many can the radio get through reliably? Try a single flip with no extra message boundaries. Can it turn one report into two?\n\nCompare the “Sent” and “Received” rows at the second flip setting. The two versions are 110 and 100. The last row shows how the town follows the same coding rule the station used and still obtains cloudy, then clear. The wrong bits can form perfectly legal reports. This is why the receiver needs a way to tell whether the stream was altered.',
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
        note: 'Our weather code uses 0 for clear, 10 for cloudy, 110 for rain and 111 for snow. The underlined bit changes. A vertical divider marks a decoded boundary in the stream.'

      }
    },
    {
      heading: 'Give everyday reports shorter codes',
      text: 'Suppose the toy station draws each report independently. It gets clear half the time, cloudy a quarter, and rain or snow an eighth each. A fixed code costs two bits per report because it needs four different patterns. If a report is common, a shorter code saves a bit many times over.\nGive clear the code 0, cloudy 10, rain 110 and snow 111. The receiver can spot the end of each code because no code begins with another whole code. A long stream now averages 1.75 bits per report. For these probabilities, that hits the source’s **entropy**, the average uncertainty per report.\n\nFor eight representative reports, count four clear bits, four cloudy bits and six bits for the two rare reports. Fourteen bits divided by eight gives 1.75. The fixed two-bit code would need sixteen. The probabilities describe how often the savings recur. Slide clear above 50 percent to see how the same lengths perform after the report mix changes.',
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
        body: 'For each report, take its probability p and multiply by −log₂ p, its information in bits. Add these contributions. Receiving a clear report at probability 1/2 resolves one bit of uncertainty. Receiving snow at probability 1/8 resolves three. The entropy averages these amounts over all possible reports. A probability of one gives zero bits of uncertainty. If you know in advance every forecast will be clear, the station has nothing new to tell you.',
        ref: 'Section 6'
      }
    },
    {
      heading: 'Decode a stream without spaces',
      text: 'Suppose three reports arrive as 011010. Read the first bit, 0. That is a whole code for clear, so start again at the next bit. The next 1 could start several codes. After 11 there is still a choice. The third bit of that code gives 110, which means rain. The final 10 means cloudy. The receiver never needs to guess where a code ends.\n\nWhen you reach a single 1 at the start of a code, wait for another bit. If it is 0, cloudy is complete. If it is 1, both rain and snow remain possible until one more bit arrives. Notice that the receiver decides as soon as it has a complete code. It has no reason to wait past that boundary.',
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
        note: 'An invented stream using the four-symbol code from Section 10. The slider lets the decoder see each bit in order.'
      },
      after: 'This is why the station can send reports back to back. It is also why a flip is dangerous. If rain’s 110 arrives as 100, the receiver sees 10 and 0, two valid codes for cloudy and clear. A code that saves space needs help on a noisy channel.'
    },
    {
      heading: 'Spend some bits on protection',
      text: 'A single flip can scramble a report. As a simple defense, send each bit three times and let the receiver pick the majority. With one flip, 111 can become 101 and still decode as 1. With two flips, the vote fails. Repetition makes individual bits easier to recover on a channel where flips are rare and independent, at the cost of three transmissions for each bit.\n\nAt one flip, the majority vote repairs which bit the station meant. At two flips, the two wrong copies agree and outvote the original. Slide between those settings and compare the repaired output. If disturbances often affect neighboring copies together, the benefit can be smaller than an analysis based on independent flips suggests.',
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
        note: 'An illustrative repetition code. Try two flips and watch the majority switch.'
      }
    },
    {
      heading: 'Find the radio’s speed limit',
      text: 'In Section 12, Shannon studies a link that sends 1,000 bits per second, with 0 and 1 equally likely at the input. Each bit flips independently with probability 1%. The missing information is about 81 bits per second.\n\nKnowing that about ten bits flipped tells the receiver far less than knowing their positions. There are many ways to scatter ten flips through a second’s worth of bits, and the decoder needs information to tell those patterns apart. The channel’s capacity is about 919 bits per second.\n\nThe raw bit rate counts every use of the radio, including uses needed to protect a message. The capacity counts how much new information those uses can jointly carry under the noise assumptions. Increasing the flip probability leaves the raw 1,000 uses per second unchanged but makes the receiver less certain which inputs produced its observations.',
      after: 'Theorem 11 shows that suitable long codes can make the error probability arbitrarily small at rates below capacity. To see why a long code helps, imagine putting legal messages far apart among all possible bit strings.\nA few flips then tend to land a received string close to the intended legal message. The theorem gives an achievable rate in the limit of long codes. A short weather packet can still arrive wrong, and sending every bit three times spends two thirds of the radio’s transmissions on copies.',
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
  takeaway: 'A source’s entropy sets the compression limit, and a noisy channel’s capacity sets the reliable transmission limit.',
  check: {
    question: 'The station starts reporting snow much more often. Why might its current code use more bits than necessary?',
    answer: 'Snow still takes three bits each time. The best code lengths depend on the new probabilities, so a shorter snow code may lower the average.\n\nCompare the average bit count across all the reports the station expects to send. Giving snow a one-bit code could make sense if it becomes the common case. Some other reports would then need longer codes so the receiver could still identify the boundaries.'
  }
}
