export default {
  heading: "When do you need a fresh page?",
  text: "Each page holds four pieces of text. The free pages happen to be numbered 2, 0 and 3 in the order you get them. Grow the reply one piece at a time. Which step makes you ask for the next page?",
  figure: {
    label: "Tokens in request",
    alt: "After one full page the next logical tokens fill physically earlier page 0. Page 3 is assigned when token nine arrives.",
    note: "The page locations and four-slot capacity are invented.",
    min: 1, max: 12, step: 1, value: 6, h: 248,
    draw(v, PI) {
const physicalPages = [2, 0, 3]
      let svg = PI.text(320, 30, 'Physical cache pages')
      for (let page = 0; page < 4; page++) {
        const x = 24 + 150 * page
        const order = physicalPages.indexOf(page)
        const fill = order < 0 ? 0 : Math.max(0, Math.min(4, v - 4 * order))
        svg += PI.rect(x, 59, 142, 115, fill > 0 ? '#e8dfff' : '#f3f0f7', 12)
        svg += PI.text(x + 71, 93, `Page ${page}`, 22)
        for (let cell = 0; cell < 4; cell++) {
          svg += PI.rect(x + 14 + cell * 30, 116, 23, 34, cell < fill ? '#8e73ea' : '#ddd8e7', 5)
        }
      }
      svg += PI.text(320, 214, `Logical order: ${physicalPages.slice(0, Math.ceil(v / 4)).join(' → ')}`, 24)
      return svg
    },
    readout(v) {
const blocks = Math.ceil(v / 4)
      const unused = 4 * blocks - v
      return `${v} ${v === 1 ? "token uses" : "tokens use"} ${blocks} ${blocks === 1 ? "page" : "pages"} with ${unused} unused ${unused === 1 ? "slot" : "slots"} in the last page.`
    }
  },
  after: "At five pieces you start page 0. At nine you start page 3. Read pages 2, 0 and 3 in that order. Only the last page still has empty spaces."
}
