(()=>{
  const mark=document.getElementById('mark'),motion=document.getElementById('motion')
  const id=document.body.dataset.paper
  // Let the browser anchor an incoming link immediately as fonts settle.
  // Restore the reader's scroll preference before any in-page link runs.
  if(location.hash){
    const root=document.documentElement
    root.style.scrollBehavior='auto'
    document.addEventListener('click',()=>root.style.removeProperty('scroll-behavior'),{capture:true,once:true})
  }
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
  // Measure before inserting any hints. A late hidden hint would move the
  // destination of an incoming fragment link by one line per table.
  const tables=Array.from(document.querySelectorAll('.comparison'))
  const fits=region=>region.scrollWidth<=region.clientWidth+1
  const initialFit=tables.map(fits)
  tables.forEach((region,index)=>{
    const hint=document.createElement('span')
    hint.className='scroll-hint'
    hint.textContent='Scroll across the table →'
    hint.hidden=initialFit[index]
    region.before(hint)
    const check=()=>{hint.hidden=fits(region)}
    new ResizeObserver(check).observe(region)
    document.fonts.ready.then(check)
  })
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
  const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)')
  let paused=read('motion',reduceMotion.matches)
  function sync(){
    document.body.classList.toggle('still',!!paused)
    document.dispatchEvent(new CustomEvent('guide-motion',{detail:paused}))
    motion.setAttribute('aria-pressed',String(paused))
    motion.innerHTML='<svg width="16" height="16" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">'+(paused?'<path d="M4 2L16 9 4 16Z"/>':'<rect x="3" y="2" width="4" height="14" rx="1"/><rect x="11" y="2" width="4" height="14" rx="1"/>')+'</svg>'+(paused?'Resume motion':'Pause motion')
  }
  sync()
  motion.onclick=()=>{paused=!paused;sync();write('motion',paused)}
  function everydayPlayback(figure){
    const scene=figure.querySelector('.preview')
    const steps=figure.querySelectorAll('input[type=radio]')
    const toggle=figure.querySelector('.example-toggle')
    const replay=figure.querySelector('.example-replay')
    // Each caption gets three seconds. Run the drawing, then hold it before
    // changing captions. Skip the blank crossovers in the shorter tile loop.
    const duration=3000, drawTime=2200, end=steps.length*duration
    let elapsed=0, frame, last, visible=false, stopped=false, manual=false
    let blocked=paused||reduceMotion.matches
    function paint(){
      const step=Math.min(steps.length-1,Math.floor(elapsed/duration))
      const progress=Math.min(1,(elapsed-step*duration)/drawTime)
      const start=step*1.6+.11, finish=step===2?5:step*1.6+1.48
      const moment=start+(finish-start)*progress
      if(!steps[step].checked)steps[step].checked=true
      scene.style.setProperty('--moment',moment.toFixed(3)+'s')
    }
    function tick(now){
      elapsed=Math.min(end,elapsed+Math.max(0,Math.min(now-last,100)))
      last=now
      paint()
      if(elapsed<end)frame=requestAnimationFrame(tick)
      else schedule()
    }
    function schedule(){
      cancelAnimationFrame(frame)
      const done=elapsed>=end
      const run=!done&&!stopped&&visible&&!document.hidden&&(manual||!blocked)
      const action=done?'done':run?'pause':elapsed?'resume':'play'
      const label={done:'Done. Example complete',pause:'Pause example',resume:'Resume example',play:'Play example'}[action]
      toggle.dataset.action=action
      toggle.setAttribute('aria-disabled',String(done))
      toggle.setAttribute('aria-label',label)
      toggle.title=label
      if(run){
        paint()
        last=performance.now()
        frame=requestAnimationFrame(tick)
      }
    }
    function start(){
      manual=true
      stopped=false
      // The controls can still be on screen after the drawing scrolls past.
      if(!visible)figure.scrollIntoView({block:'center'})
      schedule()
    }
    toggle.onclick=()=>{
      if(elapsed===end)return
      if(toggle.dataset.action!=='pause')return start()
      stopped=true
      schedule()
    }
    replay.onclick=()=>{elapsed=0;start()}
    steps.forEach((step,i)=>{
      // Click also catches choosing the already checked step during playback.
      step.onclick=step.onchange=()=>{
        stopped=true
        elapsed=i===steps.length-1?end:i*duration+drawTime
        paint()
        schedule()
      }
    })
    document.addEventListener('guide-motion',e=>{
      blocked=e.detail
      manual=false
      schedule()
    })
    reduceMotion.addEventListener('change',()=>{
      blocked=paused||reduceMotion.matches
      manual=false
      schedule()
    })
    document.addEventListener('visibilitychange',schedule)
    if('IntersectionObserver' in window){
      new IntersectionObserver(([entry])=>{
        visible=entry.intersectionRatio>=.6
        schedule()
      },{threshold:.6,rootMargin:'-74px 0px 0px'}).observe(scene)
    }else{
      visible=true
      stopped=true
    }
    if(!blocked&&!stopped)paint()
    schedule()
    figure.classList.add('interactive')
  }
  const example=document.querySelector('#everyday figure')
  if(example)everydayPlayback(example)
  const readouts=[]
  document.querySelectorAll('[data-widget]').forEach(box=>{
   const {draw,readout}=window.widgets[+box.dataset.widget],slider=box.querySelector('input'),svg=box.querySelector('svg')
   const button=document.createElement('button')
   button.type='button'
   button.className='play-figure'
   const controls=document.createElement('div')
   controls.className='frame-controls'
   const name=box.querySelector('label').textContent
   const start=+slider.value,lo=+slider.min,hi=+slider.max,steps=Math.round((hi-lo)/+slider.step)
   // For short sequences let a reader inspect every transition, including
   // positions below the author's starting value.
   const ordered=!!box.closest('.study')||steps<=10
   const result=box.querySelector('.result'),output=box.querySelector('output')
   output.setAttribute('aria-live','off')
   if(result){
     const values=Array.from({length:steps+1},(_,i)=>readout(+(lo+i*Number(slider.step)).toFixed(8)))
     readouts.push({result,values:new Set(values)})
   }
   function stepButton(forward){
     const el=document.createElement('button')
     el.type='button'
     el.title=forward?'Next step':'Previous step'
     el.setAttribute('aria-label',el.title+' · '+name)
     el.setAttribute('aria-controls',slider.id)
     el.innerHTML='<svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(forward?'M7 4l6 6-6 6':'M13 4l-6 6 6 6')+'"/></svg>'
     el.onclick=()=>{
       if(el.getAttribute('aria-disabled')==='true')return
       touched()
       if(result)result.setAttribute('aria-live','polite')
       if(forward)slider.stepUp()
       else slider.stepDown()
       update()
     }
     return el
   }
   const prev=stepButton(false),next=stepButton(true)
   controls.append(prev,button,next)
   box.querySelector('.control').append(controls)
   function bounds(){
     prev.setAttribute('aria-disabled',+slider.value<=lo)
     next.setAttribute('aria-disabled',+slider.value>=hi)
   }
   bounds()
   const duration=ordered?Math.max(5800,Math.min(13600,1550*(steps+1))):6200
   let live=false,frame,elapsed=0,last=0,playing=!paused,requested=false,done=false
   function display(){
     const action=playing?'Pause':elapsed&&!done?'Continue':'Replay'
     button.title=action+' animation'
     button.setAttribute('aria-label',button.title+' · '+name)
     button.innerHTML='<svg width="19" height="19" viewBox="0 0 20 20" aria-hidden="true" fill="currentColor">'+(playing?'<path d="M5 3H8V17H5ZM12 3H15V17H12Z"/>':action==='Replay'?'<path d="M4 8A7 7 0 1 1 4 13M4 3V8H9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>':'<path d="M5 3L17 10 5 17Z"/>')+'</svg>'
   }
   function touched(){requested=true;playing=false;done=true;cancelAnimationFrame(frame);display()}
   const update=()=>{
     const v=+slider.value
     output.textContent=slider.value
     bounds()
     svg.innerHTML=draw(v,PI)
     if(readout){
       const explanation=readout(v)
       result.textContent=explanation
       slider.setAttribute('aria-valuetext',slider.value+'. '+explanation)
     }
   }
   if(readout)slider.setAttribute('aria-valuetext',slider.value+'. '+readout(+slider.value))
   for(const name of ['pointerdown','focus','keydown'])slider.addEventListener(name,touched)
   slider.oninput=()=>{touched();update()}
   const delta=(start-lo>hi-start?lo-start:hi-start)
   function demo(now){
     if(!playing||!live)return
     if(last)elapsed+=Math.min(100,now-last)
     last=now
     const p=Math.min(1,Math.max(0,(elapsed-850)/duration))
     if(p>0){
       const previous=slider.value
       if(ordered){
         // A discrete sequence must visit the first and last stages, even if the
         // author's initial still is in the middle. Let each short step linger.
         const f=steps<12?Math.min(steps,Math.floor(p*(steps+1)))/steps:p
         slider.value=lo+f*(hi-lo)
       }else slider.value=p===1?start:start+delta*Math.sin(Math.PI*p)**2
       if(previous!==slider.value)update()
       if(p===1){playing=false;done=true;display();return}
     }
     frame=requestAnimationFrame(demo)
   }
   function schedule(){
     cancelAnimationFrame(frame)
     last=0
     if(live&&playing)frame=requestAnimationFrame(demo)
     display()
   }
   button.onclick=()=>{
     result?.removeAttribute('aria-live')
     requested=true
     if(done){elapsed=0;done=false}
     if(!playing&&elapsed===0){slider.value=ordered?lo:start;update()}
     playing=!playing
     schedule()
   }
   document.addEventListener('guide-motion',e=>{
     if(e.detail)playing=false
     else if(!requested&&!done)playing=true
     schedule()
   })
   display()
   if('IntersectionObserver' in window){
    const obs=new IntersectionObserver(([e])=>{
      live=e.isIntersecting&&e.intersectionRatio>=.18
      schedule()
    },{threshold:[0,.18]})
    obs.observe(box)
   }else{live=true;playing=false;display()}
  })

  // The same animation can need two lines in one state and five in another.
  // Measure in context, in a single layout pass. Never resize while playing.
  function reserveReadouts(){
    const samples=readouts.map(({result,values})=>{
      const grid=document.createElement('span')
      grid.className='measure-readouts'
      grid.setAttribute('aria-hidden','true')
      for(const value of values){
        const sample=document.createElement('span')
        sample.textContent=value
        grid.append(sample)
      }
      result.append(grid)
      return grid
    })
    const heights=samples.map(grid=>grid.getBoundingClientRect().height)
    samples.forEach((grid,i)=>{
      grid.remove()
      readouts[i].result.style.minHeight=heights[i]+'px'
    })
  }
  reserveReadouts()
  document.fonts.ready.then(reserveReadouts)
  let width=document.documentElement.clientWidth
  new ResizeObserver(()=>{
    if(width===document.documentElement.clientWidth)return
    width=document.documentElement.clientWidth
    reserveReadouts()
  }).observe(document.documentElement)
})()
