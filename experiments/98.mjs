export default {
  heading: "Which votes get a question into both sets?",
  text: "Main and Diamond are two sets of questions in GPQA. Each filled circle means someone agreed with the answer key. For this first count, Main needs at least one of two experts and no more than two of three people outside the field. Diamond needs both experts and at most one outsider. Try each question.",
  figure: {
    label: "Candidate item",
    alt: "Two expert votes and three nonexpert votes are compared with the raw Main and Diamond thresholds.",
    note: "These votes are made up. They show the first decisions before anyone reviews mistakes.",
    min: 1, max: 3, step: 1, value: 2, h: 248,
    draw(v, PI) {
const [experts, nonexperts] = [[0, 1], [1, 2], [2, 1]][v - 1]
      const main = experts >= 1 && nonexperts <= 2
      const diamond = experts === 2 && nonexperts <= 1
      let svg = PI.text(68, 62, 'Experts', 23, '#202238', 650, 'start') + PI.text(68, 122, 'Nonexperts', 23, '#202238', 650, 'start')
      for (let i = 0; i < 2; i++) svg += PI.circle(306 + 68 * i, 54, 19, i < experts ? '#9274e9' : '#ebE7f2', '#8b7cae')
      for (let i = 0; i < 3; i++) svg += PI.circle(306 + 68 * i, 114, 19, i < nonexperts ? '#9274e9' : '#ebe7f2', '#8b7cae')
      svg += PI.tag(189, 190, main ? 'Main · kept' : 'Main · removed', main ? '#c3e9de' : '#efeaf2', '#34295b', 229)
      svg += PI.tag(451, 190, diamond ? 'Diamond · kept' : 'Diamond · removed', diamond ? '#c3e9de' : '#efeaf2', '#34295b', 238)
      return svg
    },
    readout(v) {
return ['Item 1 has zero initial expert agreements, so it meets neither raw threshold.', 'Item 2 passes main with one expert agreement, but fails Diamond.', 'Item 3 passes both sets with two expert agreements and one nonexpert agreement.'][v - 1]
    }
  },
  after: "With two specialists and one outsider agreeing with the key, the question clears both sets of rules here. With one specialist and two outsiders it clears only Main. Later review can change the final decision."
}
