;(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const mark=document.querySelector('.mark-stage > svg')
  const replay=document.getElementById('replay-mark')
  const demo=document.querySelector('.demo')
  const syntax=demo.querySelector('.syntax')
  const playing=[]
  const stop=()=>playing.splice(0).forEach(animation=>animation.cancel())
  function trace(target){
    stop()
    demo.dataset.target=target
    if(reduced.matches||!syntax.animate)return
    const play=(selector,frames,timing)=>playing.push(syntax.querySelector(selector).animate(frames,timing))
    play('#last',[{transform:'scale(.94)'},{transform:'scale(1.08)'},{transform:'scale(1)'}],280)
    play('#'+target+'-link',[
      {strokeDasharray:'1',strokeDashoffset:1},
      {strokeDasharray:'1',strokeDashoffset:0}
    ],{duration:510,easing:'cubic-bezier(.3,0,.22,1)'})
    play('.'+target+'-tip',[{opacity:0},{opacity:1}],{duration:120,delay:310,fill:'backwards'})
    play('.mini-'+target,[
      {transform:'translateY(0)'},
      {transform:'translateY(-4px) scale(1.1)'},
      {transform:'translateY(0)'}
    ],{duration:380,delay:365,easing:'ease-out'})
  }
  document.querySelectorAll('[data-pick]').forEach(button=>{
    button.addEventListener('click',()=>trace(button.dataset.pick==='heavy'?'book':'fox'))
  })
  function playMark(){
    if(reduced.matches||!mark.getAnimations)return
    mark.getAnimations({subtree:true}).forEach(animation=>{
      animation.currentTime=0
      animation.play()
    })
  }
  replay.addEventListener('click',playMark)
  function updateMotion(){
    replay.hidden=reduced.matches||!mark.getAnimations
    if(reduced.matches)stop()
  }
  updateMotion()
  reduced.addEventListener('change',updateMotion)
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(entry.intersectionRatio<.55)continue
        observer.unobserve(entry.target)
        if(entry.target===mark)playMark()
        else trace(demo.dataset.target)
      }
    },{threshold:.55})
    observer.observe(mark)
    observer.observe(syntax)
  }
})()
