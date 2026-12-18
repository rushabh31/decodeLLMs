export default {
  heading: "Find the right poem in the chat",
  text: "Four invented chat turns ask for a poem about rain or snow. Move the requested rain-poem number. The matching request and its reply light up together.",
  figure: {
    label: "Rain-poem number",
    alt: "The highlight advances across matching topics and selects their replies.",
    note: "This toy transcript illustrates the ordered retrieval subtask.",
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
  after: "The rank refers to the rain requests only. The first snow request occupies a turn in the transcript but contributes nothing to the rain-poem count."
}
