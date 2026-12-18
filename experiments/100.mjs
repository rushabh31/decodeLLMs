export default {
  heading: "Choose a transformation from examples",
  text: "An invented ARC demonstration starts from a mark in row 1, column 3, then adds one in row 3, column 1. Select a candidate rule and inspect the predicted output beside the demonstrated one.\nBegin with one marked cell at row one, column three. For each rule in the slider, predict the newly added coordinate before looking at the candidate panel. Try the move-down rule first, then compare it with diagonal reflection. Look at the original square too. Each of these rules preserves it and adds one more mark, so the crucial difference is the location of the second mark.",
  figure: {
    label: "Candidate grid rule",
    alt: "The predicted added square moves among candidate output cells.",
    note: "The two panels compare whole grids, and a single mismatched cell fails.",
    min: 1, max: 3, step: 1, value: 2, h: 248,
    draw(v, PI) {
const choices = [[1, 2], [2, 0], [0, 1]]
      let svg = PI.text(161, 27, 'Demonstration output') + PI.text(479, 27, 'Candidate output')
      for (const [side, [extraRow, extraCol]] of [[0, [2, 0]], [1, choices[v - 1]]]) {
        for (let row = 0; row < 4; row++) {
          for (let col = 0; col < 4; col++) {
            const original = row === 0 && col === 2
            const extra = row === extraRow && col === extraCol
            svg += PI.rect(89 + 318 * side + 36 * col, 45 + 36 * row, 31, 31, original || extra ? '#9374e9' : '#efedf6', 4)
          }
        }
      }
      svg += PI.text(479, 220, ['Move down', 'Reflect diagonally', 'Move left'][v - 1], 22, '#4935a0')
      return svg
    },
    readout(v) {
return ['Adding a cell below the original gives row 2, column 3. The grid differs.', 'Diagonal reflection adds row 3, column 1. Every cell matches.', 'Adding a cell to the left gives row 1, column 2. The grid differs.'][v - 1]
    }
  },
  after: "The demonstration matches diagonal reflection for this example. On a new asymmetric example, the same rule moves a different coordinate and can be tested again.\nMove down produces row two, column three. Move left produces row one, column two. Reflecting swaps the coordinates and produces row three, column one, which matches the demonstrated second square. A distinct marked cell in a later example would let you check that the candidate follows the same coordinate operation instead of storing one fixed placement."
}
