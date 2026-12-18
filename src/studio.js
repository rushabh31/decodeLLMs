(() => {
  const $ = id => document.getElementById(id)
  const standalone = location.protocol === 'file:' || location.protocol === 'blob:'
  if(standalone){
    for(const a of document.querySelectorAll('a[href="launch.html"],a[href="marketing.html"],a[href="branding.html"]')){
      a.href='https://decodellms.com/'+a.getAttribute('href').split('.')[0]
    }
  }
  const message = $('status')
  let timer
  function tell(text){
    clearTimeout(timer)
    message.textContent=text
    timer=setTimeout(()=>{message.textContent=''},2600)
  }
  document.querySelectorAll('[data-copy]').forEach(button=>{
    button.onclick=async()=>{
      try {
        await navigator.clipboard.writeText(button.dataset.copy)
        tell(button.dataset.copy.startsWith('#')?button.dataset.copy+' copied':'Caption copied')
      } catch {
        window.prompt('Copy this text',button.dataset.copy)
      }
    }
  })
  if($('intro')){
    const replay=$('replay'),svg=$('intro').firstElementChild
    replay.onclick=()=>{
      if(matchMedia('(prefers-reduced-motion: reduce)').matches){
        tell('Motion is off in your device settings.')
        return
      }
      for(const animation of svg.getAnimations({subtree:true})){
        animation.currentTime=0
        animation.play()
      }
    }
    const resources=document.querySelector('.resources')
    const replayLogos=()=>{
      for(const a of resources.getAnimations({subtree:true})){
        if(a.animationName==='token-fan'){a.currentTime=0;a.play()}
      }
    }
    $('replay-logos').onclick=replayLogos
    if('IntersectionObserver' in window){
      const observer=new IntersectionObserver(entries=>{
        for(const entry of entries)if(entry.isIntersecting){
          for(const a of entry.target.getAnimations({subtree:true})){a.currentTime=0;a.play()}
          observer.unobserve(entry.target)
        }
      },{threshold:.45})
      resources.querySelectorAll('.token-stack').forEach(el=>observer.observe(el))
    }
    const img=$('preview').querySelector('img'),select=$('size')
    const show=()=>{img.src=select.selectedOptions[0].dataset.src}
    select.onchange=show
    show()
    $('png').onclick=async()=>{
      try {
        await img.decode()
        const c=document.createElement('canvas')
        c.width=img.naturalWidth
        c.height=img.naturalHeight
        c.getContext('2d').drawImage(img,0,0)
        const a=document.createElement('a')
        a.download='decodeLLMs-'+select.value+'.png'
        a.href=c.toDataURL('image/png')
        a.click()
      } catch {tell('Use Download kit to save the SVG artwork.')}
    }
  }
  for(const button of document.querySelectorAll('[data-pick]')){
    button.onclick=()=>{
      const heavy=button.dataset.pick==='heavy'
      for(const b of document.querySelectorAll('[data-pick]'))b.setAttribute('aria-pressed',String(button===b))
      for(const k of ['book','fox']){
        const selected=heavy===(k==='book')
        $(k+'-link').setAttribute('stroke-width',selected?'6':'2')
        $(k+'-link').setAttribute('opacity',selected?'1':'.23')
        $(k+'-bg').setAttribute('opacity',selected?'1':'0')
      }
      $('last').textContent=button.dataset.pick+'.'
      $('sentence').innerHTML=heavy?'The fox put the <strong>book</strong> down. <mark>It</mark> was heavy.':'The <strong>fox</strong> put the book down. <mark>It</mark> was tired.'
      $('reason').textContent=heavy?'“Heavy” describes the book. The link points back to “book.”':'“Tired” describes the fox. The link now points back to “fox.”'
    }
  }
})()
