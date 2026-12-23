export default {
  heading: "Where is the second poem about rain?",
  text: "The requests are for poems about rain, snow, rain and rain. Move the selector from first to second to third rain poem. The snow poem stays in the chat but doesn’t count toward the three.",
  figure: {
    label: "Rain-poem number",
    alt: "The second match moves to transcript turn 3 and the third moves to turn 4.",
    note: "These lines are made up. The real test uses replies from longer conversations.",
    min: 1, max: 3, step: 1, value: 2, h: 248,
    draw(v, PI) {
const chats = [['Rain', 'Tin roofs'], ['Snow', 'White path'], ['Rain', 'Slow drops'], ['Rain', 'Wet shoes']]
      const selected = [0, 2, 3][v - 1]
      let svg = PI.text(160, 31, 'Requested topic') + PI.text(471, 31, 'Assistant reply')
      chats.forEach(([topic, reply], i) => {
        const y = 65 + i * 49
        const active = selected === i
        svg += PI.tag(160, y, topic, active ? '#dfd3ff' : '#f2edf9', '#4935a0', 226, 38)
        svg += PI.arrow(279, y, 350, y, active ? '#7152dc' : '#bbb7d0', active ? 5 : 2)
        svg += PI.tag(471, y, reply, active ? '#d4f1e7' : '#eff1f5', '#234948', 226, 38)
      })
      return svg
    },
    readout(v) {
const answers = ['Tin roofs, at transcript turn 1', 'Slow drops, at transcript turn 3', 'Wet shoes, at transcript turn 4']
      return `Rain poem ${v} → ${answers[v - 1]}.`
    }
  },
  after: "“Tin roofs” is first. The snow poem takes a turn but doesn’t count. “Slow drops” is the second rain poem on turn 3, and “Wet shoes” is third on turn 4."
}
