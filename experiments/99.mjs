export default {
  heading: "Repair the ending a checker reads",
  text: "An invented response has a greeting, the requested ending in bold, and a stray farewell. Move through three candidate forms to see what a literal exact-ending check reads.\nLook at the bottom line the checker receives, which is initially the farewell. Before moving the slider, decide whether removing that line should be sufficient. The next view stops after the required phrase but still shows the literal bold markers. At the last setting, notice that only the formatting characters have disappeared from that line. Predict each pass badge from what the checker now reads.",
  figure: {
    label: "Response variant",
    alt: "The farewell row disappears, then bold markers vanish and the ending check passes.",
    note: "The omitted greeting variant is another of the paper’s eight options.",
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
  after: "The loose metric tests multiple edits. Removing the last line and the asterisks exposes the expected text on this example. An actual request that forbade that farewell would need its own explicit check.\nThe raw notice ends in “See you there!” so a literal test fails. Once that line is removed the final visible prose is correct, but the asterisks still need to be handled. This illustrates a permissive way to count instruction following. If a service must submit unmodified plain text, the original two failures still affect the delivered notice."
}
