// Only one drawing is mounted. Re-entering a card restarts its CSS timeline.
;(()=>{
  const cards=document.getElementById('cards')
  const header=document.querySelector('header')
  const filters=document.getElementById('filters')
  const cache=new Map()
  const reduce=matchMedia('(prefers-reduced-motion:reduce)')
  const mobile=matchMedia('(pointer:coarse), (hover:none), (max-width:740px)')
  const viewport=window.visualViewport
  let active,hoverTimer,settleTimer,stopped
  function paused(){
    if(reduce.matches)return true
    try{return localStorage.getItem('decodeLLMs.motion')==='true'}catch{return false}
  }
  function close(){
    clearTimeout(hoverTimer)
    active?.card.querySelector('.preview')?.remove()
    active?.button.setAttribute('aria-pressed','false')
    active=null
  }
  function stop(){
    clearTimeout(settleTimer)
    stopped=active?.card
    close()
  }
  async function load(src){
    if(!cache.has(src)){
      const request=fetch(src,{mode:'same-origin'}).then(async response=>{
        if(!response.ok)throw Error('Unavailable tile')
        const svg=new DOMParser().parseFromString(await response.text(),'image/svg+xml').documentElement
        if(svg.localName!=='svg')throw Error('Invalid drawing')
        return svg
      })
      cache.set(src,request)
      request.catch(()=>cache.delete(src))
    }
    return cache.get(src)
  }
  async function play(card,mode){
    if(document.hidden||card.hidden||(active?.card===card&&active.mode===mode))return
    close()
    const button=card.querySelector('.preview-toggle')
    const current=active={card,button,mode}
    // Keyboard focus can precede the browser's own scroll to the link.
    if(mode==='focus'&&mobile.matches)current.seen=!!visible(card,bounds())
    if(mode==='touch'||mode==='auto')button.setAttribute('aria-pressed','true')
    try{
      const src=card.querySelector('img').src.replace(/\.svg$/,'.preview.svg')
      const drawing=await load(src)
      if(current!==active)return
      const still=paused()
      if(document.hidden||card.hidden||(mode==='auto'&&(still||!mobile.matches||settleTimer)))return close()
      const frame=document.createElement('div')
      frame.className='preview'
      frame.classList.toggle('still',still)
      frame.setAttribute('aria-hidden','true')
      frame.append(document.importNode(drawing,true))
      card.querySelector('.cover').append(frame)
    }catch{
      // The poster and guide link work even when the connection fails.
      if(current===active)close()
    }
  }

  // Measure the artwork, excluding portions obscured by sticky navigation.
  function bounds(){
    const y=viewport?.offsetTop||0, x=viewport?.offsetLeft||0
    const height=viewport?.height||innerHeight, width=viewport?.width||innerWidth
    let top=Math.max(y,header.getBoundingClientRect().bottom)
    if(!filters.hidden && getComputedStyle(filters).position==='sticky')
      top=Math.max(top,filters.getBoundingClientRect().bottom)
    return {top,bottom:y+height,left:x,right:x+width,cx:x+width/2,cy:y+height/2}
  }
  function visible(card,view){
    if(card.hidden)return
    const r=card.querySelector('.cover').getBoundingClientRect()
    if(r.height && Math.min(r.bottom,view.bottom)-Math.max(r.top,view.top)>=.7*r.height
      && Math.min(r.right,view.right)-Math.max(r.left,view.left)>=.7*r.width)return r
  }
  function choose(){
    settleTimer=null
    if(document.hidden||!mobile.matches||paused())return
    const view=bounds()
    if(active&&active.mode!=='auto'){
      if(visible(active.card,view))return
      close()
    }
    const preferred=active?.card||stopped
    let best,nearest=Infinity
    for(const card of cards.children){
      const r=visible(card,view)
      if(!r)continue
      const distance=Math.hypot(r.left+r.width/2-view.cx,r.top+r.height/2-view.cy)
      // Keep the current selection or explicit stop on ties, then use library order.
      if(distance<nearest-1 || (Math.abs(distance-nearest)<=1 && card===preferred)){
        best=card
        nearest=distance
      }
    }
    if(best&&stopped===best)return
    stopped=null
    if(best)play(best,'auto')
    else close()
  }
  function settle(){
    clearTimeout(settleTimer)
    // During a swipe check just the current card. Pick a new one only at rest.
    if(document.hidden||(!mobile.matches&&active?.mode!=='touch'))return
    clearTimeout(hoverTimer)
    if(active){
      if(visible(active.card,bounds()))active.seen=true
      else if(active.mode!=='focus'||active.seen)close()
    }else if(stopped&&!visible(stopped,bounds()))stopped=null
    if(mobile.matches)settleTimer=setTimeout(choose,180)
  }
  function refresh(){
    close()
    settle()
  }
  for(const card of cards.children){
    const link=card.querySelector('a'), button=card.querySelector('.preview-toggle')
    link.addEventListener('pointerenter',e=>{
      if(e.pointerType==='touch')return
      // Passing the pointer across the grid should not fetch every tile.
      clearTimeout(hoverTimer)
      hoverTimer=setTimeout(()=>play(card,'hover'),100)
    })
    link.addEventListener('pointerleave',()=>{
      clearTimeout(hoverTimer)
      if(active?.card===card&&active.mode==='hover')close()
    })
    link.addEventListener('focus',()=>{if(link.matches(':focus-visible'))play(card,'focus')})
    link.addEventListener('blur',()=>{if(active?.card===card&&active.mode==='focus')close()})
    button.onclick=()=>{
      if(active?.card===card)return stop()
      stopped=null
      play(card,'touch')
    }
  }
  document.addEventListener('pointerdown',e=>{
    if(e.pointerType!=='touch'&&active&&!active.card.contains(e.target))close()
  })
  document.addEventListener('keydown',e=>{if(e.key==='Escape')stop()})
  // Covers may move or disappear on sort, clear, history navigation or an
  // unsave in another tab. Ignore our own preview and button state changes.
  new MutationObserver(changes=>{
    if(changes.some(c=>c.target===cards||c.type==='attributes'&&c.target.parentNode===cards))refresh()
  }).observe(cards,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']})
  addEventListener('scroll',settle,{passive:true})
  addEventListener('resize',settle)
  viewport?.addEventListener('resize',settle)
  viewport?.addEventListener('scroll',settle)
  addEventListener('pagehide',()=>{clearTimeout(settleTimer);close()})
  addEventListener('pageshow',refresh)
  document.addEventListener('visibilitychange',refresh)
  addEventListener('storage',e=>{if(!e.key||e.key==='decodeLLMs.motion')refresh()})
  reduce.addEventListener('change',refresh)
  mobile.addEventListener('change',refresh)
  settle()
})()
