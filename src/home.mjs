import {categories as extraCategories,sourceList,top100,listName,topics} from './collection.mjs'
import {readingFox} from './fox.mjs'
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
  ...Object.fromEntries(extraCategories),[listName]:listName,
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
  ...Object.fromEntries(topics.map((topic,i)=>[topic,['purple','orange','teal','pink','blue'][i%5]])),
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
function card({id, preview, name, concept, headline, title, year, authors, category}, i) {
  const entry=top100.get(id)
  const names = (sourceNames.get(id)??[]).filter(r=>r.title!==title).map(r=>r.title+' '+r.year).join(' ')
  if (!concept?.trim() || !title?.trim()) throw Error('Missing tile concept or paper title for '+id)
  const label = selectedNames[category] || category
  return `<article data-id="${escape(id)}" data-number="${entry?.n||''}" data-topic="${escape(entry?.category||'')}" data-year="${escape(year)}" data-category="${escape(category)}" data-keywords="${escape(entry?.keywords||'')} ${escape(entry?.title||'')} ${escape(entry?.category||'')} ${escape(names)} ${escape(name)} ${escape(shortCategories[category]||category)} ${escape(authors)} ${escape(selectedNames[category]||'')} ${aliases[id]||''}">
      <a href="papers/${escape(id)}.html" title="${escape(title)}" aria-labelledby="title-${escape(id)}" aria-describedby="meta-${escape(id)} idea-${escape(id)}">
        <div class="cover"><img width="550" height="250" src="assets/${escape(id)}.svg" alt="" ${i>=6?'loading="lazy"':''}></div>
        <div class="meta${(concept.length+label.length>24)?' compact':''}" id="meta-${escape(id)}"><span class="concept ${categoryColor[category] || 'purple'}">${escape(concept)}</span><span class="category-name">${escape(label)}</span><span class="dot" aria-hidden="true">·</span><time>${escape(year)}</time></div>
        <h2 id="title-${escape(id)}">${escape(title)}</h2>
        <p>${escape(headline)}</p>
        <small>${escape(authors)}</small>
        <span id="idea-${escape(id)}" hidden>${escape(preview)}</span>
      </a>
      <button type="button" class="bookmark" aria-label="Save ${escape(title)}" aria-pressed="false" title="Save paper">${icon('save')}</button>
      <button class="preview-toggle" type="button" aria-label="Preview ${escape(concept)}" aria-pressed="false">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path class="start" d="M4 2L16 9 4 16Z"/><path class="stop" d="M3 3H15V15H3Z"/></svg>
      </button>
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
  <noscript><style>.tools,.filters,.bookmark,.preview-toggle,.sort,#reset{display:none!important}</style></noscript>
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
        <p>Explore landmark AI research with step‑by‑step diagrams, or start with the <a class="reading-list" href="?category=LLM+Top+100#library">LLM Top 100</a>.</p>
      </div>
      <div id="shelf" hidden>
        <h1>Saved <span>papers</span></h1>
        <p>Your reading list is saved in this browser.</p>
      </div>
      <div class="fox-stage">
        ${readingFox}
        <button hidden type="button" id="fox-motion" aria-label="Pause fox animation">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
            <path class="pause" d="M4 3H7.5V15H4ZM10.5 3H14V15H10.5Z"/>
            <path class="play" d="M5 3L15 9L5 15Z"/>
          </svg>
        </button>
      </div>
    </div>
    <section id="library" tabindex="-1" aria-label="Paper library">
      <div class="filters" id="filters" role="search" aria-label="Find a paper">
        <div class="field query">
          ${icon('search')}
          <input id="q" type="search" aria-label="Search papers, concepts or authors" placeholder="Search papers or concepts" autocomplete="off" spellcheck="false">
          <button type="button" id="erase" aria-label="Clear search" hidden>${icon('x')}</button>
        </div>
        <label class="field category">
          ${icon('grid')}<span id="label" aria-hidden="true">All categories</span>
          <select id="category" aria-label="Category"><option value="">All categories</option><option data-short="${listName}">${listName}</option><optgroup label="LLM Top 100 topics">${options(topics)}</optgroup><optgroup label="AI research">${options(categories.filter(c=>!topics.includes(c)))}</optgroup></select>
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
            <option value="">Curated order</option><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="az">Title A–Z</option>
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
  <footer class="wrap"><span>Selected from <a href="https://github.com/awelist/awesome-ai-research-papers">Awesome AI Research Papers</a> and the <a href="${sourceList}">LLM Top 100</a></span><div class="more"><a href="branding.html">Brand kit</a><a href="marketing.html">About the library</a><a href="#top">Back to top ${icon('up')}</a></div></footer>
  <div role="status" id="message" aria-live="polite"></div>
</body></html>`
}
