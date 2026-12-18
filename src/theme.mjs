// Inline this tiny initializer before first paint, including in the standalone brand kit.
export const themeHead = `<script>(()=>{
  const key='decodeLLMs.theme',system=matchMedia('(prefers-color-scheme: dark)')
  let choice
  try{choice=localStorage.getItem(key)}catch{}
  function render(){
    const dark=choice==='dark'||(choice!=='light'&&system.matches)
    document.documentElement.dataset.theme=dark?'dark':'light'
    const button=document.getElementById('theme')
    if(!button)return
    button.title='Switch to '+(dark?'light':'dark')+' theme'
    button.setAttribute('aria-label',button.title)
  }
  render()
  system.addEventListener('change',render)
  addEventListener('storage',e=>{if(e.key===key||!e.key){choice=e.newValue;render()}})
  addEventListener('pageshow',()=>{try{choice=localStorage.getItem(key)}catch{}render()})
  addEventListener('DOMContentLoaded',()=>{
    render()
    document.getElementById('theme').onclick=()=>{
      choice=document.documentElement.dataset.theme==='dark'?'light':'dark'
      try{localStorage.setItem(key,choice)}catch{}
      render()
    }
  })
})()</script>`
export const themeButton=`<button id="theme" type="button" aria-label="Switch theme"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.9" aria-hidden="true"><path class="moon" d="M21 14A9.2 9.2 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z"/><g class="sun"><circle cx="12" cy="12" r="4.2"/><path d="M12 1.5V4M12 20v2.5M1.5 12H4M20 12h2.5M4.6 4.6l1.8 1.8m11.2 11.2 1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8"/></g></svg></button>`
