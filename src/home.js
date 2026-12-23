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
      const oldPage=page
      filter()
      const next=visible[oldPage===page?Math.min(index,visible.length-1):visible.length-1]
      const fallback=$('noSaved').hidden?$('clear'):$('noSaved').querySelector('a')
      const target=next?.bookmark||fallback
      target.focus({preventScroll:true})
      target.scrollIntoView({block:'nearest'})
    }
    announce(removing?'Removed from saved papers':'Paper saved in this browser')
  }

  // Keep the entire filtered set for search and Surprise me. Only the window
  // below is shown. Page links remain usable with copy, share and open in tab.
  const sizeControl=$('page-size')
  const picker=$('jump-page')
  const pagination=$('pagination')
  let page=1, start=0, results=papers
  const setParam=(url,name,value)=>{
    if(value)url.searchParams.set(name,value)
    else url.searchParams.delete(name)
  }
  function pageURL(number){
    const url=new URL(location.href)
    for(const input of inputs)setParam(url,input.id,input.value)
    setParam(url,'size',sizeControl.value==='10'?'':sizeControl.value)
    setParam(url,'page',number>1?number:'')
    return url
  }
  function syncAddress(push,jump){
    const url=pageURL(page)
    if(jump)url.hash='library'
    if(url.href!==location.href){
      try{
        if(push)history.pushState(null,'',url)
        else history.replaceState(history.state,'',url)
      }catch{
        // Opening a local copy can restrict history changes.
      }
    }
  }
  function pageLink(link,number,total){
    if(number<1||number>total){
      link.removeAttribute('href')
      link.removeAttribute('data-page')
      link.setAttribute('aria-disabled','true')
      link.setAttribute('role','link')
      return
    }
    link.removeAttribute('aria-disabled')
    link.removeAttribute('role')
    const url=pageURL(number)
    url.hash='library'
    link.href=url.href
    link.dataset.page=number
  }
  function pageNumbers(total){
    const range=(first,n)=>Array.from({length:n},(_,i)=>first+i)
    if(total<=7)return range(1,total)
    if(page<=4)return [...range(1,5),null,total]
    if(page>=total-3)return [1,null,...range(total-4,5)]
    return [1,null,page-1,page,page+1,null,total]
  }
  function paginate(push,jump){
    const n=results.length
    const size=sizeControl.value==='all'?papers.length:Number(sizeControl.value)
    const total=Math.max(1,Math.ceil(n/size))
    page=Math.max(1,Math.min(page,total))
    start=(page-1)*size
    visible=results.slice(start,start+size)
    const displayed=new Set(visible)
    for(const paper of papers){
      const hidden=!displayed.has(paper)
      if(paper.node.hidden!==hidden)paper.node.hidden=hidden
    }

    syncAddress(push,jump)
    const sizeQuery=sizeControl.value==='10'?'':'size='+sizeControl.value
    $('saved').href='?saved=1'+(sizeQuery?'&'+sizeQuery:'')
    $('all').href=$('noSaved').querySelector('a').href='index.html'+(sizeQuery?'?'+sizeQuery:'')
    $('range').textContent=total===1?'':(start+1)+'–'+(start+visible.length)+' of '
    $('count').textContent=n+' guide'+(n===1?'':'s')
    document.title='decodeLLMs · '+(savedOnly?'Saved papers':'AI papers, illustrated')+(page>1?' · Page '+page:'')
    pagination.hidden=picker.hidden=total===1
    const numbers=$('page-numbers')
    numbers.replaceChildren()
    picker.replaceChildren()
    if(total===1)return

    for(let i=1;i<=total;i++){
      const first=(i-1)*size+1,last=Math.min(n,i*size)
      const label=first===last?'Guide '+first:'Guides '+first+'–'+last
      picker.add(new Option('Page '+i+' · '+label,String(i)))
    }
    picker.value=page
    pageLink($('prev-page'),page-1,total)
    pageLink($('next-page'),page+1,total)
    for(const number of pageNumbers(total)){
      if(!number){
        const gap=document.createElement('span')
        gap.setAttribute('aria-hidden','true')
        gap.textContent='…'
        numbers.append(gap)
        continue
      }
      const link=document.createElement('a')
      pageLink(link,number,total)
      link.textContent=number
      link.setAttribute('aria-label','Page '+number)
      if(number===page)link.setAttribute('aria-current','page')
      numbers.append(link)
    }
  }
  function openPage(number){
    page=number
    paginate(true,true)
    // Native selects should keep focus between consecutive arrow keys.
    if(document.activeElement!==picker)$('results').focus({preventScroll:true})
    $('library').scrollIntoView({block:'start',behavior:'instant'})
  }
  pagination.onclick=event=>{
    const link=event.target.closest('a[data-page]')
    if(!link||event.button!==0||event.altKey||event.metaKey||event.ctrlKey||event.shiftKey)return
    event.preventDefault()
    openPage(Number(link.dataset.page))
  }
  // Some platforms open a native popup on unmodified arrows. Keep these
  // two navigation selects usable for consecutive single-key changes.
  for(const select of [picker,categorySelect])select.addEventListener('keydown',event=>{
    if(event.altKey||event.metaKey||event.ctrlKey||event.shiftKey)return
    if(!['ArrowUp','ArrowDown'].includes(event.key))return
    event.preventDefault()
    const next=select.selectedIndex+(event.key==='ArrowDown'?1:-1)
    if(!select.options[next]||select.options[next].disabled)return
    select.selectedIndex=next
    select.dispatchEvent(new Event('change',{bubbles:true}))
  })
  picker.onchange=()=>openPage(Number(picker.value))
  sizeControl.onchange=()=>{
    // Keep the first guide from this page in view when changing density.
    page=sizeControl.value==='all'?1:Math.floor(start/Number(sizeControl.value))+1
    paginate(true,false)
  }

  function filter(push=false){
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
    results=ordered.filter(paper=>
      (!savedOnly||saved.has(paper.id)) &&
      (!category||paper.category===category) &&
      (!year||paper.year===year) &&
      terms.every(word=>matches(paper.search,word)))
    const n=results.length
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
    paginate(push,false)
    $('nothing').hidden=noSaved||n!==0
    $('noSaved').hidden=!noSaved
  }

  function update(){
    const wasPaged=page>1
    page=1
    filter(wasPaged)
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
    sizeControl.value=params.get('size')||'10'
    if(sizeControl.selectedIndex===-1)sizeControl.value='10'
    const requested=params.get('page')
    page=/^\d+$/.test(requested)?Number(requested):1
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
    const pool=results.length?results:papers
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
