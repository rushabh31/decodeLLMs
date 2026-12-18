import {sourceNames} from './upstream.mjs'
import {themeButton,themeHead} from './theme.mjs'
import {icon as mark,logo} from './identity.mjs'
export {mark}
const paths = {
  book: 'M2 5q5-2.5 10 0 5-2.5 10 0v15q-5-2.5-10 0-5-2.5-10 0ZM12 5v15',
  save: 'M5 5Q5 3 7 3H17Q19 3 19 5V21L12 16.5 5 21Z',
  order: 'M8 4v16M4 16l4 4 4-4M16 20V4M12 8l4-4 4 4',
  shuffle: 'M3 6H5C11 6 12 18 18 18H21M18 15L21 18 18 21M18 3L21 6 18 9M21 6H18C15.8 6 14.5 7.6 13.6 9M3 18H5C7.2 18 8.7 16 9.8 14.6',
  search: 'M18.5 10.5a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM16.4 16.4 21.3 21.3',
  grid: 'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
  year: 'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM3 10H21M8 3v4M16 3v4',
  down: 'M6 9L12 15 18 9',
  up: 'M5 10l7-7 7 7M12 4v17',
  x: 'M6 6L18 18M18 6L6 18',
}
const icon = key => `<svg class="icon ${key}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[key]}"/></svg>`

// decodeLLMs's fox, taking a closer look. The book and glasses are drawn
// around the same muzzle and tufts as the fox in the diffusion lesson.
const star = (x,y,size,color) => `<path transform="translate(${x} ${y}) scale(${size})" fill="${color}" d="M0 -13Q1 -2 11 0Q1 1 0 13Q-1 1 -11 0Q-1 -2 0 -13Z"/>`
export const readingFox = `<svg class="scene" viewBox="0 0 490 246" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
<ellipse cx="240" cy="224" rx="226" ry="9" fill="#ede9ff"/>
<g stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(354 44) rotate(-13 52 35)">
    <path d="M0 12L48 0 96 12 48 36 0 12V58L48 0 96 58 48 36 0 58 48 72 96 12V58L48 72 0 12" fill="none" stroke="#ad9ee9" stroke-width="2.5"/>
    <g fill="#19b8a0"><circle cy="12" r="7.5"/><circle cy="58" r="7.5"/></g>
    <g fill="#8666ec"><circle cx="48" r="8.5"/><circle cx="48" cy="36" r="8.5"/><circle cx="48" cy="72" r="8.5"/></g>
    <g fill="#fb9e39"><circle cx="96" cy="12" r="7.5"/><circle cx="96" cy="58" r="7.5"/></g>
  </g>
  <g transform="translate(33 76) rotate(-12)">
    <path d="M0 0V56H76" stroke="#9388bb" stroke-width="3" fill="none"/>
    <path d="M7 44C29 45 31 2 45 13Q61 26 73 3L73 49H7Z" fill="#daf5f1"/>
    <path d="M7 44C29 45 31 2 45 13Q61 26 73 3" fill="none" stroke="#16aa99" stroke-width="4"/>
    <circle cx="73" cy="3" r="6" fill="#16aa99"/>
  </g>
  <text x="86" y="48" fill="#6340cc" transform="rotate(-10 86 48)" style="font:600 34px Pen,cursive">Aha!</text>
  <path d="M146 49l14 6M151 33l14 12M159 67l-11 1" stroke="#805cdf" stroke-width="3.4"/>
  <g fill="#77d5ba">
    <path d="M58 214C15 209 0 178 15 180Q32 180 58 214M53 208C29 200 12 139 34 151Q48 155 53 208"/>
    <path d="M409 218C419 173 445 146 453 165Q458 177 409 218M416 219C442 191 478 178 475 194Q473 207 416 219"/>
  </g>
  <path d="M397 222Q433 144 418 147Q405 143 397 222M411 222Q478 217 462 207Q447 201 411 222" fill="#26b29e"/>
  <path d="M276 198C339 180 373 190 385 121C440 170 398 236 304 222Z" fill="#e25416"/>
  <path d="M274 210C321 158 363 183 385 121Q397 206 274 210" fill="#ff842f"/>
  <path d="M337 171Q372 161 385 121Q411 142 407 173L396 166 390 183 377 168 364 178 358 164 351 174Z" fill="#fff4da"/>
  <path d="M178 125Q128 187 164 219H319Q353 194 300 125Z" fill="#ec601a"/>
  <g transform="rotate(4 241 105)">
    <path d="M174 91Q162 38 176 10Q198 15 222 46H264Q289 16 312 10Q322 43 309 91Z" fill="#ff832d"/>
    <path d="M182 78Q174 57 180 26Q199 40 210 59ZM276 57Q291 35 305 26Q312 50 300 77Z" fill="#d9501b"/>
    <path d="M147 116L161 101L153 101Q176 81 185 63Q198 39 242 39Q286 40 299 66Q312 86 329 100L320 100L335 116Q292 159 242 159Q182 159 147 116Z" fill="#ff832d"/>
    <path d="M147 116Q196 91 242 122Q285 92 335 116Q316 141 288 146L298 149Q241 175 184 149L193 145Q172 142 147 116Z" fill="#fff8df"/>
    <g fill="#fa956f"><ellipse cx="185" cy="121" rx="10" ry="5.5"/><ellipse cx="297" cy="121" rx="10" ry="5.5"/></g>
    <g fill="#242237">
      <ellipse cx="209" cy="100" rx="6" ry="8"/><ellipse cx="274" cy="100" rx="6" ry="8"/>
      <path d="M228 118Q227 110 242 111Q257 110 255 118Q242 136 228 118"/>
    </g>
    <g fill="#fff"><circle cx="211" cy="97" r="2"/><circle cx="276" cy="97" r="2"/></g>
    <g stroke="#29243c" fill="none">
      <path d="M242 123V128M233 132Q239 134 242 128Q245 134 251 132" stroke-width="2.6"/>
      <g stroke-width="4">
        <circle cx="206" cy="98" r="23"/><circle cx="277" cy="98" r="23"/>
        <path d="M170 87L183 93M230 96Q241 89 253 96M300 92L312 85"/>
      </g>
    </g>
  </g>
  <path d="M242 161Q204 135 155 135L157 145L242 174L331 142 330 131Q276 134 242 161" fill="#fff6dd" stroke="#e5cab4" stroke-width="2.5"/>
  <path d="M242 161Q204 144 153 138M242 161Q287 143 332 136" stroke="#f2ddc6" fill="none" stroke-width="2.5"/>
  <path d="M238 161L147 139 155 209 236 229H248L329 208 338 136 246 161" stroke="#5035b2" stroke-width="6" fill="#8264ed"/>
  <path d="M242 161H246L338 136 329 208 246 229H242" fill="#6547cf"/>
  <path d="M237 163V227Q242 230 247 227V163Z" fill="#472fa7"/>
  ${star(289,182,1.5,'#fff3bc')}${star(302,169,.58,'#fff3bc')}
  <path d="M179 213L192 217V237L185 231 179 234Z" fill="#fcad37"/>
  <path d="M144 194Q133 169 151 166Q167 164 168 177Q169 187 158 192Q151 196 144 194M337 193Q351 168 332 165Q315 164 316 178Q317 190 337 193" fill="#342a43"/>
  <path d="M148 179l6-2M329 176l6 2" stroke="#66536d" stroke-width="3"/>
  <g transform="translate(31 202) scale(.81 1)">
    <path d="M0 0H99Q110 9 99 21H0Z" fill="#fff3df" stroke="#7758dc" stroke-width="5"/>
    <path d="M0 0H89Q99 10 89 21H0Q-7 11 0 0" fill="#9479ef"/>
    <path d="M8 7H22M8 13H36" stroke="#d7cafd" stroke-width="2.5"/>
    <path d="M127 -20H29Q20 -9 29 -1H127" fill="#fff3df" stroke="#13a18e" stroke-width="5"/>
    <path d="M127 -20H43Q34 -9 43 -1H127Q133 -11 127 -20" fill="#37c6ad"/>
    <path d="M111 -18V-4M116 -18V-4" stroke="#127d79" stroke-width="3"/>
    <g transform="rotate(5 103 -20)">
      <path d="M14 -38H89Q97 -29 89 -19H14" fill="#fff7ea" stroke="#f08a34" stroke-width="5"/>
      <path d="M14 -38H77Q84 -27 77 -19H14Q9 -28 14 -38" fill="#ffbc47"/>
      <path d="M21 -29H39" stroke="#fff3c9" stroke-width="3"/>
    </g>
  </g>
  ${star(18,48,.87,'#ffb929')}${star(127,119,1.15,'#ffb929')}${star(361,20,.76,'#ffb929')}${star(465,121,1.1,'#ffb929')}
  ${star(65,140,.53,'#ad94fa')}${star(332,34,.55,'#ad94fa')}${star(346,117,.66,'#ad94fa')}
</g>
</svg>`

const escape = input => String(input).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const shortCategories = {
  'Natural Language Processing (NLP)': 'Natural language processing',
  'Large Language Models and Foundation Models': 'LLMs & foundation models',
  'Meta-Learning and Few-Shot Learning': 'Meta & few-shot learning',
  'Generative and Multimodal AI': 'Generative & multimodal AI',
  'AI Ethics and Fairness': 'AI ethics & fairness',
  'Foundational Papers': 'Foundational papers',
  'Deep Learning': 'Deep learning',
  'Machine Learning': 'Machine learning',
  'Graph Neural Networks': 'Graph neural networks',
  'Computer Vision': 'Computer vision',
  'Reinforcement Learning': 'Reinforcement learning'
}
const selectedNames = {
  'Natural Language Processing (NLP)': 'NLP',
  'Large Language Models and Foundation Models': 'LLMs',
  'Meta-Learning and Few-Shot Learning': 'Meta-learning',
  'Generative and Multimodal AI': 'Generative AI',
  'AI Ethics and Fairness': 'AI ethics',
  'Foundational Papers': 'Foundations',
  'Deep Learning': 'Deep learning',
  'Machine Learning': 'ML',
  'Graph Neural Networks': 'GNNs',
  'Computer Vision': 'Vision',
  'Reinforcement Learning': 'RL',
}
const categoryColor = {
  'Foundational Papers': 'purple', 'Machine Learning': 'teal', 'Generative and Multimodal AI': 'blue',
  'Natural Language Processing (NLP)': 'pink', 'Computer Vision': 'orange', 'AI Ethics and Fairness': 'pink',
  'Reinforcement Learning': 'teal', 'Meta-Learning and Few-Shot Learning': 'blue', 'Graph Neural Networks': 'orange',
}
const aliases = {
  diffusion:'DDPM', latent:'LDM', forest:'RF', matching:'FSL',
  esl:'ESL The Elements of Statistical Learning Data Mining Inference and Prediction',
  hog:'HOG Dalal Triggs', cot:'Chain of Thought CoT', 'meta-lstm':'Optimization as a Model for Few Shot Learning Ravi Larochelle',
  gin:'GIN graph isomorphism network', 'patchy-san':'Learning Convolutional Networks for Graphs PATCHY SAN',
  l2l:'learned optimizer Learning to learn', gpt2:'GPT 2 GPT2', gpt3:'GPT 3 GPT3',
  'faster-rcnn':'Faster RCNN region proposal', a3c:'A3C asynchronous advantage actor critic', lottery:'lottery ticket pruning',
  shannon:'entropy', proto:'ProtoNet', shades:'bias'
}
function card({id, name, headline, title, year, authors, category}, i) {
  const names = (sourceNames.get(id)??[]).filter(r=>r.title!==title).map(r=>r.title+' '+r.year).join(' ')
  const label = shortCategories[category] || category
  return `<article data-id="${escape(id)}" data-year="${escape(year)}" data-category="${escape(category)}" data-keywords="${escape(names)} ${escape(title)} ${escape(authors)} ${escape(selectedNames[category]||'')} ${aliases[id]||''}">
      <a href="papers/${escape(id)}.html" title="${escape(title)}">
        <div class="cover"><img width="550" height="250" src="assets/${escape(id)}.svg" alt="" ${i>=6?'loading="lazy"':''}></div>
        <div class="meta"><span class="${categoryColor[category] || 'purple'}">${escape(label)}</span><span class="dot" aria-hidden="true">·</span><time>${escape(year)}</time></div>
        <h2>${escape(name)}</h2>
        <p>${escape(headline)}</p>
        <small>${escape(title)} · ${escape(authors)}</small>
      </a>
      <button type="button" class="bookmark" aria-label="Save ${escape(name)}" aria-pressed="false" title="Save paper">${icon('save')}</button>
    </article>`
}

export function home(catalog) {
  const years = Array.from(new Set(catalog.map(item=>item.year))).sort((a,b)=>b-a)
  const categories = Array.from(new Set(catalog.map(item=>item.category))).sort()
  const options = values => values.map(item=>`<option data-short="${escape(selectedNames[item]||item)}">${escape(item)}</option>`).join('')
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>decodeLLMs · AI papers, illustrated</title>
  <meta name="description" content="Learn the ideas behind landmark AI research papers with interactive diagrams, worked examples and step-by-step visual guides. Browse by category or publication year.">
  <meta property="og:image" content="https://decodellms.com/share.png">
  <meta property="og:title" content="decodeLLMs · AI papers, illustrated">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="data:image/svg+xml,${encodeURIComponent(mark)}">
  <link rel="stylesheet" href="assets/fonts.css">
  <link rel="stylesheet" href="assets/home.css">
  <script src="assets/home.js" defer></script>
  <noscript><style>.tools,.filters,.bookmark,.sort,#reset{display:none!important}</style></noscript>
${themeHead}</head>
<body id="top">
  <a class="skip" href="#library">Skip to papers</a>
  <header>
    <nav class="wrap" aria-label="Main">
      <a class="logo" href="index.html" aria-label="decodeLLMs home">${logo}</a>
      <div class="tools">${themeButton}
        <a id="all" href="index.html" aria-current="page">${icon('book')}Library</a>
        <a id="saved" href="?saved=1">${icon('save')}Saved<span id="savedCount" hidden></span></a>
        <button id="shuffle" type="button" title="Open a random paper" aria-label="Surprise me with a random paper">${icon('shuffle')}<span>Surprise me</span></button>
      </div>
    </nav>
  </header>
  <main class="wrap">
    <div class="hero">
      <div id="welcome">
        <h1>AI papers, <span>illustrated.</span></h1>
        <p>Explore the ideas behind landmark AI research with interactive diagrams and step‑by‑step explanations.</p>
      </div>
      <div id="shelf" hidden>
        <h1>Saved <span>papers</span></h1>
        <p>Your reading list is saved in this browser.</p>
      </div>
      ${readingFox}
    </div>
    <section id="library" tabindex="-1" aria-label="Paper library">
      <div class="filters" id="filters" role="search" aria-label="Find a paper">
        <div class="field query">
          ${icon('search')}
          <input id="q" type="search" aria-label="Search papers, topics or authors" placeholder="Search papers or authors" autocomplete="off" spellcheck="false">
          <button type="button" id="erase" aria-label="Clear search" hidden>${icon('x')}</button>
        </div>
        <label class="field category">
          ${icon('grid')}<span id="label" aria-hidden="true">All categories</span>
          <select id="category" aria-label="Category"><option value="">All categories</option>${options(categories)}</select>
          ${icon('down')}
        </label>
        <label class="field year">
          ${icon('year')}
          <select id="year" aria-label="Publication year"><option value="">All years</option>${options(years)}</select>
          ${icon('down')}
        </label>
      </div>
      <div class="results" id="results">
        <div class="summary">
          <strong role="status" aria-atomic="true" id="count">${catalog.length} guides</strong>
          <button type="button" id="reset" hidden>Clear filters</button>
        </div>
        <label class="sort">${icon('order')}
          <select id="sort" aria-label="Sort by">
            <option value="">Curated order</option><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="az">Name A–Z</option>
          </select>
          ${icon('down')}
        </label>
      </div>
      <div id="cards">
        ${catalog.map(card).join('\n        ')}
      </div>
      <div class="empty" id="nothing" hidden>
        ${icon('search')}
        <h2>No papers found</h2>
        <p>Try another keyword or clear your filters.</p>
        <button type="button" id="clear">Clear filters</button>
      </div>
      <div class="empty" id="noSaved" hidden>
        ${icon('save')}
        <h2>No saved papers yet</h2>
        <p>Use the bookmark on a paper to save it here.</p>
        <a href="index.html">Browse the library</a>
      </div>
    </section>
  </main>
  <footer class="wrap"><span>Selected from <a href="https://github.com/awelist/awesome-ai-research-papers">Awesome AI Research Papers</a></span><div class="more"><a href="branding.html">Brand kit</a><a href="marketing.html">About the library</a><a href="#top">Back to top ${icon('up')}</a></div></footer>
  <div role="status" id="message" aria-live="polite"></div>
</body></html>`
}
