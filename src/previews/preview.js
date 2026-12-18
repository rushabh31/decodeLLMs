// Load only the hovered drawing. A fresh copy restarts its CSS timeline on re-entry.
;(()=>{
  const cards=document.getElementById('cards')
  const cache=new Map()
  const reduce=matchMedia('(prefers-reduced-motion:reduce)')
  let active,hoverTimer
  function close(){
    clearTimeout(hoverTimer)
    active?.card.querySelector('.preview')?.remove()
    active?.button.setAttribute('aria-pressed','false')
    active=null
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
    if(active?.card===card && active.mode===mode)return
    close()
    const button=card.querySelector('.preview-toggle')
    const current=active={card,button,mode}
    try{
      const src=card.querySelector('img').src.replace(/\.svg$/,'.preview.svg')
      const drawing=await load(src)
      if(current!==active||card.hidden)return
      const frame=document.createElement('div')
      frame.className='preview'
      let paused=reduce.matches
      try{paused ||= localStorage.getItem('decodeLLMs.motion')==='true'}catch{}
      frame.classList.toggle('still',paused)
      frame.setAttribute('aria-hidden','true')
      frame.append(document.importNode(drawing,true))
      card.querySelector('.cover').append(frame)
      if(mode==='touch')button.setAttribute('aria-pressed','true')
    }catch{
      // The poster and guide link work even when the connection fails.
      if(current===active)close()
    }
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
    button.onclick=()=>active?.card===card&&active.mode==='touch'?close():play(card,'touch')
  }
  document.addEventListener('pointerdown',e=>{if(active&&!active.card.contains(e.target))close()})
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()})
  document.getElementById('filters').addEventListener('input',close)
  document.getElementById('sort').addEventListener('change',close)
  window.addEventListener('pagehide',close)
  reduce.addEventListener('change',close)
})()
