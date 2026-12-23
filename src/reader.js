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
      new IntersectionObserver(entries=>{
        // A fragment jump can queue the offscreen and visible states together.
        const entry=entries[entries.length-1]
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
  // A checkpoint is a named observation, distinct from a range input's increment.
  // The same clock drives vector diagrams, canvases and the custom fox sampler.
  const icons={
    pause:'<path d="M4 3h4v14H4zM12 3h4v14h-4z"/>',
    play:'<path d="M5 3L17 10 5 17Z"/>',
    done:'<path d="m3 10 4.5 4.5L17 5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>',
    replay:'<path d="M3 3v5h5M3 8a7 7 0 1 1 .35 5.3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
  }
  function icon(name){
    return '<svg width="19" height="19" viewBox="0 0 20 20" aria-hidden="true" fill="currentColor">'+(icons[name]||icons.play)+'</svg>'
  }
  const control=(cls,text,label)=>{
    const b=document.createElement('button')
    b.className=cls
    b.type='button'
    b.innerHTML=text
    b.setAttribute('aria-label',label)
    b.title=label
    return b
  }
  // Register the same interface for the custom diffusion diagrams loaded after reader.js.
  function player({box,scene,name,captions,paint,initial=0,slider,read,collect=captions,result,insert}){
    const panel=document.createElement('div')
    panel.className='scene-controls example-controls'
    const toggle=control('play-figure','','Play animation · '+name)
    const replay=control('replay-figure',icon('replay')+'<span>Replay</span>','Replay animation from the start · '+name)
    const strip=document.createElement('div')
    strip.className='scene-steps'
    strip.setAttribute('role','group')
    strip.setAttribute('aria-label','Illustration steps · '+name)
    const choices=captions.map((text,i)=>{
      const el=control('scene-step','<span>'+(i+1)+'</span>','Step '+(i+1)+'. '+text)
      el.onclick=()=>select(i)
      el.onkeydown=e=>{
        const next={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[e.key]
        if(next===undefined)return
        e.preventDefault()
        choices[next].focus({preventScroll:true})
        select(next)
      }
      strip.append(el)
      return el
    })
    panel.append(toggle,strip,replay)
    if(!result){
      result=document.createElement('div')
      result.className='result'
      if(insert)insert.before(result)
      else box.append(result)
    }
    result.classList.add('scene-caption')
    result.after(panel)
    readouts.push({result,values:new Set([...collect,...captions])})
    box.classList.add('has-scenes')
    const duration=3600, total=duration*3
    let elapsed=0,raf,last,manual=false,visible=false,inView=false,stopped=false,selected=-2
    let blocked=paused||reduceMotion.matches,intermediate,settled=false
    function describe(i,caption){
      if(i!==selected){
        selected=i
        box.dataset.stage=String(i+1)
        choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
      }
      if(caption&&result.textContent!==caption)result.textContent=caption
    }
    function render(){
      const i=Math.min(2,Math.floor(elapsed/duration))
      const progress=i===0?1:Math.min(1,(elapsed-duration*i)/950)
      if(settled&&progress===1&&i===selected)return
      settled=progress===1
      // Let the drawing travel toward the new checkpoint while its caption
      // stays readable. Pausing mid-transition reveals the exact current value.
      intermediate=paint(i,progress)
      describe(i,captions[i])
    }
    function tick(now){
      elapsed=Math.min(total,elapsed+Math.min(100,Math.max(0,now-last)))
      last=now
      render()
      if(elapsed<total)raf=requestAnimationFrame(tick)
      else schedule()
    }
    function schedule(){
      cancelAnimationFrame(raf)
      const done=elapsed>=total
      // A magnified diagram can be taller than a landscape phone. An
      // explicit play request may run as long as some of it is visible.
      const running=!stopped&&!done&&!document.hidden&&(manual?inView:visible&&!blocked)
      box.classList.toggle('scene-paused',!running)
      const action=done?'done':running?'pause':elapsed?'resume':'play'
      if(toggle.dataset.action!==action){
        const label={done:'Done',pause:'Pause',resume:'Resume',play:'Play'}[action]
        toggle.dataset.action=action
        toggle.title=done?'Done. Illustration complete':label+' animation'
        toggle.setAttribute('aria-label',toggle.title+' · '+name)
        toggle.setAttribute('aria-disabled',String(done))
        toggle.innerHTML=icon(action)+'<span>'+label+'</span>'
      }
      if(!running&&intermediate)describe(selected,intermediate)
      if(running){
        result.removeAttribute('aria-live')
        render()
        last=performance.now()
        raf=requestAnimationFrame(tick)
      }
    }
    function select(i){
      stopped=true
      elapsed=i===2?total:(i+1)*duration-800
      result.setAttribute('aria-live','polite')
      render()
      schedule()
    }
    function begin(){
      stopped=false
      manual=true
      if(!visible)scene.scrollIntoView({block:'center',behavior:reduceMotion.matches?'instant':'auto'})
      schedule()
    }
    toggle.onclick=()=>{
      if(toggle.dataset.action==='done')return
      if(toggle.dataset.action==='pause'){stopped=true;schedule()}
      else begin()
    }
    replay.onclick=()=>{elapsed=0;begin()}
    function hold(){
      if(intermediate)describe(selected,intermediate)
      intermediate=null
      settled=false
      stopped=true
      elapsed=0
      schedule()
    }
    function syncRange(){
      hold()
      const [stage,text]=read()
      describe(stage,text)
    }
    if(slider){
      for(const event of ['pointerdown','keydown','focus'])slider.addEventListener(event,hold)
      slider.addEventListener('input',syncRange)
    }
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
      const observer=new IntersectionObserver(entries=>{
        // A fragment jump can queue the offscreen and visible states together.
        const entry=entries[entries.length-1]
        inView=entry.isIntersecting
        visible=inView&&entry.intersectionRatio>=.42
        schedule()
      },{threshold:[0,.42],rootMargin:'-70px 0px 0px'})
      observer.observe(scene)
    }else{visible=inView=true;stopped=true}
    if(slider)describe(...read())
    else describe(initial,paint(initial,1)||captions[initial])
    schedule()
    return {hold,syncRange,select}
  }
  function spotlight(svg,regions){
    const mark=document.createElementNS(svg.namespaceURI,'rect')
    mark.setAttribute('class','scene-spot')
    mark.setAttribute('rx','10')
    mark.setAttribute('aria-hidden','true')
    svg.append(mark)
    return (i,progress)=>{
      const start=regions[Math.max(0,i-1)]
      const t=1-(1-progress)**3
      regions[i].forEach((v,j)=>mark.setAttribute(['x','y','width','height'][j],start[j]+t*(v-start[j])))
    }
  }
  // Highlight a meaningful unit at each stop without redrawing the underlying paper art.
  const tours={
    'attention-11':[
      [[29,79,322,150],'“New” modifies “laws.” Read those two leaves together as one noun phrase.'],
      [[352,79,211,150],'“Matter” supplies the verb phrase. Both phrases meet at the sentence node.'],
      [[64,235,512,51],'The brackets preserve the tree. NP surrounds “New laws” and VP surrounds “matter.”']
    ],
    'rag-2':[
      [[8,61,622,55],'For “Titan,” the lakes passage earns 87% of the credit. The moon passage earns 13%.'],
      [[8,129,622,58],'For “Saturn,” the moon passage supplies 75% of the credit.'],
      [[152,49,480,146],'Compare the bar lengths. The same two sources can deserve different credit for different answer tokens.']
    ],
    'backprop-2':[
      [[375,11,243,75],'One path multiplies its slope of +0.20 by a weight of 2, contributing +0.40.'],
      [[376,102,242,72],'The other path contributes −0.30 × 1. It partly cancels the first contribution.'],
      [[19,54,266,85],'Add the two paths at the shared hidden unit. The total slope is +0.40 − 0.30 = +0.10.']
    ],
    'word2vec-2':[
      [[68,13,206,97],'At the first fork, the branch containing “chase” receives 80% of the probability.'],
      [[284,4,345,71],'Given that first choice, the next fork gives “chase” 75% of the remaining share.'],
      [[135,178,370,46],'The path needs both choices. Multiply 0.80 by 0.75 to get 0.60 for “chase.”']
    ],
    'gcn-2':[
      [[6,5,253,180],'All five papers supply graph features, including papers without a topic label.'],
      [[271,5,187,196],'Message passing produces a prediction for Sensors even though its label is missing.'],
      [[461,5,175,196],'Only Clay and Light contribute to the loss. The smaller correct-label probability incurs the larger penalty.']
    ],
    'sage-1':[
      [[194,5,252,68],'Start at the new post. Its neighbors supply clues for the first update.'],
      [[18,83,604,63],'The sample includes Trail shoes and Hill repeats. Each branch now asks for a second round of neighbors.'],
      [[165,155,310,65],'Both branches reach the same post. A batch can reuse its features instead of loading them twice.']
    ],
    'gat-1':[
      [[8,49,622,51],'With receiver offset −1.5, North scores 0.5. West’s negative score becomes −0.1.'],
      [[8,104,622,54],'With offset +1, both scores are positive. North still ranks ahead, now 3 to 2.'],
      [[240,3,390,158],'North wins both comparisons. The gap changes from 0.6 to 1, so the attention shares can still change.']
    ]
  }
  document.querySelectorAll('.lesson-figure:not([data-widget])').forEach(box=>{
    const section=box.closest('section')
    const key=id+'-'+section?.id.replace('paper-','')
    const svg=box.querySelector('.art-scroll svg')
    let tour=tours[key]
    if(!tour){
      // New diagrams may opt into exact regions via data-tour. Otherwise walk
      // their text labels in SVG reading order, retaining the full description.
      if(box.dataset.tour)tour=JSON.parse(box.dataset.tour)
      else{
        const text=[...svg.querySelectorAll('text')]
        const {width,height}=svg.viewBox.baseVal
        tour=[0,1,2].map(i=>{
          const span=text.slice(Math.floor(i*text.length/3),Math.floor((i+1)*text.length/3))
          const label=span.map(x=>x.textContent.trim()).filter(Boolean).join(' · ')
          const rects=span.map(x=>x.getBBox())
          const x=Math.max(2,Math.min(...rects.map(r=>r.x))-9),y=Math.max(2,Math.min(...rects.map(r=>r.y))-9)
          return label?[[x,y,Math.min(width-3,Math.max(...rects.map(r=>r.x+r.width))+9)-x,Math.min(height-3,Math.max(...rects.map(r=>r.y+r.height))+9)-y],label]:
            [[4,height*i/3+3,width-8,height/3-6],['Top','Middle','Bottom'][i]+' · '+svg.getAttribute('aria-label')]
        })
      }
    }
    player({box,scene:svg.parentElement,name:section?.querySelector('h2')?.textContent||'Illustration',
      captions:tour.map(t=>t[1]),paint:spotlight(svg,tour.map(t=>t[0])),insert:box.querySelector('figcaption,.enlarge')})
  })
  document.querySelectorAll('[data-widget]').forEach(box=>{
    const {draw,readout}=window.widgets[+box.dataset.widget]
    const slider=box.querySelector('input[type=range]'),svg=box.querySelector('.art-scroll > svg')
    const result=box.querySelector('.result'),output=box.querySelector('output')
    const name=box.querySelector('label').textContent
    const lo=+slider.min,hi=+slider.max,step=+slider.step
    const count=Math.round((hi-lo)/step), index=()=>Math.round((+slider.value-lo)/step)
    const value=n=>Number((lo+n*step).toFixed(8))
    const alt=svg.getAttribute('aria-label')
    const notes=Array.from({length:count+1},(_,n)=>readout?String(readout(value(n))):alt)
    // A symmetrical curve can have the same height at both boundaries. Name
    // the input explicitly when the prose alone would hide the difference.
    const unique=new Set(notes)
    const values=unique.size===notes.length?notes:notes.map((text,n)=>
      notes.indexOf(text)!==notes.lastIndexOf(text)?name+' · '+value(n)+'. '+text:text)
    const pair=count===1
    const middle=index()>0&&index()<count?index():Math.round(count/2)
    const stops=pair?[0,1,1]:[0,middle,count]
    const captions=stops.map(n=>values[n])
    if(pair)captions[2]='Compare both settings. '+alt
    const controls=document.createElement('div')
    controls.className='frame-controls'
    output.setAttribute('aria-live','off')
    function increment(forward){
      const d=forward?'M7 4l6 6-6 6':'M13 4l-6 6 6 6'
      const el=control('', '<svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>',(forward?'Next step':'Previous step')+' · '+name)
      el.setAttribute('aria-controls',slider.id)
      el.onclick=()=>{
        if(el.getAttribute('aria-disabled')==='true')return
        if(result)result.setAttribute('aria-live','polite')
        if(forward)slider.stepUp()
        else slider.stepDown()
        slider.dispatchEvent(new Event('input'))
      }
      return el
    }
    const prev=increment(false),next=increment(true)
    controls.append(prev,next)
    box.querySelector('.control').append(controls)
    // With just two valid inputs, the last stop compares both actual
    // drawings. The original range never acquires a fictitious third value.
    function comparison(){
      const h=svg.viewBox.baseVal.height
      return [lo,hi].map((v,i)=>{
        const prefix='pair-'+box.dataset.widget+'-'+i+'-'
        const drawing=draw(v,PI).replace(/id="([^"]+)"/g,'id="'+prefix+'$1"')
          .replace(/url\(#/g,'url(#'+prefix).replace(/href="#/g,'href="#'+prefix)
        const x=160+320*i
        return '<g transform="translate('+(x-155)+' '+(h*.26+12)+') scale(.484375)">'+drawing+'</g>'+
          PI.rect(x-64,h*.25-33,128,36,'#eee8ff',12)+PI.text(x,h*.25-8,'Step '+(i+1),22,'#4935a0')
      }).join('')
    }
    let shown=index(),ready=false
    function update(n,both=false){
      const desired=both?-1:n
      if(ready&&shown===desired)return both?captions[2]:values[n]
      ready=true
      if(shown!==desired){
        shown=desired
        slider.value=value(n)
        svg.innerHTML=both?comparison():draw(+slider.value,PI)
        svg.setAttribute('aria-label',both?captions[2]:alt)
        svg.parentElement.classList.toggle('compare-pair',both)
      }
      output.textContent=slider.value
      slider.setAttribute('aria-valuetext',slider.value+'. '+notes[n])
      prev.setAttribute('aria-disabled',String(n===0))
      next.setAttribute('aria-disabled',String(n===count))
      return both?captions[2]:values[n]
    }
    function read(){
      const n=index()
      return [stops.indexOf(n),update(n)]
    }
    function paint(i,p){
      const from=stops[Math.max(0,i-1)],to=stops[i]
      const n=to-from>1?Math.round(from+(to-from)*p):to
      return update(n,pair&&i===2)
    }
    player({box,scene:svg.parentElement,slider,name,result,read,paint,captions,collect:values,insert:box.querySelector('figcaption,.enlarge')})
  })
  if(id==='diffusion')window.foxPlayer={player,spotlight,reserveReadouts}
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
