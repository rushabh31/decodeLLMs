export default {
  heading: "Change the subject mix and keep the scores",
  text: "A model scores 80% in history and 40% in physics in this invented benchmark. Move the fraction of history questions from 10% to 90%. Each subject’s score stays fixed.",
  figure: {
    label: "History share (×10%)",
    alt: "The subject mixture proportions and the combined score bar both change.",
    note: "This arithmetic exercise makes no claim about MMLU’s actual subject proportions.",
    min: 1, max: 9, step: 1, value: 5, h: 248,
    draw(v, PI) {
const p = v / 10
      const score = 0.8 * p + 0.4 * (1 - p)
      const x = q => 55 + 530 * q
      let svg = PI.text(55, 35, 'Question mix', 23, '#202238', 650, 'start')
      svg += PI.rect(55, 55, 530 * p, 46, '#dacefa', 6)
      svg += PI.rect(x(p), 55, 530 * (1 - p), 46, '#c3e9de', 6)
      svg += PI.text(x(p / 2), 86, 'H', 22) + PI.text(x((1 + p) / 2), 86, 'P', 22)
      svg += PI.text(55, 151, 'Combined accuracy', 23, '#202238', 650, 'start')
      svg += PI.rect(55, 171, 530, 46, '#eeebf4', 6)
      svg += PI.rect(55, 171, 530 * score, 46, '#987fe4', 6)
      svg += PI.text(x(score) + 12, 201, Math.round(100 * score) + '%', 23, '#382e69', 650, 'start')
      return svg
    },
    readout(v) {
return `${10 * v}% history and ${100 - 10 * v}% physics give ${40 + 4 * v}% overall accuracy.`
    }
  },
  after: "The overall MMLU score is weighted by the question counts. Cross-test comparisons can change when datasets use different subject mixtures, even with the same underlying capability profile."
}
