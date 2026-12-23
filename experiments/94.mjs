export default {
  heading: "What if the helper suggests A too often?",
  text: "Imagine 100 replies. The main writer would choose A about 60 times and B about 40. Change how often the helper suggests A. Watch how many suggestions can stay and which ones need replacing.",
  figure: {
    label: "Draft A (×10%)",
    alt: "The draft split changes. The output split shows 60/40 for every setting.",
    note: "After a rejection, only choices short of their target share can gain the missing chance.",
    min: 2, max: 9, step: 1, value: 7, h: 248,
    draw(v, PI) {
const qa = v / 10
      const p = 0.6
      const x = q => 64 + 512 * q
      let svg = PI.text(64, 34, 'Draft probabilities', 24, '#202238', 650, 'start')
      svg += PI.rect(x(0), 53, 512 * qa, 55, '#d9c8fb', 7)
      svg += PI.rect(x(qa), 53, 512 * (1 - qa), 55, '#c3e9de', 7)
      svg += PI.text(x(qa / 2), 87, 'A', 22) + PI.text(x((1 + qa) / 2), 87, 'B', 22)
      if (qa !== p) svg += PI.rect(x(Math.min(qa, p)), 47, 512 * Math.abs(qa - p), 66, 'none', 5, '#855784', 3)
      svg += PI.text(64, 158, 'Output after correction', 24, '#202238', 650, 'start')
      svg += PI.rect(x(0), 177, 512 * p, 55, '#d9c8fb', 7)
      svg += PI.rect(x(p), 177, 512 * (1 - p), 55, '#c3e9de', 7)
      svg += PI.text(x(p / 2), 211, 'A · 60%', 22) + PI.text(x((1 + p) / 2), 211, 'B · 40%', 22)
      return svg
    },
    readout(v) {
const rejected = Math.abs(10 * v - 60)
      return `Draft A is ${10 * v}%. ${rejected}% of draft mass is ${rejected ? 'redirected to ' + (v > 6 ? 'B.' : 'A.') : 'rejected. Draft and target agree.'}`
    }
  },
  after: "Out of 100 suggestions, 70 A’s leave only 30 B’s. Switch 10 A’s to B to reach 60 and 40. If the helper suggests only 50 A’s, make the opposite switch. The real method makes these corrections by chance."
}
