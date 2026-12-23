export default {
  heading: "How does the overall grade move when history gets more questions?",
  text: "Out of 100 questions, choose how many are history questions. The student gets 80% right in history and 40% in physics. Start with 50 of each. Then try 10 history questions and 90 history questions.",
  figure: {
    label: "History share (×10%)",
    alt: "Two subject scores stay fixed while their proportions in the overall grade change.",
    note: "All scores and proportions in this arithmetic exercise are invented.",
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
  after: "With 10 history questions Ana gets 8 + 36 = 44 right. With 90 she gets 72 + 4 = 76 right. Her skill in each subject stayed exactly the same."
}
