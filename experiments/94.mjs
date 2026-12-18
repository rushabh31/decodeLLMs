export default {
  heading: "Watch rejected probability move",
  text: "The target assigns 60% probability to A and 40% to B. In this two-token example, change the draft’s probability of A in ten-point steps.",
  figure: {
    label: "Draft A (×10%)",
    alt: "The split in the draft bar shifts, while the output split stays fixed.",
    note: "The outlined center segment marks draft mass that needs correction.",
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
  after: "Verification accepts the shared part of each distribution. Rejected mass fills the target’s shortfall, keeping the final output at 60% A even when the draft varies."
}
