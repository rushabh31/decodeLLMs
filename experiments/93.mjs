export default {
  heading: "Allocate cache pages as tokens arrive",
  text: "An invented request uses four slots per KV-cache page. Move the request length from one to twelve tokens. New logical pages map to physical slots 2, 0, and 3 in that order.",
  figure: {
    label: "Tokens in request",
    alt: "Token marks fill across noncontiguous pages as the logical prefix grows.",
    note: "Page numbers and capacity are chosen for this teaching example.",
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
      return `${v} tokens use ${blocks} pages with ${4 * blocks - v} unused slots in the last page.`
    }
  },
  after: "The page table keeps the logical token order even when physical pages are scattered. Waste within the last allocated page is bounded by the page size minus one."
}
