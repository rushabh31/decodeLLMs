export default {
  heading: "Which edit makes an exact ending pass?",
  text: "This time the required ending is “Doors open at nine.” Start at version 1. Then remove the farewell after it. Look for the stars around the sentence that make it appear bold. Now remove those too. When do the last characters match exactly?",
  figure: {
    label: "Response variant",
    alt: "Three versions show the bottom line with a farewell, bold markers or plain required text.",
    note: "These are three invented versions of the notice. The more forgiving check can try eight ways of reading a reply.",
    min: 1, max: 3, step: 1, value: 2, h: 248,
    draw(v, PI) {
const lines = ['Here is the notice.', v < 3 ? '**Doors open at nine.**' : 'Doors open at nine.']
      if (v === 1) lines.push('See you there!')
      let svg = PI.text(63, 30, 'Text sent to the checker', 24, '#202238', 650, 'start')
      lines.forEach((line, i) => {
        const y = 61 + i * 46
        svg += PI.rect(62, y - 22, 516, 40, i === lines.length - 1 ? '#ded1ff' : '#f1edf7', 8)
        svg += PI.text(82, y + 6, line, 22, '#3d315e', 600, 'start')
      })
      svg += PI.tag(320, 216, v === 3 ? 'Exact ending passes' : 'Exact ending fails', v === 3 ? '#d4f1e7' : '#f4e5ef', '#3d315e', 330, 47)
      return svg
    },
    readout(v) {
return ['Raw text ends with “See you there!” The ending check fails.', 'After dropping the farewell, bold asterisks still prevent an exact match.', 'Removing both the farewell and the asterisks makes the exact ending pass.'][v - 1]
    }
  },
  after: "The stars that make the sentence look bold are still in the written reply. Removing them too gives an exact match. A more forgiving check can ignore those marks."
}
