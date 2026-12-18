export default {
  heading: "See which validator votes admit an item",
  text: "Three invented items each have two expert votes and three nonexpert votes. Move between them to test the raw vote thresholds from Table 2.\nRead the expert row separately from the nonexpert row. A fill means the validator matched the key. Predict which candidate crosses the harder threshold before moving the control. At one expert and two nonexperts, compare the Main and Diamond boxes and count which test the candidate fails. At two experts and one nonexpert, both boxes should light up under the raw procedure.",
  figure: {
    label: "Candidate item",
    alt: "Vote counts and the highlighted subset membership change from item to item.",
    note: "A filled dot is an answer that agrees with the question’s key. Post-hoc expert corrections can change the final inclusion decision.",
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
  after: "A strong reference item should show expert agreement and pose difficulty to people outside the specialty. The paper also reviewed selected disagreements after showing the author’s explanation.\nThese are raw eligibility cases. In the paper’s actual curation, disagreement could prompt a closer look, and a clear correction by the second expert could alter eligibility. The experiment leaves that review aside so you can practice the vote thresholds first. The deeper exercise restores the missing adjudication step."
}
