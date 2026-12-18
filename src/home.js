(() => {
  const $ = id => document.getElementById(id)
  // The hero starts from the reader's motion setting. Its play button
  // controls the fox independently of the illustrations inside papers.
  const stage=document.querySelector('.fox-stage')
  const motion=$('fox-motion')
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  let stopped=false
  function displayFox(){
    motion.hidden=reduce.matches
    stage.classList.toggle('playing',!stopped&&!reduce.matches)
    motion.title=stopped?'Play fox animation':'Pause fox animation'
    motion.setAttribute('aria-label',motion.title)
  }
  function restoreFox(){
    try{
      stopped=JSON.parse(localStorage.getItem('decodeLLMs.fox')??localStorage.getItem('decodeLLMs.motion'))===true
    }catch{}
    displayFox()
  }
  motion.onclick=()=>{
    stopped=!stopped
    try{localStorage.setItem('decodeLLMs.fox',JSON.stringify(stopped))}catch{}
    displayFox()
  }
  stage.classList.add('interactive')
  reduce.addEventListener('change',displayFox)
  addEventListener('pageshow',restoreFox)
  restoreFox()
  if('IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>stage.classList.toggle('away',!entry.isIntersecting)).observe(stage)
  }
  const inputs = ['q','category','year','sort'].map($)
  const cards = Array.from($('cards').children)
  const storageKey = 'decodeLLMs.saved'
  const alphabetical = new Intl.Collator('en',{numeric:true,sensitivity:'base'})
  const normalize = value => value.normalize('NFKD').replace(/\p{Mark}/gu,'').toLowerCase().replace(/[^\p{Letter}\p{Number}]+/gu,' ').trim()
  const papers = cards.map(node => {
    const {id,year,category,keywords,order} = node.dataset
    const name = node.querySelector('h2').textContent
    const search = normalize([name,id,node.querySelector('p').textContent,year,category,keywords,node.querySelector('.concept').textContent].join(' '))
    return {node,id,year,category,rank:+order,name,search,bookmark:node.querySelector('button')}
  })
  // Distinguish short names like Ho from “how”, and RAG from “average”.
  const wholeWords=new Set(papers.filter(p=>p.id.length<=3).map(p=>p.id))
  function matches(search,term){
    if(wholeWords.has(term)||/^[a-z]{2}$/.test(term)){
      return (' '+search+' ').includes(' '+term+' ')
    }
    return search.includes(term)
  }
  // Old subject bookmarks use the former name in the query string.
  // Canonicalize once and preserve any search, year and saved state.
  const categorySelect=$('category')
  const aliases=new Map()
  for(const option of categorySelect.options){
    if(!option.value)continue
    const names=[option.value,option.dataset.short,...(option.dataset.aliases||'').split('|')]
    for(const name of names)if(name)aliases.set(normalize(name),option.value)
  }
  function restoreCategory(url){
    if(!url.searchParams.has('category'))return
    const before=url.searchParams.get('category')
    const subject=aliases.get(normalize(before))
    if(before===subject)return
    if(subject)url.searchParams.set('category',subject)
    else url.searchParams.delete('category')
    try{history.replaceState(history.state,'',url)}catch{}
  }
  function describeSubject(){
    const option=categorySelect.selectedOptions[0]
    $('label').textContent=option.textContent
    categorySelect.title=option.textContent
    categorySelect.parentElement.classList.toggle('active',!!option.value)
  }
  const sorts = {
    newest:(a,b)=>b.year-a.year,
    oldest:(a,b)=>a.year-b.year,
    az:(a,b)=>alphabetical.compare(a.name,b.name)
  }
  let savedOnly = false
  let saved = new Set()
  let ordered = papers
  let visible = papers
  let sort = ''
  let notice
  function announce(value) {
    clearTimeout(notice)
    $('message').textContent=value
    notice=setTimeout(()=>$('message').textContent='',3200)
  }

  function readSaved(){
    try {
      const records=JSON.parse(localStorage.getItem(storageKey))
      saved=new Set(Array.isArray(records)?records:[])
    } catch { saved=new Set() }
  }

  function refreshBookmarks(){
    let n=0
    for(const {id,bookmark} of papers){
      const active=saved.has(id)
      if(active)n++
      bookmark.setAttribute('aria-pressed',String(active))
      bookmark.title=active?'Remove from saved':'Save paper'
    }
    $('savedCount').hidden=!n
    $('savedCount').textContent=n
  }

  function toggle(paper){
    readSaved()
    const index=visible.indexOf(paper)
    const removing=saved.has(paper.id)
    if(removing)saved.delete(paper.id)
    else saved.add(paper.id)
    try {
      localStorage.setItem(storageKey,JSON.stringify([...saved]))
    } catch {
      readSaved()
      announce('This browser has blocked saving. Allow local storage to save papers.')
      return
    }
    refreshBookmarks()
    if(savedOnly && removing){
      filter()
      const next=visible[Math.min(index,visible.length-1)]
      const fallback=$('noSaved').hidden?$('clear'):$('noSaved').querySelector('a')
      const target=next?.bookmark||fallback
      target.focus({preventScroll:true})
    }
    announce(removing?'Removed from saved papers':'Paper saved in this browser')
  }

  function filter(){
    const [query,category,year,order] = inputs.map(control=>control.value)
    const terms=normalize(query).split(' ')
    const key=order||(category?'subject':'')
    if(key!==sort){
      const compare=order?sorts[order]:(a,b)=>a.rank-b.rank
      ordered=key?[...papers].sort(compare):papers
      $('cards').append(...ordered.map(p=>p.node))
      sort=key
    }
    const noSaved=savedOnly && $('savedCount').hidden
    const active=Boolean(query||category||year)
    visible=[]
    for(const paper of ordered){
      const match=(!savedOnly||saved.has(paper.id)) &&
        (!category||paper.category===category) &&
        (!year||paper.year===year) &&
        terms.every(word=>matches(paper.search,word))
      paper.node.hidden=!match
      if(match)visible.push(paper)
    }
    const n=visible.length
    describeSubject()
    const availableYears=new Set(papers.filter(p=>(!savedOnly||saved.has(p.id))&&(!category||p.category===category)).map(p=>p.year))
    for(const option of $('year').options){
      option.disabled=!!option.value&&!option.selected&&!availableYears.has(option.value)
    }
    $('year').parentElement.classList.toggle('active',!!year)
    $('erase').hidden=!query
    $('reset').hidden=!active||!n
    $('filters').hidden=noSaved
    $('results').hidden=noSaved
    $('cards').classList.toggle('searching',!!query.trim())
    $('count').textContent=n+' guide'+(n===1?'':'s')
    $('nothing').hidden=noSaved||n!==0
    $('noSaved').hidden=!noSaved
  }

  function update(){
    const url=new URL(location.href)
    for(const input of inputs){
      if(input.value) url.searchParams.set(input.id,input.value)
      else url.searchParams.delete(input.id)
    }
    try {
      history.replaceState(null,'',url)
    } catch {
      // Browsers may block URL changes when opened directly from disk.
    }
    filter()
    if($('library').getBoundingClientRect().top<document.querySelector('nav').offsetHeight){
      $('library').scrollIntoView({block:'start'})
    }
  }

  function restore(){
    const url=new URL(location.href)
    restoreCategory(url)
    const params=url.searchParams
    savedOnly=params.get('saved')==='1'
    $('welcome').hidden=savedOnly
    $('shelf').hidden=!savedOnly
    $(savedOnly?'all':'saved').removeAttribute('aria-current')
    $(savedOnly?'saved':'all').setAttribute('aria-current','page')
    document.title='decodeLLMs · '+(savedOnly?'Saved papers':'AI papers, illustrated')
    for(const input of inputs){
      input.value=params.get(input.id)||''
      if(input.selectedIndex===-1) input.selectedIndex=0
    }
    readSaved()
    refreshBookmarks()
    filter()
  }

  for(const paper of papers) paper.bookmark.onclick=()=>toggle(paper)
  for(const input of inputs) input.addEventListener(input.id==='q'?'input':'change',update)
  $('q').onkeydown=event=>{
    if(event.key==='Enter'){
      event.preventDefault()
      const first=visible[0]?.node.querySelector('a')||$('clear')
      first.focus({preventScroll:true})
      $('library').scrollIntoView({block:'start'})
    }
  }
  $('reset').onclick=$('clear').onclick=()=>{
    for(const control of inputs)if(control.id!=='sort')control.value=''
    update()
    $('q').focus({preventScroll:true})
  }
  $('erase').onclick=()=>{
    $('q').value=''
    update()
    $('q').focus({preventScroll:true})
  }
  $('shuffle').onclick=()=>{
    const pool=visible.length?visible:papers
    const random=pool[Math.floor(Math.random()*pool.length)]
    if(random) location.assign(random.node.querySelector('a').href)
  }
  addEventListener('pageshow',restore)
  addEventListener('popstate',restore)
  addEventListener('storage',event=>{
    if(!event.key||['decodeLLMs.fox','decodeLLMs.motion'].includes(event.key))restoreFox()
    if(!event.key||event.key===storageKey){
      readSaved()
      refreshBookmarks()
      if(savedOnly)filter()
    }
  })
  restore()
})()
