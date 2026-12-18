export default {
  heading: "Read only the matching branch",
  text: "Two invented candidate continuations share the prompt “The blue.” Change the token being checked and find which earlier positions the tree mask lets it read.\nStart with “shirt,” then move the control to “bag” and see which node shares the root line. At “fits,” predict which earlier word can affect its score. The highlighted path should include “shirt” and “the blue” while excluding even a nearby word on another branch. At the “costs” position the branch changes. Read the highlighting as an allowed context, not as a claim about the next word’s score.",
  figure: {
    label: "Token being checked",
    alt: "The highlighted path reaches the selected candidate and excludes siblings.",
    note: "Positions at the same depth can lie on different branches.",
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
  after: "With the mask, “fits” is scored after “shirt,” and “costs” after “bag.” Packing both paths into the same computation preserves each token’s own context.\nA first-level token reads the common prompt. A child sees that prompt plus the particular earlier word on its own branch. The two displayed child scores could differ even for identical spellings, since each reads a different history. Masking makes the packed score match the score of its own candidate prefix."
}
