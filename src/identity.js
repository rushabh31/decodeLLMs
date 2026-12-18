// Replay an idle signature on hover or keyboard focus, without interrupting entry.
;(()=>{
  for(const link of document.querySelectorAll('.logo')){
    const stack=link.querySelector('.token-stack.fan')
    if(!stack?.getAnimations)continue
    const replay=()=>{
      const motion=stack.getAnimations({subtree:true})
      if(motion.every(a=>a.playState==='finished'))for(const a of motion)a.play()
    }
    link.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')replay()})
    link.addEventListener('focus',()=>{if(link.matches(':focus-visible'))replay()})
  }
})()
