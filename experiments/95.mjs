export default {
  heading: "Which words can the checker see?",
  text: "Start with “The blue.” For this smaller tree, use just “shirt fits” and “bag costs.” Select “fits” and trace back one step. Which word came before it? Now choose “costs” and follow that branch back to the start.",
  figure: {
    label: "Token being checked",
    alt: "A root and two first-level branches show the permitted past for the selected node.",
    note: "The highlighted words are the ones the program can read for that check. We use made-up sentences.",
    min: 1, max: 4, step: 1, value: 2, h: 248,
    draw(v, PI) {
const nodes = [
        [320, 43, 'The blue', -1],
        [158, 123, 'shirt', 0],
        [482, 123, 'bag', 0],
        [158, 204, 'fits', 1],
        [482, 204, 'costs', 2],
      ]
      const path = new Set()
      for (let index = v; index >= 0; index = nodes[index][3]) path.add(index)
      let svg = ''
      nodes.forEach(([x, y, name, parent], i) => {
        if (parent >= 0) {
          const [px, py] = nodes[parent]
          svg += PI.line(px, py + 24, x, y - 24, path.has(i) ? '#7152dc' : '#c5c0d2', path.has(i) ? 6 : 2)
        }
      })
      nodes.forEach(([x, y, name], i) => {
        svg += PI.tag(x, y, name, i === v ? '#c6b1f8' : path.has(i) ? '#dfd3ff' : '#efedf4', '#4935a0', 155, 48)
      })
      return svg
    },
    readout(v) {
return ['Shirt checks its score using “The blue.”', 'Bag checks its score using “The blue.”', 'Fits checks its score using “The blue shirt.”', 'Costs checks its score using “The blue bag.”'][v - 1]
    }
  },
  after: "In this smaller drawing “fits” follows “shirt” and “costs” follows “bag”. In the larger tree above, the two copies of “costs” each get their own check because they follow different words."
}
