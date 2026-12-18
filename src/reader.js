(()=>{
  const mark=document.getElementById('mark'),motion=document.getElementById('motion')
  const id=document.body.dataset.paper
  const read=(k,def)=>{try{return JSON.parse(localStorage.getItem('decodeLLMs.'+k))??def}catch{return def}}
  const write=(k,v)=>{try{localStorage.setItem('decodeLLMs.'+k,JSON.stringify(v));return true}catch{return false}}
  const saved=()=>{const v=read('saved',[]);return Array.isArray(v)?v:[]}
  function syncMark(){
   const ok=saved().includes(id)
   mark.setAttribute('aria-pressed',String(ok))
   mark.title=ok?'Remove from saved':'Save guide'
   mark.setAttribute('aria-label',mark.title)
   mark.querySelector('span').textContent=ok?'Saved':'Save'
  }
  mark.onclick=()=>{
   const a=saved(),next=a.includes(id)?a.filter(z=>z!==id):[...a,id]
   if(!write('saved',next)){mark.title='Storage unavailable in this browser';mark.querySelector('span').textContent='Unavailable';return}
   syncMark()
  }
  syncMark()
  addEventListener('pageshow',syncMark)
  addEventListener('storage',syncMark)
  const back=document.getElementById('back')
  if(back&&document.referrer){
    const from=new URL(document.referrer)
    if(from.origin===location.origin&&/\/(index.html)?$/.test(from.pathname)){
      back.href=from.href
      back.onclick=e=>{if(!location.hash&&history.length>1&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();history.back()}}
    }
  }
  const outline=document.querySelector('#contents details')
  document.querySelectorAll('a[href="#contents"]').forEach(link=>link.addEventListener('click',()=>{
    if(outline)outline.open=true
  }))
  // Give narrow screens a visible cue even when the OS hides scrollbars.
  for(const region of document.querySelectorAll('.comparison')){
    const hint=document.createElement('span')
    hint.className='scroll-hint'
    hint.textContent='Scroll across the table →'
    region.before(hint)
    const check=()=>{hint.hidden=region.scrollWidth<=region.clientWidth+1}
    new ResizeObserver(check).observe(region)
    document.fonts.ready.then(check)
  }
  // Keep the slider in place and the original SVG live when zooming on small screens.
  const narrow=matchMedia('(max-width:670px)')
  document.querySelectorAll('.lesson-figure').forEach((box,index)=>{
    const svg=box.querySelector(':scope > svg')
    if(!svg)return
    const frame=document.createElement('div'),zoom=document.createElement('button')
    frame.className='art-scroll'
    frame.id='illustration-'+(index+1)
    svg.before(frame)
    frame.append(svg)
    zoom.className='enlarge'
    zoom.type='button'
    zoom.setAttribute('aria-controls',frame.id)
    function show(large){
      frame.classList.toggle('expanded',large)
      frame.tabIndex=large?0:-1
      zoom.setAttribute('aria-expanded',String(large))
      zoom.textContent=large?'Fit diagram to screen':'Enlarge diagram'
      if(large){
        frame.setAttribute('role','region')
        frame.setAttribute('aria-label','Enlarged diagram. Scroll to explore.')
        frame.focus({preventScroll:true})
        if(frame.getBoundingClientRect().top<72)frame.scrollIntoView({block:'center'})
      }else{
        frame.removeAttribute('role')
        frame.removeAttribute('aria-label')
      }
    }
    show(false)
    zoom.onclick=()=>show(!frame.classList.contains('expanded'))
    frame.onkeydown=e=>{if(e.key==='Escape'){show(false);zoom.focus()}}
    narrow.addEventListener('change',()=>show(false))
    box.append(zoom)
  })
  if(!window.widgets)return
  let paused=read('motion',matchMedia('(prefers-reduced-motion: reduce)').matches)
  function sync(){
    document.body.classList.toggle('still',!!paused)
    motion.setAttribute('aria-pressed',String(paused))
    motion.innerHTML='<svg width="16" height="16" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">'+(paused?'<path d="M4 2L16 9 4 16Z"/>':'<rect x="3" y="2" width="4" height="14" rx="1"/><rect x="11" y="2" width="4" height="14" rx="1"/>')+'</svg>'+(paused?'Resume motion':'Pause motion')
  }
  sync()
  motion.onclick=()=>{paused=!paused;sync();write('motion',paused)}
  document.querySelectorAll('[data-widget]').forEach(box=>{
   const {draw,readout}=window.widgets[+box.dataset.widget],slider=box.querySelector('input'),svg=box.querySelector('svg')
   const touched=()=>{manual=true;obs?.disconnect()}
   let manual=false,live=false,obs,time=0,last=0,frame
   const update=()=>{
     const v=+slider.value
     box.querySelector('output').textContent=slider.value
     svg.innerHTML=draw(v,PI)
     if(readout){
       const explanation=readout(v)
       box.querySelector('.result').textContent=explanation
       slider.setAttribute('aria-valuetext',slider.value+'. '+explanation)
     }
   }
   if(readout)slider.setAttribute('aria-valuetext',slider.value+'. '+readout(+slider.value))
   for(const name of ['pointerdown','focus','keydown'])slider.addEventListener(name,touched)
   slider.oninput=()=>{touched();update()}
   const start=+slider.value,lo=+slider.min,hi=+slider.max
   const delta=(start-lo>hi-start?lo-start:hi-start)
   function demo(now){
     if(!live||manual)return
     if(!paused)time+=Math.min(now-last,70)
     last=now
     if(time>1150&&!paused){
       const p=Math.min(1,(time-1150)/6200),previous=slider.value
       slider.value=p>=1?start:start+delta*Math.sin(Math.PI*p)**2
       if(slider.value!==previous)update()
       if(p>=1){obs.disconnect();return}
     }
     frame=requestAnimationFrame(demo)
   }
   if('IntersectionObserver' in window){
    obs=new IntersectionObserver(entries=>{
      live=entries[0].isIntersecting
      cancelAnimationFrame(frame)
      if(live){last=performance.now();frame=requestAnimationFrame(demo)}
    },{threshold:.35})
    obs.observe(box)
   }
  })
})()
