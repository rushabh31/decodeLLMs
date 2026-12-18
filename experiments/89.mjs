export default {
  heading: "Test a problem against the difficulty filter",
  text: "The LIMO authors retained problems that their reference model solved in one to three of 32 attempts for one candidate pool. Move the number of successes in this invented sample of runs.\nMove the slider to zero successes and look at the selection gate. A hard question alone is not enough to put it in this pool. Advance to one, two, and three and read how much of the row is filled. Now compare four successes with three. Only one tile changes, yet crossing the threshold changes whether the prompt survives.",
  figure: {
    label: "Verified attempts",
    alt: "Successful tiles turn purple and the selection gate changes when the count leaves the band.",
    note: "The illustrated rule applies to that difficult pool, one source of LIMO examples.",
    min: 0, max: 6, step: 1, value: 3, h: 222,
    draw(v, PI) {
let svg = PI.text(320, 30, '32 sampled attempts')
      for (let i = 0; i < 32; i++) {
        svg += PI.rect(96 + i % 16 * 28, 49 + 32 * Math.floor(i / 16), 22, 22, i < v ? '#8e73ea' : '#ece9f4', 4)
      }
      const kept = v >= 1 && v <= 3
      svg += PI.arrow(320, 116, 320, 150, kept ? '#7152dc' : '#8d899e', 4)
      svg += PI.tag(320, 184, kept ? 'Keep in difficulty pool' : v === 0 ? 'No verified solution' : 'Above difficulty band', kept ? '#d4f1e7' : '#f4e8ef', '#3f365f', 362, 51)
      return svg
    },
    readout(v) {
const decision = v === 0 ? 'no verified success' : v <= 3 ? 'retained in the difficult pool' : 'above the retained band'
      return `${v} / 32 solved (${(100 * v / 32).toFixed(1)}%). Decision: ${decision}.`
    }
  },
  after: "The task can move out of the selected band when the reference model changes. The filter measures difficulty relative to this sampler and also requires at least one verified solution.\nFor three successes, the rate is roughly 9.4%. At four it is 12.5%, so four is beyond the band even though the problem remains difficult. Changing the stronger model or how it samples solutions could shift the same problem several tiles without editing the question itself."
}
